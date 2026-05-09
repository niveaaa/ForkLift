import Dexie, { type Table } from 'dexie';
import type { DailyGoal, Exercise, Meal, MealTemplate, Streak, WaterLog, WorkoutSession } from '../types/health';

class ForkLiftDatabase extends Dexie {
  meals!: Table<Meal, number>;
  exercises!: Table<Exercise, number>;
  workoutSessions!: Table<WorkoutSession, number>;
  dailyGoals!: Table<DailyGoal, number>;
  waterLogs!: Table<WaterLog, number>;
  streaks!: Table<Streak, number>;
  mealTemplates!: Table<MealTemplate, number>;

  constructor() {
    super('forklift');
    this.version(1).stores({
      meals: '++id, eatenAt, type, isFavorite, updatedAt',
      exercises: '++id, scheduledFor, completedAt, name, updatedAt',
      dailyGoals: '++id, updatedAt',
      waterLogs: '++id, date, createdAt',
      streaks: '++id, &key',
      mealTemplates: '++id, name, type, useCount, updatedAt'
    });
    this.version(2).stores({
      meals: '++id, eatenAt, type, isFavorite, updatedAt',
      exercises: '++id, sessionId, scheduledFor, completedAt, name, updatedAt',
      workoutSessions: '++id, date, completedAt, startedAt, updatedAt',
      dailyGoals: '++id, updatedAt',
      waterLogs: '++id, date, createdAt',
      streaks: '++id, &key',
      mealTemplates: '++id, name, type, useCount, updatedAt'
    });
  }
}

export const db = new ForkLiftDatabase();
