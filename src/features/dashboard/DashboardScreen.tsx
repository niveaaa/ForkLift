import { Plus, Droplets, Dumbbell } from 'lucide-react';
import { Button } from '../../components/Button';
import { MetricCard } from '../../components/MetricCard';
import { formatMealTime } from '../../lib/date';
import { progress } from '../../lib/nutrition';
import { db } from '../../db/schema';
import { useToday } from '../../hooks/useToday';
import type { Screen } from '../../app/navigation';

interface DashboardScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const DashboardScreen = ({ onNavigate }: DashboardScreenProps) => {
  const { goal, streaks, summary, dateKey } = useToday();
  const loggingStreak = streaks.find((streak) => streak.key === 'logging')?.current ?? 0;

  const addWater = () =>
    db.waterLogs.add({
      date: dateKey,
      amountMl: 250,
      createdAt: new Date().toISOString()
    });

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-white/8 bg-ink-850 p-5 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Today</p>
            <h2 className="mt-1 text-3xl font-semibold text-slate-50">{summary.calories} kcal</h2>
            <p className="mt-2 text-sm text-slate-400">{goal.calories - summary.calories} kcal remaining</p>
          </div>
          <Button icon={<Plus size={18} />} onClick={() => onNavigate('meals')}>
            Meal
          </Button>
        </div>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-black/30">
          <div className="h-full rounded-full bg-lift-500" style={{ width: `${progress(summary.calories, goal.calories)}%` }} />
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Protein"
          value={`${summary.protein}g`}
          helper={`${goal.protein}g goal`}
          progress={progress(summary.protein, goal.protein)}
          tone="accent"
        />
        <MetricCard label="Water" value={`${summary.waterMl}ml`} helper={`${goal.waterMl}ml goal`} progress={progress(summary.waterMl, goal.waterMl)} />
        <MetricCard label="Workout" value={summary.completedWorkouts ? 'Done' : 'Open'} helper={`${summary.exercises.length} planned`} />
        <MetricCard label="Streak" value={`${loggingStreak} days`} helper="Daily logging" tone="accent" />
      </div>

      <section className="grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" icon={<Droplets size={18} />} onClick={addWater}>
          Add 250ml water
        </Button>
        <Button variant="secondary" icon={<Dumbbell size={18} />} onClick={() => onNavigate('exercises')}>
          Open workout
        </Button>
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-50">Meals</h2>
          <button className="text-sm font-semibold text-lift-500" type="button" onClick={() => onNavigate('meals')}>
            View all
          </button>
        </div>
        <div className="space-y-2">
          {summary.meals.length === 0 && <p className="rounded-lg border border-dashed border-white/10 p-5 text-sm text-slate-500">No meals logged yet.</p>}
          {summary.meals.slice(0, 4).map((meal) => (
            <article key={meal.id} className="flex items-center justify-between gap-4 rounded-lg bg-ink-850 p-4">
              <div className="min-w-0">
                <h3 className="truncate font-semibold text-slate-100">{meal.name}</h3>
                <p className="text-sm text-slate-500">
                  {formatMealTime(meal.eatenAt)} · {meal.protein}g protein
                </p>
              </div>
              <p className="shrink-0 text-sm font-semibold text-slate-200">{meal.calories} kcal</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
