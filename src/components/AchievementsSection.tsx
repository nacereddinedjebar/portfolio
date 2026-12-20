import { Award, Gauge, Zap } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

export function AchievementsSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('achievements');

  return (
    <section
      id="achievements"
      className={`border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-[#060b18] ${
        open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MobileSectionToggle
          sectionId="achievements"
          code="02 // Engineering Impact"
          title="Key Achievements"
          badge={`${ACHIEVEMENTS.length} Highlights`}
        />

        <div className={open ? 'mt-5 block' : 'hidden md:block'}>
        <div className="mb-12 hidden flex-col gap-3 md:flex md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              02 // Measurable Engineering Impact
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Key Achievements
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Quantifiable operational speedups, security hardening, and high-concurrency tooling delivered in production
            enterprise environments.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300">
                    {item.metric}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <Gauge className="h-3.5 w-3.5 text-emerald-500" />
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-emerald-800 dark:text-emerald-300">
                <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{item.impact}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
          <Award className="h-4 w-4 text-cyan-500" />
          <span>Benchmarks verified in staging SCCM Current Branch environment across up to 1,000 endpoints.</span>
        </div>
        </div>
      </div>
    </section>
  );
}
