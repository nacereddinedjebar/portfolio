import { Briefcase, Globe, GraduationCap, Languages, Shield } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE } from '../config/profile';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

export function AboutSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('about');

  return (
    <section
      id="about"
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'}`}
    >
      <MobileSectionToggle sectionId="about" code="01 // Operator Profile" title="About Me" badge="12+ Yrs" />

      <div className={open ? 'mt-5 block' : 'hidden md:block'}>
        <div className="mb-12 hidden flex-col gap-3 md:flex md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            01 // Operator Profile &amp; Career Log
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            About Me
          </h2>
        </div>
        <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
          Over 12 years supporting, hardening, and automating mission-critical Microsoft infrastructure across banking,
          government, and managed cloud service providers.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left column: Identity & Education */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Systems Engineering Philosophy
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              I focus on eliminating repetitive administrative toil through native tooling, deterministic PowerShell
              automation, and zero-footprint endpoint engineering. Whether deploying OS images over PXE, governing
              cross-platform fleets in Intune, or extending SCCM with custom C# tooling, reliability and security
              baselines always come first.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 text-xs sm:grid-cols-2 dark:border-slate-800">
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">Engineering Scope</div>
                  <div className="text-slate-500 dark:text-slate-400">Global Enterprise &amp; Cloud</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">Core Focus</div>
                  <div className="text-slate-500 dark:text-slate-400">SCCM, Intune, AD &amp; Security</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 sm:col-span-2">
                <Languages className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">Languages</div>
                  <div className="text-slate-500 dark:text-slate-400">
                    {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' • ')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-cyan-500" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Education</h3>
            </div>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </span>
                    <span className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">{edu.period}</span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">{edu.field}</div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{edu.institution}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Experience Timeline */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <div className="mb-6 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-cyan-500" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Professional Experience Timeline
              </h3>
            </div>

            <div className="relative space-y-7 border-l border-slate-200 pl-6 dark:border-slate-800">
              {EXPERIENCE.map((job) => (
                <div key={job.id} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 ${
                      job.current
                        ? 'border-cyan-400 bg-cyan-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                        : 'border-slate-400 bg-slate-200 dark:border-slate-600 dark:bg-slate-800'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {job.role}
                      </h4>
                      <div className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                        {job.sector}
                      </div>
                    </div>
                    <div className="text-right font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <div>{job.period}</div>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
