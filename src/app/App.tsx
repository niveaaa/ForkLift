import { useEffect, useState } from 'react';
import { AppShell } from './AppShell';
import type { Screen } from './navigation';
import { seedDatabase } from '../db/seed';
import { AnalyticsScreen } from '../features/analytics/AnalyticsScreen';
import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { ExercisesScreen } from '../features/exercises/ExercisesScreen';
import { MealsScreen } from '../features/meals/MealsScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';

export const App = () => {
  const [screen, setScreen] = useState<Screen>('dashboard');

  useEffect(() => {
    void seedDatabase();
  }, []);

  return (
    <AppShell activeScreen={screen} onNavigate={setScreen}>
      {screen === 'dashboard' && <DashboardScreen onNavigate={setScreen} />}
      {screen === 'meals' && <MealsScreen />}
      {screen === 'exercises' && <ExercisesScreen />}
      {screen === 'analytics' && <AnalyticsScreen />}
      {screen === 'settings' && <SettingsScreen />}
    </AppShell>
  );
};
