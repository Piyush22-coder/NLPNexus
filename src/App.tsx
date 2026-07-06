import { useEffect, useState } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Dashboard } from './components/Dashboard';
import { KnowledgeHub } from './components/KnowledgeHub';
import { ComparisonStudio } from './components/ComparisonStudio';
import { Pipelines } from './components/Pipelines';
import { IndustryApplications } from './components/IndustryApplications';
import { ResearchTimeline } from './components/ResearchTimeline';
import { Sustainability } from './components/Sustainability';
import { Contributors } from './components/Contributors';
import { References } from './components/References';
import { NexusAI } from './components/NexusAI';
import { CommandPalette } from './components/CommandPalette';
import { ScrollProgress, BackToTop, LoadingScreen, Footer } from './components/Premium';
import { useTheme } from './hooks/useUtils';

function App() {
  const { dark, toggle } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Nav dark={dark} onToggleTheme={toggle} onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <Hero />
        <Dashboard />
        <KnowledgeHub />
        <ComparisonStudio />
        <Pipelines />
        <IndustryApplications />
        <ResearchTimeline />
        <Sustainability />
        <Contributors />
        <References />
      </main>

      <Footer />
      <NexusAI />
      <BackToTop />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

export default App;
