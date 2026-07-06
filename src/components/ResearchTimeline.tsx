import { useState } from 'react';
import { timeline, type Milestone } from '../data/nlp';
import { ChevronDown } from 'lucide-react';

export function ResearchTimeline() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="research" className="py-20 px-4 sm:px-6 bg-ink text-paper dark:bg-paper dark:text-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-yellow mb-2">// Section E Research & Innovation</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Research & Innovation</h2>
          <p className="mt-4 max-w-2xl text-base opacity-80">A vertical timeline of NLP milestones — from statistical models to multimodal AI. Click any milestone to expand.</p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 bg-paper dark:bg-ink -translate-x-1/2" />

          <div className="space-y-6">
            {timeline.map((m, i) => {
              const isOpen = open === i;
              const isLeft = i % 2 === 0;
              return (
                <div key={m.title} className={`relative flex ${isLeft ? 'sm:justify-start' : 'sm:justify-end'}`}>
                  {/* Milestone block */}
                  <div className={`w-full sm:w-[45%] ml-12 sm:ml-0 ${isLeft ? '' : 'sm:ml-0'}`}>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full brutal-border-thick p-5 bg-ink dark:bg-paper text-left transition-all hover:-translate-y-1"
                      style={{ borderColor: 'var(--paper)' }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs uppercase tracking-widest text-yellow">{m.year}</span>
                        <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </div>
                      <h3 className="font-display font-bold text-2xl uppercase mt-2">{m.title}</h3>
                      {isOpen && <MilestoneDetail m={m} />}
                    </button>
                  </div>

                  {/* Dot on line */}
                  <div
                    className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-5 h-5 bg-yellow brutal-border-thick"
                    style={{ borderColor: 'var(--paper)' }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function MilestoneDetail({ m }: { m: Milestone }) {
  return (
    <div className="mt-4 space-y-3">
      <div className="brutal-border p-3" style={{ borderColor: 'var(--paper)' }}>
        <div className="section-label text-yellow mb-1">Description</div>
        <p className="text-sm">{m.description}</p>
      </div>
      <div className="brutal-border p-3 bg-yellow text-ink" style={{ borderColor: 'var(--paper)' }}>
        <div className="section-label mb-1">Impact</div>
        <p className="text-sm">{m.impact}</p>
      </div>
    </div>
  );
}
