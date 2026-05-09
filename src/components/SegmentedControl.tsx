interface SegmentedControlProps<T extends string> {
  value: T;
  options: Array<{ label: string; value: T }>;
  onChange: (value: T) => void;
}

export const SegmentedControl = <T extends string>({ value, options, onChange }: SegmentedControlProps<T>) => (
  <div className="grid rounded-lg bg-black/25 p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
    {options.map((option) => (
      <button
        key={option.value}
        className={`min-h-10 rounded-md px-3 text-sm font-semibold transition ${
          option.value === value ? 'bg-slate-100 text-ink-950' : 'text-slate-400 hover:text-slate-100'
        }`}
        type="button"
        onClick={() => onChange(option.value)}
      >
        {option.label}
      </button>
    ))}
  </div>
);
