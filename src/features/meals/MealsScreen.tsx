import { useState } from 'react';
import { CopyPlus, Plus, Star, Trash2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Button } from '../../components/Button';
import { SegmentedControl } from '../../components/SegmentedControl';
import { TextField } from '../../components/TextField';
import { db } from '../../db/schema';
import { endOfDay, formatMealTime, startOfDay, toDateKey } from '../../lib/date';
import type { Meal, MealType } from '../../types/health';

const mealTypes: Array<{ label: string; value: MealType }> = [
  { label: 'Breakfast', value: 'breakfast' },
  { label: 'Lunch', value: 'lunch' },
  { label: 'Dinner', value: 'dinner' },
  { label: 'Snack', value: 'snack' }
];

const emptyMeal = () => ({
  name: '',
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
  notes: ''
});

export const MealsScreen = () => {
  const [type, setType] = useState<MealType>('breakfast');
  const [form, setForm] = useState(emptyMeal);
  const dateKey = toDateKey();
  const meals = useLiveQuery(
    () => db.meals.where('eatenAt').between(startOfDay(dateKey), endOfDay(dateKey), true, true).reverse().sortBy('eatenAt'),
    [dateKey],
    []
  );
  const templates = useLiveQuery(() => db.mealTemplates.orderBy('useCount').reverse().limit(6).toArray(), [], []);

  const saveMeal = async () => {
    if (!form.name.trim()) return;
    const now = new Date().toISOString();
    const meal: Meal = {
      ...form,
      type,
      name: form.name.trim(),
      eatenAt: now,
      createdAt: now,
      updatedAt: now
    };
    await db.meals.add(meal);
    setForm(emptyMeal());
  };

  const reuseTemplate = async (templateId: number) => {
    const template = await db.mealTemplates.get(templateId);
    if (!template) return;
    const now = new Date().toISOString();
    await db.meals.add({ ...template, id: undefined, isFavorite: true, eatenAt: now, createdAt: now, updatedAt: now });
    await db.mealTemplates.update(templateId, { useCount: template.useCount + 1, updatedAt: now });
  };

  const toggleFavorite = async (meal: Meal) => {
    if (!meal.id) return;
    const now = new Date().toISOString();
    await db.meals.update(meal.id, { isFavorite: !meal.isFavorite, updatedAt: now });
    if (!meal.isFavorite) {
      await db.mealTemplates.add({
        name: meal.name,
        type: meal.type,
        calories: meal.calories,
        protein: meal.protein,
        carbs: meal.carbs,
        fats: meal.fats,
        notes: meal.notes,
        useCount: 0,
        createdAt: now,
        updatedAt: now
      });
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/8 bg-ink-850 p-4 shadow-soft">
        <SegmentedControl value={type} options={mealTypes} onChange={setType} />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <TextField label="Meal" placeholder="Greek yogurt bowl" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <TextField label="Calories" type="number" inputMode="numeric" value={form.calories || ''} onChange={(event) => setForm({ ...form, calories: Number(event.target.value) })} />
          <TextField label="Protein" type="number" inputMode="numeric" value={form.protein || ''} onChange={(event) => setForm({ ...form, protein: Number(event.target.value) })} />
          <TextField label="Carbs" type="number" inputMode="numeric" value={form.carbs || ''} onChange={(event) => setForm({ ...form, carbs: Number(event.target.value) })} />
          <TextField label="Fats" type="number" inputMode="numeric" value={form.fats || ''} onChange={(event) => setForm({ ...form, fats: Number(event.target.value) })} />
          <TextField label="Notes" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
        </div>
        <Button className="mt-4 w-full" icon={<Plus size={18} />} onClick={saveMeal}>
          Log meal
        </Button>
      </section>

      {templates.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-50">Quick reuse</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {templates.map((template) => (
              <button key={template.id} className="flex items-center justify-between rounded-lg bg-ink-850 p-3 text-left" type="button" onClick={() => reuseTemplate(template.id!)}>
                <span className="min-w-0 truncate text-sm font-semibold text-slate-200">{template.name}</span>
                <CopyPlus size={18} className="text-lift-500" />
              </button>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Logged today</h2>
        <div className="space-y-2">
          {meals.map((meal) => (
            <article key={meal.id} className="flex items-center gap-3 rounded-lg bg-ink-850 p-4">
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-slate-100">{meal.name}</h3>
                <p className="text-sm text-slate-500">
                  {formatMealTime(meal.eatenAt)} · {meal.calories} kcal · {meal.protein}g protein
                </p>
              </div>
              <button className={meal.isFavorite ? 'text-lift-500' : 'text-slate-500'} title="Favorite" type="button" onClick={() => toggleFavorite(meal)}>
                <Star size={19} />
              </button>
              <button className="text-slate-500 hover:text-red-300" title="Delete" type="button" onClick={() => meal.id && db.meals.delete(meal.id)}>
                <Trash2 size={19} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
