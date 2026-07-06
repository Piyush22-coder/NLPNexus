import { references, type Reference } from '../data/nlp';
import { Book, FileText, FileCode, Package, Wrench } from 'lucide-react';

const categories: { name: Reference['category']; icon: any; accent: 'yellow' | 'red' | 'blue' }[] = [
  { name: 'Books', icon: Book, accent: 'yellow' },
  { name: 'Research Papers', icon: FileText, accent: 'red' },
  { name: 'Official Documentation', icon: FileCode, accent: 'blue' },
  { name: 'Libraries', icon: Package, accent: 'yellow' },
  { name: 'Tools Used', icon: Wrench, accent: 'red' },
];

const accentBg = {
  yellow: 'bg-yellow',
  red: 'bg-red text-paper',
  blue: 'bg-blue text-paper',
};

export function References() {
  return (
    <section id="references" className="py-20 px-4 sm:px-6 bg-ink text-paper dark:bg-paper dark:text-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-yellow mb-2">// Section H References</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">References</h2>
          <p className="mt-4 max-w-2xl text-base opacity-80">Categorized resources — books, research papers, documentation, libraries, and tools used to build this repository.</p>
        </div>

        <div className="space-y-10">
          {categories.map((cat) => {
            const items = references.filter((r) => r.category === cat.name);
            if (items.length === 0) return null;
            const Icon = cat.icon;
            return (
              <div key={cat.name}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 ${accentBg[cat.accent]} brutal-border-thick flex items-center justify-center`} style={{ borderColor: 'var(--paper)' }}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase">{cat.name}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((r) => (
                    <div key={r.title} className="brutal-border-thick p-4 bg-ink dark:bg-paper" style={{ borderColor: 'var(--paper)' }}>
                      <h4 className="font-display font-bold text-base uppercase leading-tight">{r.title}</h4>
                      <div className="font-mono text-xs uppercase tracking-wider text-yellow mt-1">{r.author}</div>
                      <p className="text-sm mt-2 opacity-80">{r.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
