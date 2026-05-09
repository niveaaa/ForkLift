interface MetricCardProps {
  label: string;
  value: string;
  helper?: string;
  progress?: number;
  tone?: 'accent' | 'neutral';
}

export const MetricCard = ({ label, value, helper, progress, tone = 'neutral' }: MetricCardProps) => (
  <section className="rounded-lg border border-white/8 bg-ink-850 p-4 shadow-soft">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-50">{value}</p>
      </div>
      <div className={`h-2.5 w-2.5 rounded-full ${tone === 'accent' ? 'bg-lift-500' : 'bg-slate-500'}`} />
    </div>
    {typeof progress === 'number' && (
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/30">
        <div className="h-full rounded-full bg-lift-500 transition-all" style={{ width: `${progress}%` }} />
      </div>
    )}
    {helper && <p className="mt-3 text-sm text-slate-400">{helper}</p>}
  </section>
);
