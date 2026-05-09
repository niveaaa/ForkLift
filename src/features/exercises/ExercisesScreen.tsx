import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { db } from '../../db/schema';
import { toDateKey } from '../../lib/date';

export const ExercisesScreen = () => {
  const dateKey = toDateKey();
  const [form, setForm] = useState({ name: '', target: '', sets: 3, reps: 10, durationMinutes: 0 });
  const exercises = useLiveQuery(() => db.exercises.where('scheduledFor').equals(dateKey).toArray(), [dateKey], []);

  const createExercise = async () => {
    if (!form.name.trim()) return;
    const now = new Date().toISOString();
    await db.exercises.add({
      name: form.name.trim(),
      target: form.target.trim() || 'General',
      sets: form.sets,
      reps: form.reps,
      durationMinutes: form.durationMinutes || undefined,
      scheduledFor: dateKey,
      createdAt: now,
      updatedAt: now
    });
    setForm({ name: '', target: '', sets: 3, reps: 10, durationMinutes: 0 });
  };

  const toggleComplete = async (id: number, completedAt?: string) => {
    await db.exercises.update(id, { completedAt: completedAt ? undefined : new Date().toISOString(), updatedAt: new Date().toISOString() });
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/8 bg-ink-850 p-4 shadow-soft">
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Exercise" placeholder="Bench press" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <TextField label="Target" placeholder="Push" value={form.target} onChange={(event) => setForm({ ...form, target: event.target.value })} />
          <TextField label="Sets" type="number" value={form.sets} onChange={(event) => setForm({ ...form, sets: Number(event.target.value) })} />
          <TextField label="Reps" type="number" value={form.reps} onChange={(event) => setForm({ ...form, reps: Number(event.target.value) })} />
          <TextField
            label="Duration"
            type="number"
            placeholder="Optional minutes"
            value={form.durationMinutes || ''}
            onChange={(event) => setForm({ ...form, durationMinutes: Number(event.target.value) })}
          />
        </div>
        <Button className="mt-4 w-full" icon={<Plus size={18} />} onClick={createExercise}>
          Add exercise
        </Button>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Workout checklist</h2>
        <div className="space-y-2">
          {exercises.length === 0 && <p className="rounded-lg border border-dashed border-white/10 p-5 text-sm text-slate-500">No exercises planned.</p>}
          {exercises.map((exercise) => (
            <article key={exercise.id} className="flex items-center gap-3 rounded-lg bg-ink-850 p-4">
              <button
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                  exercise.completedAt ? 'border-lift-500 bg-lift-500 text-ink-950' : 'border-white/10 text-slate-500'
                }`}
                type="button"
                title="Complete"
                onClick={() => exercise.id && toggleComplete(exercise.id, exercise.completedAt)}
              >
                <Check size={18} />
              </button>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-slate-100">{exercise.name}</h3>
                <p className="text-sm text-slate-500">
                  {exercise.target} · {exercise.sets ?? 0}x{exercise.reps ?? 0}
                  {exercise.durationMinutes ? ` · ${exercise.durationMinutes} min` : ''}
                </p>
              </div>
              <button className="text-slate-500 hover:text-red-300" title="Delete" type="button" onClick={() => exercise.id && db.exercises.delete(exercise.id)}>
                <Trash2 size={19} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
