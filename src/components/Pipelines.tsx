import { useState, useEffect, useRef } from 'react';
import { pipelines } from '../data/nlp';
import { Play, Pause, RotateCcw } from 'lucide-react';

const accentBg = {
  yellow: 'bg-yellow',
  red: 'bg-red text-paper',
  blue: 'bg-blue text-paper',
};

export function Pipelines() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [packetPos, setPacketPos] = useState(0);
  const rafRef = useRef<number | null>(null);
  const pipeline = pipelines[active];

  useEffect(() => {
    setPacketPos(0);
  }, [active]);

  useEffect(() => {
    if (!playing) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    let last = performance.now();
    const animate = (now: number) => {
      const dt = now - last;
      last = now;
      setPacketPos((p) => {
        const next = p + dt / 1500;
        return next > pipeline.steps.length ? 0 : next;
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [playing, pipeline.steps.length]);

  return (
    <section id="pipelines" className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-red mb-2">// Section C Workflow Pipelines</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Workflow Pipelines</h2>
          <p className="mt-4 max-w-2xl text-base">Animated SVG pipelines showing how data flows through each NLP stage. Solid blocks slide along hard connectors — assembly-line motion.</p>
        </div>

        {/* Pipeline selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {pipelines.map((p, i) => (
            <button
              key={p.title}
              onClick={() => setActive(i)}
              className={`brutal-border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                active === i ? `${accentBg[p.accent]} brutal-shadow` : 'bg-paper dark:bg-ink hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink'
              }`}
            >
              {String(i + 1).padStart(2, '0')} / {p.title}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setPlaying(!playing)} className="brutal-btn bg-yellow text-ink text-xs">
            {playing ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Play</>}
          </button>
          <button onClick={() => setPacketPos(0)} className="brutal-btn bg-paper dark:bg-ink text-xs">
            <RotateCcw size={14} /> Reset
          </button>
        </div>

        {/* Pipeline visualization */}
        <div className="brutal-border-thick p-6 sm:p-8 bg-paper dark:bg-ink brutal-shadow overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Horizontal flow */}
            <div className="relative flex items-center justify-between gap-1">
              {pipeline.steps.map((step, i) => {
                const isActive = Math.floor(packetPos) === i;
                return (
                  <div key={i} className="flex items-center flex-1">
                    <div
                      className={`relative brutal-border-thick px-3 py-4 flex-1 text-center transition-all ${
                        isActive ? `${accentBg[step.accent]} scale-105 -translate-y-1` : 'bg-paper dark:bg-ink'
                      }`}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider opacity-60">{String(i + 1).padStart(2, '0')}</div>
                      <div className="font-display font-bold text-xs sm:text-sm uppercase leading-tight mt-1">{step.label}</div>
                      {isActive && (
                        <div className="absolute -top-2 -right-2 w-4 h-4 bg-ink dark:bg-paper brutal-border animate-pulse" />
                      )}
                    </div>
                    {i < pipeline.steps.length - 1 && (
                      <div className="relative w-6 sm:w-10 h-1 bg-ink dark:bg-paper flex-shrink-0">
                        {/* Packet */}
                        {Math.floor(packetPos) === i && (
                          <div
                            className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 ${accentBg[step.accent]} brutal-border`}
                            style={{
                              left: `${(packetPos - Math.floor(packetPos)) * 100}%`,
                              transition: 'none',
                            }}
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-8 h-3 brutal-border bg-paper dark:bg-ink">
              <div
                className={`h-full ${accentBg[pipeline.accent]} transition-all duration-100`}
                style={{ width: `${(packetPos / pipeline.steps.length) * 100}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-xs">
              <span>STEP {Math.min(Math.floor(packetPos) + 1, pipeline.steps.length)} / {pipeline.steps.length}</span>
              <span>{Math.round((packetPos / pipeline.steps.length) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
