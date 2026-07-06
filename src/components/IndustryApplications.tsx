import { useState } from 'react';
import { applications, type Application } from '../data/nlp';
import * as Icons from 'lucide-react';

export function IndustryApplications() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="applications" className="py-20 px-4 sm:px-6 bg-paper dark:bg-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-blue mb-2">// Section D Industry Applications</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Industry Applications</h2>
          <p className="mt-4 max-w-2xl text-base">Click any domain to see how NLP powers it — concepts used, benefits, and real-world examples.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {applications.map((app, i) => {
            const Icon = (Icons as any)[app.icon] || Icons.Box;
            const isOpen = expanded === i;
            return (
              <div
                key={app.name}
                className={`brutal-border-thick brutal-shadow cursor-pointer transition-all ${isOpen ? 'col-span-1 sm:col-span-2 lg:col-span-4 bg-yellow text-ink' : 'bg-paper dark:bg-ink hover:-translate-y-1 hover:translate-x-[-2px]'}`}
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                <div className="p-5 flex items-center gap-4">
                  <div className={`w-12 h-12 brutal-border-thick flex items-center justify-center flex-shrink-0 ${isOpen ? 'bg-ink text-yellow' : 'bg-yellow text-ink'}`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl uppercase">{app.name}</h3>
                    {!isOpen && <p className="text-sm mt-1 line-clamp-1 opacity-70">{app.overview}</p>}
                  </div>
                  <Icons.ChevronDown size={20} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </div>
                {isOpen && <AppDetail app={app} />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AppDetail({ app }: { app: Application }) {
  return (
    <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="brutal-border p-3 bg-paper">
        <div className="section-label mb-1">Overview</div>
        <p className="text-sm">{app.overview}</p>
      </div>
      <div className="brutal-border p-3 bg-paper">
        <div className="section-label mb-2">NLP Concepts</div>
        <ul className="space-y-1">
          {app.concepts.map((c) => <li key={c} className="text-sm flex items-center gap-2"><span className="w-2 h-2 bg-ink" />{c}</li>)}
        </ul>
      </div>
      <div className="brutal-border p-3 bg-paper">
        <div className="section-label mb-2">Benefits</div>
        <ul className="space-y-1">
          {app.benefits.map((b) => <li key={b} className="text-sm flex items-center gap-2"><span className="w-2 h-2 bg-red" />{b}</li>)}
        </ul>
      </div>
      <div className="brutal-border p-3 bg-paper">
        <div className="section-label mb-1">Real-world Example</div>
        <p className="text-sm">{app.example}</p>
      </div>
    </div>
  );
}
