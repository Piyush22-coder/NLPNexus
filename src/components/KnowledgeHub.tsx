import { useState } from 'react';
import { modules, type Concept } from '../data/nlp';
import { Plus, X, ArrowRight } from 'lucide-react';

const accentBg = {
  yellow: 'bg-yellow',
  red: 'bg-red text-paper',
  blue: 'bg-blue text-paper',
};
const accentText = {
  yellow: 'text-ink',
  red: 'text-paper',
  blue: 'text-paper',
};

export function KnowledgeHub() {
  const [activeModule, setActiveModule] = useState(0);
  const [modalConcept, setModalConcept] = useState<Concept | null>(null);

  return (
    <section id="knowledge" className="py-20 px-4 sm:px-6 bg-paper dark:bg-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-blue mb-2">// Section A Knowledge Hub</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Knowledge Hub</h2>
          <p className="mt-4 max-w-2xl text-base">Four expandable modules covering the full NLP pipeline — from raw text to transformer models. Click any concept to explore its definition, working, examples, and applications.</p>
        </div>

        {/* Module tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {modules.map((m, i) => (
            <button
              key={m.title}
              onClick={() => setActiveModule(i)}
              className={`brutal-border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                activeModule === i ? `${accentBg[m.accent]} ${accentText[m.accent]}` : 'bg-paper dark:bg-ink hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink'
              }`}
            >
              {String(i + 1).padStart(2, '0')} / {m.title}
            </button>
          ))}
        </div>

        {/* Concept cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {modules[activeModule].concepts.map((c, i) => (
            <button
              key={c.name}
              onClick={() => setModalConcept(c)}
              className="group brutal-card p-5 text-left brutal-shadow hover:-translate-y-1 hover:translate-x-[-2px] hover:brutal-border-thick transition-all"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`inline-block w-8 h-8 ${accentBg[modules[activeModule].accent]} brutal-border flex items-center justify-center font-display font-bold text-sm`}>
                  {i + 1}
                </span>
                <Plus size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-display font-bold text-lg uppercase leading-tight">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed line-clamp-2">{c.definition}</p>
              <div className="mt-3 font-mono text-xs uppercase text-blue dark:text-yellow flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight size={12} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {modalConcept && <ConceptModal concept={modalConcept} onClose={() => setModalConcept(null)} />}
    </section>
  );
}

function ConceptModal({ concept, onClose }: { concept: Concept; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50" onClick={onClose}>
      <div
        className="bg-paper dark:bg-ink brutal-border-thick brutal-shadow-lg max-w-3xl w-full max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 brutal-border border-l-0 border-r-0 border-t-0 bg-yellow sticky top-0">
          <h3 className="font-display font-bold text-2xl uppercase">{concept.name}</h3>
          <button onClick={onClose} className="brutal-border p-1.5 bg-paper hover:bg-ink hover:text-paper dark:bg-ink dark:hover:bg-paper dark:hover:text-ink transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <Field label="Definition" content={concept.definition} />
          <Field label="Purpose" content={concept.purpose} />
          <Field label="Working" content={concept.working} />
          <div className="brutal-border p-3 bg-yellow">
            <div className="section-label mb-1">Example</div>
            <code className="font-mono text-sm">{concept.example}</code>
          </div>
          <ListField label="Advantages" items={concept.advantages} accent="blue" />
          <ListField label="Limitations" items={concept.limitations} accent="red" />
          <ListField label="Applications" items={concept.applications} accent="yellow" />
        </div>
      </div>
    </div>
  );
}

function Field({ label, content }: { label: string; content: string }) {
  return (
    <div>
      <div className="section-label text-red mb-1">{label}</div>
      <p className="text-sm leading-relaxed">{content}</p>
    </div>
  );
}

function ListField({ label, items, accent }: { label: string; items: string[]; accent: 'yellow' | 'red' | 'blue' }) {
  const dot = { yellow: 'bg-yellow', red: 'bg-red', blue: 'bg-blue' };
  return (
    <div>
      <div className="section-label text-red mb-2">{label}</div>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm">
            <span className={`inline-block w-3 h-3 ${dot[accent]} brutal-border flex-shrink-0 mt-0.5`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
