import { contributors } from '../data/nlp';

const accentBg = {
  yellow: 'bg-yellow',
  red: 'bg-red text-paper',
};

export function Contributors() {
  return (
    <section id="contributors" className="py-20 px-4 sm:px-6 bg-paper dark:bg-ink">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="section-label text-blue mb-2">// Section G Contributors</div>
          <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase">Contributors</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contributors.map((c) => (
            <div key={c.name} className="brutal-border-thick brutal-shadow bg-paper dark:bg-ink">
              <div className={`${accentBg[c.accent]} p-5 brutal-border border-l-0 border-r-0 border-t-0`}>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-paper dark:bg-ink brutal-border-thick overflow-hidden flex-shrink-0">
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl uppercase">{c.name}</h3>
                    <div className="font-mono text-xs uppercase tracking-wider">{c.role}</div>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="section-label mb-2">Responsibilities</div>
                <ul className="space-y-1.5 mb-4">
                  {c.responsibilities.map((r) => (
                    <li key={r} className="text-sm flex items-center gap-2">
                      <span className="inline-block w-2 h-2 bg-ink dark:bg-paper" /> {r}
                    </li>
                  ))}
                </ul>
                <div className="section-label mb-2">Contribution</div>
                <div className="h-6 brutal-border bg-paper dark:bg-ink">
                  <div className={`h-full ${accentBg[c.accent]} flex items-center justify-end pr-2`} style={{ width: `${c.contribution}%` }}>
                    <span className="font-display font-bold text-sm">{c.contribution}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contribution matrix */}
        <div className="brutal-border-thick brutal-shadow overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-ink text-paper dark:bg-paper dark:text-ink">
                <th className="p-3 text-left font-mono text-xs uppercase tracking-wider brutal-border border-l-0 border-t-0 border-r-0">Contributor</th>
                <th className="p-3 text-left font-mono text-xs uppercase tracking-wider brutal-border border-l-0 border-t-0 border-r-0">Role</th>
                <th className="p-3 text-left font-mono text-xs uppercase tracking-wider brutal-border border-l-0 border-t-0 border-r-0">Responsibilities</th>
                <th className="p-3 text-right font-mono text-xs uppercase tracking-wider border-t-0 border-r-0">Contribution</th>
              </tr>
            </thead>
            <tbody>
              {contributors.map((c, i) => (
                <tr key={c.name} className={i % 2 === 0 ? 'bg-paper dark:bg-ink' : 'bg-yellow/30 dark:bg-paper/10'}>
                  <td className="p-3 font-display font-bold uppercase brutal-border border-l-0 border-r-0 border-t-0">{c.name}</td>
                  <td className="p-3 brutal-border border-l-0 border-r-0 border-t-0">{c.role}</td>
                  <td className="p-3 text-sm brutal-border border-l-0 border-r-0 border-t-0">{c.responsibilities.join(', ')}</td>
                  <td className="p-3 text-right font-display font-bold">{c.contribution}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
