import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, Command } from 'lucide-react';

const links = [
  { label: 'Knowledge', href: '#knowledge' },
  { label: 'Comparison', href: '#comparison' },
  { label: 'Pipelines', href: '#pipelines' },
  { label: 'Applications', href: '#applications' },
  { label: 'Research', href: '#research' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Contributors', href: '#contributors' },
  { label: 'References', href: '#references' },
];

export function Nav({ dark, onToggleTheme, onOpenPalette }: { dark: boolean; onToggleTheme: () => void; onOpenPalette: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 brutal-border-thick border-l-0 border-r-0 border-t-0 transition-transform duration-200 ${scrolled ? 'bg-paper dark:bg-ink translate-y-0' : 'bg-paper dark:bg-ink translate-y-0'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 font-display font-bold text-lg uppercase tracking-tight">
          <span className="inline-block w-6 h-6 bg-yellow brutal-border" />
          NLP<span className="text-red">.</span>Repo
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-3 py-2 font-mono text-xs uppercase tracking-wider hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={onOpenPalette} className="brutal-border px-2 py-1.5 font-mono text-xs flex items-center gap-1 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors">
            <Command size={12} /> K
          </button>
          <button onClick={onToggleTheme} className="brutal-border p-2 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors" aria-label="Toggle theme">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => setOpen(!open)} className="lg:hidden brutal-border p-2" aria-label="Menu">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden brutal-border border-l-0 border-r-0 border-b-0 bg-paper dark:bg-ink">
          <div className="flex flex-col p-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-4 py-3 font-mono text-sm uppercase tracking-wider brutal-border border-l-0 border-r-0 border-t-0 hover:bg-yellow">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
