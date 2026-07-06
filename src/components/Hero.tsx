import { ArrowRight, BookOpen } from 'lucide-react';
import { useTypedText } from '../hooks/useUtils';

const cycleWords = [
  'Sentence Segmentation',
  'Tokenization',
  'Feature Engineering',
  'Word Embeddings',
  'Word2Vec',
  'FastText',
  'Contextual Embeddings',
  'Transformer Models',
];

export function Hero() {
  const typed = useTypedText(cycleWords);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      {/* Geometric blocks */}
      <div className="absolute top-20 right-0 w-40 h-40 sm:w-64 sm:h-64 bg-yellow brutal-border-thick -rotate-6 hidden sm:block" />
      <div className="absolute bottom-20 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-red brutal-border-thick rotate-12 hidden sm:block" />
      <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-blue brutal-border-thick hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="inline-block bg-ink text-paper dark:bg-paper dark:text-ink px-3 py-1 font-mono text-xs uppercase tracking-widest mb-6">
          NLP Knowledge Artifact Repository
        </div>

        <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] uppercase text-balance max-w-5xl">
          Understanding<br />
          <span className="bg-yellow brutal-border-thick inline-block px-2 -rotate-1">Human</span>{' '}
          <span className="text-red">Language</span><br />
          Through <span className="bg-blue text-paper inline-block px-2 rotate-1">AI</span>
        </h1>

        <p className="mt-8 max-w-2xl text-base sm:text-lg leading-relaxed">
          An interactive repository that explains Natural Language Processing using visual storytelling, animated workflows, comparisons, research insights, and real-world applications.
        </p>

        {/* Typed text */}
        <div className="mt-8 brutal-border-thick inline-block bg-paper dark:bg-ink px-4 py-2">
          <span className="font-mono text-sm sm:text-base text-blue dark:text-yellow">
            {'> '}
            {typed}
            <span className="inline-block w-2 h-5 bg-ink dark:bg-paper ml-1 animate-blink align-middle" />
          </span>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#knowledge" className="brutal-btn bg-yellow text-ink">
            Explore Repository <ArrowRight size={18} />
          </a>
          <a href="#pipelines" className="brutal-btn bg-paper dark:bg-ink">
            Start Learning <BookOpen size={18} />
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-ink text-paper dark:bg-paper dark:text-ink py-2 overflow-hidden brutal-border-thick border-l-0 border-r-0 border-b-0">
        <div className="marquee-track flex whitespace-nowrap font-mono text-xs uppercase tracking-widest">
          {Array(4).fill(null).map((_, i) => (
            <span key={i} className="flex">
              {['Tokenization', 'Word2Vec', 'TF-IDF', 'Transformers', 'BERT', 'GPT', 'FastText', 'Embeddings', 'N-Grams', 'Lemmatization'].map((w) => (
                <span key={w} className="mx-6 flex items-center gap-6">
                  {w} <span className="text-yellow dark:text-red">/</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
