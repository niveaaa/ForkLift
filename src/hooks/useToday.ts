import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';
import { endOfDay, startOfDay, toDateKey } from '../lib/date';
import { defaultGoal, emptySummary, sumMeals } from '../lib/nutrition';

export const useToday = () => {
  const dateKey = toDateKey();
  const range = useMemo(() => ({ start: startOfDay(dateKey), end: endOfDay(dateKey) }), [dateKey]);

  const meals = useLiveQuery(
    () => db.meals.where('eatenAt').between(range.start, range.end, true, true).reverse().sortBy('eatenAt'),
    [range.start, range.end],
    []
  );
  const exercises = useLiveQuery(() => db.exercises.where('scheduledFor').equals(dateKey).toArray(), [dateKey], []);
  const workoutSessions = useLiveQuery(() => db.workoutSessions.where('date').equals(dateKey).toArray(), [dateKey], []);
  const waterLogs = useLiveQuery(() => db.waterLogs.where('date').equals(dateKey).toArray(), [dateKey], []);
  const goal = useLiveQuery(() => db.dailyGoals.orderBy('updatedAt').last(), [], defaultGoal);
  const streaks = useLiveQuery(() => db.streaks.toArray(), [], []);

  const summary = useMemo(() => {
    const totals = sumMeals(meals ?? []);
    return {
      ...emptySummary(),
      ...totals,
      waterMl: (waterLogs ?? []).reduce((total, log) => total + log.amountMl, 0),
      completedWorkouts: (workoutSessions ?? []).filter((session) => session.completedAt).length,
      meals: meals ?? [],
      exercises: exercises ?? [],
      workoutSessions: workoutSessions ?? []
    };
  }, [exercises, meals, waterLogs, workoutSessions]);

  return { dateKey, goal: goal ?? defaultGoal, streaks: streaks ?? [], summary };
};
