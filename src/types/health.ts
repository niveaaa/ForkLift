export type MealType = 'meal';

export interface Meal {
  id?: number;
  name: string;
  type: MealType;
  eatenAt: string;
  calories: number;
  protein: number;
  carbs: number;
  notes?: string;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Exercise {
  id?: number;
  sessionId: number;
  name: string;
  sets: number;
  reps: number;
  durationMinutes: number;
  completedAt?: string;
  scheduledFor: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutSession {
  id?: number;
  date: string;
  startedAt: string;
  completedAt?: string;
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
  waterMl: number;
  completedWorkouts: number;
  meals: Meal[];
  exercises: Exercise[];
  workoutSessions: WorkoutSession[];
}
