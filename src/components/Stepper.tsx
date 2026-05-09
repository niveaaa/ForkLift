interface StepperProps {
  label: string;
  value: number;
  unit?: string;
  steps: number[];
  min?: number;
  onChange: (value: number) => void;
}

export const Stepper = ({ label, value, unit, steps, min = 0, onChange }: StepperProps) => {
  const update = (delta: number) => onChange(Math.max(min, value + delta));

  return (
    <div className="rounded-lg border border-white/8 bg-black/20 p-3">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <span className="text-sm font-medium text-slate-300">{label}</span>
          <div className="mt-1 text-3xl font-semibold leading-none text-slate-50">
            {value}
            {unit && <span className="ml-1 text-base text-slate-400">{unit}</span>}
          </div>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-2">
          {steps.map((step) => (
            <button
              key={step}
              className="min-h-10 min-w-12 rounded-md bg-ink-800 px-2 text-sm font-semibold text-slate-200 transition hover:bg-ink-700 active:scale-[0.98]"
              type="button"
              onClick={() => update(step)}
            >
              {step > 0 ? `+${step}` : step}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
