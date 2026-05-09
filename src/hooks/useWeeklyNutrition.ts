import { useLiveQuery } from 'dexie-react-hooks';
import { recentDateKeys, endOfDay, startOfDay } from '../lib/date';
import { sumMeals } from '../lib/nutrition';
import { db } from '../db/schema';

export const useWeeklyNutrition = () => {
  const keys = recentDateKeys(7);
  return useLiveQuery(
    async () =>
      Promise.all(
        keys.map(async (dateKey) => {
          const meals = await db.meals.where('eatenAt').between(startOfDay(dateKey), endOfDay(dateKey), true, true).toArray();
          const exercises = await db.exercises.where('scheduledFor').equals(dateKey).toArray();
          return {
            dateKey,
            ...sumMeals(meals),
            workouts: exercises.filter((exercise) => exercise.completedAt).length
          };
        })
      ),
    [],
    []
  );
};
