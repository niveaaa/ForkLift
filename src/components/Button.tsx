import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  icon?: ReactNode;
}

const styles: Record<ButtonVariant, string> = {
  primary: 'bg-lift-500 text-ink-950 hover:bg-lift-600',
  secondary: 'bg-ink-800 text-slate-100 ring-1 ring-white/8 hover:bg-ink-700',
  ghost: 'text-slate-300 hover:bg-white/6'
};

export const Button = ({ className = '', icon, children, variant = 'primary', ...props }: ButtonProps) => (
  <button
    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
    {...props}
  >
    {icon}
    {children}
  </button>
);
