import type { ReactNode } from 'react';
import { navItems, type Screen } from './navigation';

interface AppShellProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  children: ReactNode;
}

export const AppShell = ({ activeScreen, onNavigate, children }: AppShellProps) => (
  <div className="min-h-dvh bg-ink-950 text-slate-100">
    <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col">
      <header className="sticky top-0 z-20 border-b border-white/8 bg-ink-950/88 px-4 pb-3 pt-[calc(env(safe-area-inset-top)+1rem)] backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lift-500">ForkLift</p>
            <h1 className="mt-1 text-xl font-semibold text-slate-50">Personal tracker</h1>
          </div>
          <div className="rounded-full border border-white/8 bg-ink-850 px-3 py-2 text-sm text-slate-300">Offline ready</div>
        </div>
      </header>

      <main className="flex-1 px-4 pb-28 pt-5 sm:px-6">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-white/8 bg-ink-950/92 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <div className="mx-auto grid max-w-5xl grid-cols-5 px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium transition ${
                  active ? 'bg-ink-800 text-lift-500' : 'text-slate-500 hover:text-slate-200'
                }`}
                type="button"
                title={item.label}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={20} strokeWidth={2.1} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  </div>
);
