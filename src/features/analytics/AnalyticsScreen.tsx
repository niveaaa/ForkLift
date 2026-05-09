import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ChartBars } from '../../components/ChartBars';
import { MetricCard } from '../../components/MetricCard';
import { db } from '../../db/schema';
import { endOfDay, formatMealTime, readableDate, shiftDateKey, startOfDay, toDateKey, weekdayLabel } from '../../lib/date';
import { sumMeals } from '../../lib/nutrition';
import { useToday } from '../../hooks/useToday';
import { useWeeklyNutrition } from '../../hooks/useWeeklyNutrition';

export const AnalyticsScreen = () => {
  const weekly = useWeeklyNutrition();
  const { goal, summary } = useToday();
  const [selectedDate, setSelectedDate] = useState(toDateKey());
  const caloriesAverage = weekly.length ? Math.round(weekly.reduce((total, day) => total + day.calories, 0) / weekly.length) : 0;
  const proteinAverage = weekly.length ? Math.round(weekly.reduce((total, day) => total + day.protein, 0) / weekly.length) : 0;
  const workouts = weekly.reduce((total, day) => total + day.workouts, 0);
  const selectedMeals = useLiveQuery(
    () => db.meals.where('eatenAt').between(startOfDay(selectedDate), endOfDay(selectedDate), true, true).reverse().sortBy('eatenAt'),
    [selectedDate],
    []
  );
  const selectedSessions = useLiveQuery(() => db.workoutSessions.where('date').equals(selectedDate).reverse().sortBy('startedAt'), [selectedDate], []);
  const selectedExercises = useLiveQuery(() => db.exercises.where('scheduledFor').equals(selectedDate).toArray(), [selectedDate], []);
  const selectedTotals = sumMeals(selectedMeals);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="7-day cal" value={`${caloriesAverage}`} helper={`${goal.calories} daily goal`} />
        <MetricCard label="7-day protein" value={`${proteinAverage}g`} helper={`${goal.protein}g daily goal`} tone="accent" />
        <MetricCard label="Workouts" value={`${workouts}`} helper="This week" />
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Calories</h2>
        <ChartBars data={weekly.map((day) => ({ label: weekdayLabel(day.dateKey), value: day.calories }))} max={goal.calories} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Protein trend</h2>
        <ChartBars data={weekly.map((day) => ({ label: weekdayLabel(day.dateKey), value: day.protein }))} max={goal.protein} />
      </section>

      <section className="rounded-lg border border-white/8 bg-ink-850 p-4 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-black/25 text-slate-300 transition hover:bg-ink-700"
            type="button"
            title="Previous day"
            onClick={() => setSelectedDate((date) => shiftDateKey(date, -1))}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="min-w-0 text-center">
            <h2 className="truncate text-lg font-semibold text-slate-50">{readableDate(selectedDate)}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {selectedTotals.calories} cal | {selectedTotals.protein}g protein | {selectedSessions.filter((session) => session.completedAt).length} workouts
            </p>
          </div>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-black/25 text-slate-300 transition hover:bg-ink-700"
            type="button"
            title="Next day"
            onClick={() => setSelectedDate((date) => shiftDateKey(date, 1))}
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <input
          className="mt-4 h-12 w-full rounded-lg border border-white/8 bg-black/20 px-3 text-base text-slate-50 outline-none transition focus:border-lift-500"
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Meals</h2>
        <div className="space-y-2">
          {selectedMeals.length === 0 && <p className="rounded-lg border border-dashed border-white/10 p-5 text-sm text-slate-500">No meals logged for this day.</p>}
          {selectedMeals.map((meal) => (
            <article key={meal.id} className="rounded-lg bg-ink-850 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-slate-100">{meal.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {formatMealTime(meal.eatenAt)} | {meal.calories} cal | {meal.protein}g protein | {meal.carbs}g carbs
                  </p>
                </div>
              </div>
              {meal.notes && <p className="mt-3 text-sm text-slate-400">{meal.notes}</p>}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-50">Workouts</h2>
        <div className="space-y-2">
          {selectedSessions.length === 0 && <p className="rounded-lg border border-dashed border-white/10 p-5 text-sm text-slate-500">No workout sessions for this day.</p>}
          {selectedSessions.map((session, index) => {
            const exercises = selectedExercises.filter((exercise) => exercise.sessionId === session.id);
            return (
              <article key={session.id} className="rounded-lg bg-ink-850 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-slate-100">Session {selectedSessions.length - index}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${session.completedAt ? 'bg-lift-500/15 text-lift-500' : 'bg-white/8 text-slate-400'}`}>
                    {session.completedAt ? 'Complete' : 'Open'}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {exercises.map((exercise) => (
                    <div key={exercise.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="truncate text-slate-300">{exercise.name}</span>
                      <span className="shrink-0 text-slate-500">
                        {exercise.sets}x{exercise.reps}
                        {exercise.durationMinutes ? ` | ${exercise.durationMinutes} min` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <p className="rounded-lg bg-ink-850 p-4 text-sm text-slate-400">
        Today: {summary.calories} cal, {summary.protein}g protein, {summary.completedWorkouts} completed workouts.
      </p>
    </div>
  );
};
