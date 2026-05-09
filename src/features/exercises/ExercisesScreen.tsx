import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Button } from '../../components/Button';
import { Stepper } from '../../components/Stepper';
import { TextField } from '../../components/TextField';
import { db } from '../../db/schema';
import { toDateKey } from '../../lib/date';

const exerciseDefaults = { name: '', sets: 3, reps: 10, durationMinutes: 0 };

export const ExercisesScreen = () => {
  const dateKey = toDateKey();
  const [form, setForm] = useState(exerciseDefaults);
  const sessions = useLiveQuery(() => db.workoutSessions.where('date').equals(dateKey).reverse().sortBy('startedAt'), [dateKey], []);
  const exercises = useLiveQuery(() => db.exercises.where('scheduledFor').equals(dateKey).toArray(), [dateKey], []);
  const currentSession = sessions.find((session) => !session.completedAt);
  const currentExercises = currentSession ? exercises.filter((exercise) => exercise.sessionId === currentSession.id) : [];
  const completedSessions = sessions.filter((session) => session.completedAt);

  const getOrCreateCurrentSession = async () => {
    if (currentSession?.id) return currentSession.id;
    const now = new Date().toISOString();
    return db.workoutSessions.add({
      date: dateKey,
      startedAt: now,
      createdAt: now,
      updatedAt: now
    });
  };

  const createExercise = async () => {
    if (!form.name.trim()) return;
    const sessionId = await getOrCreateCurrentSession();
    const now = new Date().toISOString();
    await db.exercises.add({
      sessionId,
      name: form.name.trim(),
      sets: form.sets,
      reps: form.reps,
      durationMinutes: form.durationMinutes,
      scheduledFor: dateKey,
      createdAt: now,
      updatedAt: now
    });
    setForm(exerciseDefaults);
  };

  const completeSessionIfReady = async (sessionId: number) => {
    const sessionExercises = await db.exercises.where('sessionId').equals(sessionId).toArray();
    if (sessionExercises.length > 0 && sessionExercises.every((exercise) => exercise.completedAt)) {
      await db.workoutSessions.update(sessionId, { completedAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
  };

  const toggleComplete = async (id: number, sessionId: number, completedAt?: string) => {
    const now = new Date().toISOString();
    await db.exercises.update(id, { completedAt: completedAt ? undefined : now, updatedAt: now });
    if (!completedAt) await completeSessionIfReady(sessionId);
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/8 bg-ink-850 p-4 shadow-soft">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Current session</p>
            <h2 className="text-lg font-semibold text-slate-50">{currentSession ? `Session ${sessions.length}` : 'New session'}</h2>
          </div>
          <p className="rounded-full bg-black/25 px-3 py-1 text-sm text-slate-400">{completedSessions.length} done today</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <TextField label="Exercise" placeholder="Bench press" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <Stepper label="Sets" value={form.sets} steps={[-1, 1]} min={1} onChange={(sets) => setForm({ ...form, sets })} />
          <Stepper label="Reps" value={form.reps} steps={[-1, 1]} min={1} onChange={(reps) => setForm({ ...form, reps })} />
          <Stepper label="Duration" value={form.durationMinutes} unit="min" steps={[-1, 1]} onChange={(durationMinutes) => setForm({ ...form, durationMinutes })} />
        </div>
        <Button className="mt-4 w-full" icon={<Plus size={18} />} onClick={createExercise}>
          Add exercise
        </Button>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Workout checklist</h2>
        <div className="space-y-2">
          {currentExercises.length === 0 && <p className="rounded-lg border border-dashed border-white/10 p-5 text-sm text-slate-500">Add an exercise to start a workout session.</p>}
          {currentExercises.map((exercise) => (
            <article key={exercise.id} className="flex items-center gap-3 rounded-lg bg-ink-850 p-4">
              <button
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                  exercise.completedAt ? 'border-lift-500 bg-lift-500 text-ink-950' : 'border-white/10 text-slate-500'
                }`}
                type="button"
                title="Complete"
                onClick={() => exercise.id && toggleComplete(exercise.id, exercise.sessionId, exercise.completedAt)}
              >
                <Check size={18} />
              </button>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-slate-100">{exercise.name}</h3>
                <p className="text-sm text-slate-500">
                  {exercise.sets}x{exercise.reps}
                  {exercise.durationMinutes ? ` | ${exercise.durationMinutes} min` : ''}
                </p>
              </div>
              <button className="text-slate-500 hover:text-red-300" title="Delete" type="button" onClick={() => exercise.id && db.exercises.delete(exercise.id)}>
                <Trash2 size={19} />
              </button>
            </article>
          ))}
        </div>
      </section>

      {completedSessions.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-50">Completed sessions</h2>
          <div className="space-y-2">
            {completedSessions.map((session, index) => {
              const count = exercises.filter((exercise) => exercise.sessionId === session.id).length;
              return (
                <article key={session.id} className="rounded-lg bg-ink-850 p-4">
                  <h3 className="font-semibold text-slate-100">Workout {completedSessions.length - index}</h3>
                  <p className="text-sm text-slate-500">{count} exercises completed</p>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
