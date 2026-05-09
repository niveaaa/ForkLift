interface ChartBarsProps {
  data: Array<{ label: string; value: number }>;
  max?: number;
}

export const ChartBars = ({ data, max = Math.max(...data.map((item) => item.value), 1) }: ChartBarsProps) => (
  <div className="flex h-44 items-end gap-2 rounded-lg border border-white/8 bg-ink-850 p-4">
    {data.map((item) => {
      const height = Math.max(6, (item.value / max) * 100);
      return (
        <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-3">
          <div className="flex h-28 w-full items-end">
            <div className="w-full rounded-md bg-lift-500/80 transition-all" style={{ height: `${height}%` }} />
          </div>
          <span className="text-xs text-slate-500">{item.label}</span>
        </div>
      );
    })}
  </div>
);
