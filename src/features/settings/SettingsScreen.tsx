import { useEffect, useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { db } from '../../db/schema';
import { defaultGoal } from '../../lib/nutrition';

export const SettingsScreen = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const goal = useLiveQuery(() => db.dailyGoals.orderBy('updatedAt').last(), [], defaultGoal);
  const [draft, setDraft] = useState(defaultGoal);

  useEffect(() => {
    if (goal) setDraft(goal);
  }, [goal]);

  const saveGoals = async () => {
    await db.dailyGoals.put({ ...draft, updatedAt: new Date().toISOString() });
  };

  const exportData = async () => {
    const data = {
      meals: await db.meals.toArray(),
      exercises: await db.exercises.toArray(),
      workoutSessions: await db.workoutSessions.toArray(),
      dailyGoals: await db.dailyGoals.toArray(),
      waterLogs: await db.waterLogs.toArray(),
      streaks: await db.streaks.toArray(),
      mealTemplates: await db.mealTemplates.toArray()
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `forklift-backup-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const importData = async (file?: File) => {
    if (!file) return;
    const text = await file.text();
    const data = JSON.parse(text);
    await db.transaction('rw', [db.meals, db.exercises, db.workoutSessions, db.dailyGoals, db.waterLogs, db.streaks, db.mealTemplates], async () => {
      await Promise.all([
        db.meals.clear(),
        db.exercises.clear(),
        db.workoutSessions.clear(),
        db.dailyGoals.clear(),
        db.waterLogs.clear(),
        db.streaks.clear(),
        db.mealTemplates.clear()
      ]);
      await db.meals.bulkAdd(data.meals ?? []);
      await db.exercises.bulkAdd(data.exercises ?? []);
      await db.workoutSessions.bulkAdd(data.workoutSessions ?? []);
      await db.dailyGoals.bulkAdd(data.dailyGoals ?? []);
      await db.waterLogs.bulkAdd(data.waterLogs ?? []);
      await db.streaks.bulkAdd(data.streaks ?? []);
      await db.mealTemplates.bulkAdd(data.mealTemplates ?? []);
    });
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/8 bg-ink-850 p-4 shadow-soft">
        <h2 className="mb-4 text-lg font-semibold text-slate-50">Daily goals</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Calories" type="number" value={draft.calories} onChange={(event) => setDraft({ ...draft, calories: Number(event.target.value) })} />
          <TextField label="Protein" type="number" value={draft.protein} onChange={(event) => setDraft({ ...draft, protein: Number(event.target.value) })} />
          <TextField label="Water ml" type="number" value={draft.waterMl} onChange={(event) => setDraft({ ...draft, waterMl: Number(event.target.value) })} />
          <TextField
            label="Workouts per week"
            type="number"
            value={draft.workoutsPerWeek}
            onChange={(event) => setDraft({ ...draft, workoutsPerWeek: Number(event.target.value) })}
          />
        </div>
        <Button className="mt-4 w-full" onClick={saveGoals}>
          Save goals
        </Button>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" icon={<Download size={18} />} onClick={exportData}>
          Export JSON
        </Button>
        <Button variant="secondary" icon={<Upload size={18} />} onClick={() => inputRef.current?.click()}>
          Import JSON
        </Button>
        <input ref={inputRef} className="hidden" type="file" accept="application/json" onChange={(event) => importData(event.target.files?.[0])} />
      </section>

      <section className="rounded-lg bg-ink-850 p-4">
        <h2 className="text-lg font-semibold text-slate-50">Theme</h2>
        <p className="mt-2 text-sm text-slate-400">Dark mode is the default foundation for this first build.</p>
      </section>
    </div>
  );
};
