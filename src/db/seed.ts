import { db } from './schema';
import { defaultGoal } from '../lib/nutrition';

export const seedDatabase = async () => {
  const goalCount = await db.dailyGoals.count();
  if (!goalCount) {
    await db.dailyGoals.add(defaultGoal);
  }

  const streakCount = await db.streaks.count();
  if (!streakCount) {
    await db.streaks.bulkAdd([
      { key: 'logging', current: 0, best: 0 },
      { key: 'protein', current: 0, best: 0 },
      { key: 'workout', current: 0, best: 0 },
      { key: 'water', current: 0, best: 0 }
    ]);
  }
};
