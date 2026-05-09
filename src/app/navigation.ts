import { Activity, BarChart3, Dumbbell, Home, Settings, Utensils } from 'lucide-react';

export type Screen = 'dashboard' | 'meals' | 'exercises' | 'analytics' | 'settings';

export const navItems = [
  { id: 'dashboard', label: 'Today', icon: Home },
  { id: 'meals', label: 'Meals', icon: Utensils },
  { id: 'exercises', label: 'Train', icon: Dumbbell },
  { id: 'analytics', label: 'Trends', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings }
] satisfies Array<{ id: Screen; label: string; icon: typeof Activity }>;
