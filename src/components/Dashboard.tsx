import { useInView, useCountUp } from '../hooks/useUtils';

const stats = [
  { value: 21, label: 'NLP Concepts', accent: 'yellow' as const, suffix: '' },
  { value: 5, label: 'Comparative Studies', accent: 'red' as const, suffix: '' },
  { value: 3, label: 'Interactive Pipelines', accent: 'blue' as const, suffix: '' },
  { value: 8, label: 'Industry Applications', accent: 'yellow' as const, suffix: '' },
  { value: 7, label: 'Research Insights', accent: 'red' as const, suffix: '' },
  { value: 6, label: 'Sustainability Goals', accent: 'blue' as const, suffix: '' },
  { value: 2, label: 'Contributors', accent: 'yellow' as const, suffix: '' },
];

const accentBg = {
  yellow: 'bg-yellow',
  red: 'bg-red text-paper',
  blue: 'bg-blue text-paper',
};

export function Dashboard() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-red mb-2">// 00 Dashboard</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Repository at a Glance</h2>
        </div>

        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} inView={inView} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, inView, delay }: { stat: typeof stats[0]; inView: boolean; delay: number }) {
  const count = useCountUp(stat.value, inView, 1500);
  return (
    <div
      className={`${accentBg[stat.accent]} brutal-border-thick p-4 sm:p-6 brutal-shadow transition-transform hover:-translate-y-1 hover:translate-x-[-2px]`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
        {count}{stat.suffix}
      </div>
      <div className="font-mono text-xs uppercase tracking-wider mt-2">{stat.label}</div>
    </div>
  );
}
