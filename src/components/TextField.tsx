import type { InputHTMLAttributes } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const TextField = ({ label, className = '', ...props }: TextFieldProps) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
    <input
      className={`h-12 w-full rounded-lg border border-white/8 bg-black/20 px-3 text-base text-slate-50 outline-none transition placeholder:text-slate-600 focus:border-lift-500 ${className}`}
      {...props}
    />
  </label>
);
