export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface Meal {
  id?: number;
  name: string;
  type: MealType;
  eatenAt: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Exercise {
  id?: number;
  name: string;
  target: string;
  sets?: number;
  reps?: number;
  durationMinutes?: number;
  completedAt?: string;
  scheduledFor: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyGoal {
  id?: number;
  calories: number;
  protein: number;
  waterMl: number;
  workoutsPerWeek: number;
  updatedAt: string;
}

export interface WaterLog {
  id?: number;
  date: string;
  amountMl: number;
  createdAt: string;
}

export interface MealTemplate {
  id?: number;
  name: string;
  type: MealType;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  notes?: string;
  useCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Streak {
  id?: number;
  key: 'logging' | 'protein' | 'workout' | 'water';
  current: number;
  best: number;
  lastCompletedDate?: string;
}

export interface DaySummary {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  waterMl: number;
  completedWorkouts: number;
  meals: Meal[];
  exercises: Exercise[];
}
