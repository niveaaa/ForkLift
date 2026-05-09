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
          const sessions = await db.workoutSessions.where('date').equals(dateKey).toArray();
          return {
            dateKey,
            ...sumMeals(meals),
            workouts: sessions.filter((session) => session.completedAt).length
          };
        })
      ),
    [],
    []
  );
};
