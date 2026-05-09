import type { DaySummary, DailyGoal, Meal } from '../types/health';

export const defaultGoal: DailyGoal = {
  calories: 2200,
  protein: 150,
  waterMl: 3000,
  workoutsPerWeek: 4,
  updatedAt: new Date().toISOString()
};

export const emptySummary = (): DaySummary => ({
  calories: 0,
  protein: 0,
  carbs: 0,
  fats: 0,
  waterMl: 0,
  completedWorkouts: 0,
  meals: [],
  exercises: []
});

export const sumMeals = (meals: Meal[]) =>
  meals.reduce(
    (totals, meal) => ({
      calories: totals.calories + meal.calories,
      protein: totals.protein + meal.protein,
      carbs: totals.carbs + meal.carbs,
      fats: totals.fats + meal.fats
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

export const progress = (value: number, goal: number) => {
  if (!goal) return 0;
  return Math.min(100, Math.round((value / goal) * 100));
};
