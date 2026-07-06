import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useScrollProgress } from '../hooks/useUtils';

export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-transparent">
      <div className="h-full bg-yellow" style={{ width: `${progress}%` }} />
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-blue text-paper brutal-border-thick brutal-shadow flex items-center justify-center hover:-translate-y-1 transition-transform"
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1200);
    return () => clearTimeout(t);
  }, []);
  if (done) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-paper dark:bg-ink flex flex-col items-center justify-center">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-6 h-16 bg-ink dark:bg-paper brutal-border-thick"
            style={{ animation: `blockLoad 0.6s ${i * 0.15}s ease-out forwards`, transformOrigin: 'bottom' }}
          />
        ))}
      </div>
      <div className="mt-4 font-display font-bold text-2xl uppercase">NLP.Repository</div>
      <div className="mt-1 font-mono text-xs uppercase tracking-widest opacity-60">Loading...</div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper dark:bg-paper dark:text-ink brutal-border-thick border-l-0 border-r-0 border-b-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-xl uppercase mb-3">
              <span className="inline-block w-6 h-6 bg-yellow brutal-border" />
              NLP<span className="text-red">.</span>Repo
            </div>
            <p className="text-sm opacity-70">An interactive repository explaining Natural Language Processing through visual storytelling and animated workflows.</p>
          </div>
          <div>
            <div className="section-label mb-3">Sections</div>
            <ul className="space-y-1.5 text-sm">
              <li><a href="#knowledge" className="hover:text-yellow">Knowledge Hub</a></li>
              <li><a href="#comparison" className="hover:text-yellow">Comparison Studio</a></li>
              <li><a href="#pipelines" className="hover:text-yellow">Pipelines</a></li>
              <li><a href="#applications" className="hover:text-yellow">Applications</a></li>
            </ul>
          </div>
          <div>
            <div className="section-label mb-3">More</div>
            <ul className="space-y-1.5 text-sm">
              <li><a href="#research" className="hover:text-yellow">Research</a></li>
              <li><a href="#sustainability" className="hover:text-yellow">Sustainability</a></li>
              <li><a href="#contributors" className="hover:text-yellow">Contributors</a></li>
              <li><a href="#references" className="hover:text-yellow">References</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 brutal-border border-l-0 border-r-0 border-t-0 flex flex-col sm:flex-row justify-between gap-2 text-xs font-mono uppercase tracking-wider opacity-60">
          <span>© 2026 NLP Knowledge Artifact Repository</span>
          <span>Built with Bauhaus Neo-Brutalist Design System</span>
        </div>
      </div>
    </footer>
  );
}
