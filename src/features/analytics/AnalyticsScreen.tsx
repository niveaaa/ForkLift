import { ChartBars } from '../../components/ChartBars';
import { MetricCard } from '../../components/MetricCard';
import { weekdayLabel } from '../../lib/date';
import { useToday } from '../../hooks/useToday';
import { useWeeklyNutrition } from '../../hooks/useWeeklyNutrition';

export const AnalyticsScreen = () => {
  const weekly = useWeeklyNutrition();
  const { goal, summary } = useToday();
  const caloriesAverage = weekly.length ? Math.round(weekly.reduce((total, day) => total + day.calories, 0) / weekly.length) : 0;
  const proteinAverage = weekly.length ? Math.round(weekly.reduce((total, day) => total + day.protein, 0) / weekly.length) : 0;
  const workouts = weekly.reduce((total, day) => total + day.workouts, 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="7-day kcal" value={`${caloriesAverage}`} helper={`${goal.calories} daily goal`} />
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

      <p className="rounded-lg bg-ink-850 p-4 text-sm text-slate-400">
        Today: {summary.calories} kcal, {summary.protein}g protein, {summary.completedWorkouts} completed workouts.
      </p>
    </div>
  );
};
