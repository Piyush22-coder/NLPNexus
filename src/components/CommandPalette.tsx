import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';

const allSections = [
  { label: 'Knowledge Hub', href: '#knowledge', desc: '21 NLP concepts across 4 modules' },
  { label: 'Comparison Studio', href: '#comparison', desc: '5 side-by-side concept comparisons' },
  { label: 'Workflow Pipelines', href: '#pipelines', desc: '3 animated NLP pipelines' },
  { label: 'Industry Applications', href: '#applications', desc: '8 real-world NLP use cases' },
  { label: 'Research Timeline', href: '#research', desc: '7 milestones in NLP history' },
  { label: 'Sustainability', href: '#sustainability', desc: 'NLP for society and SDGs' },
  { label: 'Contributors', href: '#contributors', desc: 'Project team and contributions' },
  { label: 'References', href: '#references', desc: 'Books, papers, and tools' },
  { label: 'Nexus AI', href: '#', desc: 'AI knowledge assistant' },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = allSections.filter((s) =>
    s.label.toLowerCase().includes(query.toLowerCase()) || s.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-ink/50" onClick={onClose}>
      <div
        className="bg-paper dark:bg-ink brutal-border-thick brutal-shadow-lg w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 p-3 brutal-border border-l-0 border-r-0 border-t-0">
          <Search size={18} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections..."
            className="flex-1 bg-transparent font-mono text-sm focus:outline-none"
          />
          <button onClick={onClose} className="brutal-border p-1"><X size={14} /></button>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.map((s) => (
            <a
              key={s.label}
              href={s.href}
              onClick={onClose}
              className="block p-3 brutal-border border-l-0 border-r-0 border-t-0 last:border-b-0 hover:bg-yellow transition-colors"
            >
              <div className="font-display font-bold uppercase text-sm">{s.label}</div>
              <div className="font-mono text-xs opacity-60">{s.desc}</div>
            </a>
          ))}
          {filtered.length === 0 && (
            <div className="p-4 text-center font-mono text-sm opacity-60">No results found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
