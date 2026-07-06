import { useState } from 'react';
import { comparisons } from '../data/nlp';

export function ComparisonStudio() {
  const [active, setActive] = useState(0);
  const comp = comparisons[active];

  return (
    <section id="comparison" className="py-20 px-4 sm:px-6 bg-ink text-paper dark:bg-paper dark:text-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-yellow mb-2">// Section B Comparison Studio</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Comparison Studio</h2>
          <p className="mt-4 max-w-2xl text-base opacity-80">Side-by-side analysis of key NLP concepts — working, advantages, limitations, speed, accuracy, and best use cases.</p>
        </div>

        {/* Comparison selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {comparisons.map((c, i) => (
            <button
              key={c.title}
              onClick={() => setActive(i)}
              className={`brutal-border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                active === i ? 'bg-yellow text-ink' : 'bg-transparent hover:bg-paper hover:text-ink dark:hover:bg-ink dark:hover:text-paper'
              }`}
              style={{ borderColor: 'var(--paper)' }}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Comparison panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 brutal-border-thick" style={{ borderColor: 'var(--paper)' }}>
          <ComparisonPanel side={comp.left} accent="yellow" />
          <ComparisonPanel side={comp.right} accent="red" />
        </div>
      </div>
    </section>
  );
}

function ComparisonPanel({ side, accent }: { side: typeof comparisons[0]['left']; accent: 'yellow' | 'red' }) {
  const bg = accent === 'yellow' ? 'bg-yellow text-ink' : 'bg-red text-paper';
  return (
    <div className="p-6 sm:p-8">
      <div className={`${bg} brutal-border-thick p-4 mb-6`} style={{ borderColor: 'var(--paper)' }}>
        <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase">{side.name}</h3>
      </div>

      <div className="space-y-5">
        <div>
          <div className="section-label text-yellow mb-1">Working</div>
          <p className="text-sm leading-relaxed">{side.working}</p>
        </div>

        <div>
          <div className="section-label text-yellow mb-2">Advantages</div>
          <ul className="space-y-1">
            {side.advantages.map((a) => (
              <li key={a} className="text-sm flex items-start gap-2">
                <span className="inline-block w-2 h-2 bg-yellow mt-1.5 flex-shrink-0" /> {a}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="section-label text-red mb-2">Limitations</div>
          <ul className="space-y-1">
            {side.limitations.map((l) => (
              <li key={l} className="text-sm flex items-start gap-2">
                <span className="inline-block w-2 h-2 bg-red mt-1.5 flex-shrink-0" /> {l}
              </li>
            ))}
          </ul>
        </div>

        {/* Flat bar charts */}
        <div className="space-y-3 pt-2">
          <Bar label="Speed" value={side.speed} accent={accent} />
          <Bar label="Accuracy" value={side.accuracy} accent={accent} />
        </div>

        <div>
          <div className="section-label text-yellow mb-2">Best Use Cases</div>
          <div className="flex flex-wrap gap-2">
            {side.useCases.map((u) => (
              <span key={u} className="brutal-border px-2 py-1 font-mono text-xs" style={{ borderColor: 'var(--paper)' }}>
                {u}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Bar({ label, value, accent }: { label: string; value: number; accent: 'yellow' | 'red' }) {
  const [open, setOpen] = useState(false);
  const fill = accent === 'yellow' ? 'bg-yellow' : 'bg-red';
  return (
    <div>
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full mb-1">
        <span className="font-mono text-xs uppercase tracking-wider">{label}</span>
        <span className="font-display font-bold text-sm">{value}%</span>
      </button>
      <div className="h-4 brutal-border" style={{ borderColor: 'var(--paper)' }}>
        <div className={`h-full ${fill} transition-all duration-700`} style={{ width: open ? `${value}%` : `${value}%` }} />
      </div>
    </div>
  );
}
