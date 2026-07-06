import { sustainabilityGoals } from '../data/nlp';

const nodes = [
  { label: 'Education', x: '50%', y: '0%' },
  { label: 'Healthcare', x: '100%', y: '25%' },
  { label: 'Accessibility', x: '100%', y: '75%' },
  { label: 'Regional Languages', x: '50%', y: '100%' },
  { label: 'Governance', x: '0%', y: '75%' },
  { label: 'Digital Inclusion', x: '0%', y: '25%' },
  { label: 'Assistive Tech', x: '80%', y: '50%' },
];

export function Sustainability() {
  return (
    <section id="sustainability" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-red mb-2">// Section F Sustainability</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">NLP for Society</h2>
          <p className="mt-4 max-w-2xl text-base">How NLP serves society — connected to education, healthcare, accessibility, and inclusion through the UN Sustainable Development Goals.</p>
        </div>

        {/* Central diagram */}
        <div className="relative brutal-border-thick p-8 bg-paper dark:bg-ink brutal-shadow mb-12 min-h-[400px] sm:min-h-[500px]">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            {nodes.map((n, i) => (
              <line
                key={i}
                x1="50%" y1="50%"
                x2={n.x} y2={n.y}
                stroke="currentColor"
                strokeWidth="3"
                className="text-ink dark:text-paper"
              />
            ))}
          </svg>

          {/* Center block */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-yellow brutal-border-thick px-6 py-4 brutal-shadow text-center">
              <div className="font-display font-bold text-xl sm:text-2xl uppercase">NLP for<br />Society</div>
            </div>
          </div>

          {/* Node blocks */}
          {nodes.map((n) => (
            <div
              key={n.label}
              className="absolute z-10 brutal-border bg-paper dark:bg-ink px-3 py-2 text-center hover:bg-yellow hover:text-ink transition-colors"
              style={{
                left: n.x,
                top: n.y,
                transform: `translate(-50%, -50%)`,
              }}
            >
              <span className="font-mono text-xs uppercase tracking-wider whitespace-nowrap">{n.label}</span>
            </div>
          ))}
        </div>

        {/* SDG cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sustainabilityGoals.map((g, i) => {
            const accents = ['bg-yellow', 'bg-red text-paper', 'bg-blue text-paper'];
            return (
              <div key={g.goal} className={`${accents[i % 3]} brutal-border-thick p-5 brutal-shadow`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-display font-bold text-3xl brutal-border bg-paper text-ink w-12 h-12 flex items-center justify-center">
                    {g.sdg}
                  </span>
                  <h3 className="font-display font-bold text-lg uppercase leading-tight">{g.goal}</h3>
                </div>
                <p className="text-sm">{g.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
