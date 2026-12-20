import { Cpu, Database, Lock, Terminal } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

const ICONS: Record<string, typeof Cpu> = {
  'endpoint-uem': Cpu,
  'automation-dev': Terminal,
  'identity-cloud': Database,
  'security-network': Lock,
};

const ACCENT_MAP: Record<SkillGroup['accent'], string> = {
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

export function SkillsSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('skills');

  return (
    <section
      id="skills"
      className={`border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-[#060b18] ${
        open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MobileSectionToggle
          sectionId="skills"
          code="06 // Technical Matrix"
          title="Technical Skills"
          badge={`${SKILL_GROUPS.length} Domains`}
        />

        <div className={open ? 'mt-5 block' : 'hidden md:block'}>
        <div className="mb-12 hidden flex-col gap-3 md:flex md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              06 // Technical Matrix
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Technical Skills by Technology
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Grouped across Endpoint Management, Automation &amp; C# Tooling, Cloud &amp; Identity, and Enterprise
            Security.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.id] ?? Cpu;
            return (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-start gap-3">
                  <div className={`rounded-xl border p-2.5 ${ACCENT_MAP[group.accent]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                        {skill.name}
                      </span>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-semibold border ${
                          ACCENT_MAP[group.accent]
                        }`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
