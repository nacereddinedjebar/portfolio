import { useMemo, useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers, Search, Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'SCCM & Tooling',
  'Intune & Cloud',
  'Automation & AD',
  'Security & Infra',
];

export function ProjectsSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('projects');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <section
      id="projects"
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'}`}
    >
      <MobileSectionToggle
        sectionId="projects"
        code="07 // Infrastructure Builds"
        title="Interactive Projects"
        badge={`${PROJECTS.length} Builds`}
      />

      <div className={open ? 'mt-5 block' : 'hidden md:block'}>
      <div className="mb-8 hidden flex-col gap-4 md:flex lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            07 // Systems &amp; Infrastructure Builds
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            Interactive Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Filter by platform or search across SCCM tooling, Intune UEM, Citrix golden images, and security
            automation. Click any card for architecture details.
          </p>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects by keyword, SCCM, Citrix, SQLite..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                category === cat
                  ? 'bg-cyan-600 font-semibold text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
          No projects matched &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                project.featured
                  ? 'border-cyan-500/40 bg-gradient-to-br from-white to-cyan-50/40 hover:border-cyan-400 dark:from-slate-900/90 dark:to-cyan-950/25'
                  : 'border-slate-200 bg-white hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {project.category}
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {project.status} • {project.year}
                  </span>
                </div>

                <h3 className="mt-3 flex items-center gap-2 font-display text-lg font-bold text-slate-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                  {project.featured && <Sparkles className="h-4 w-4 shrink-0 text-amber-400" />}
                  <span>{project.title}</span>
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                  <strong className="text-emerald-600 dark:text-emerald-400">Impact:</strong>{' '}
                  {project.impact}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-600 group-hover:translate-x-0.5 dark:text-cyan-400">
                  Inspect
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Project Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-cyan-500/30 bg-white p-6 shadow-2xl dark:bg-[#070d1f]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  {selected.category} • {selected.status} ({selected.year})
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="rounded-lg border border-slate-300 p-1.5 text-slate-600 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <p className="leading-relaxed text-slate-700 dark:text-slate-300">{selected.summary}</p>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 text-xs leading-relaxed text-emerald-900 dark:text-emerald-300">
                <strong>Operational Impact:</strong> {selected.impact}
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  <Layers className="h-4 w-4 text-cyan-500" />
                  Architecture &amp; Key Components
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {selected.architecture.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {selected.linkToTool && (
              <div className="mt-6 flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
                <a
                  href="#tools"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
                >
                  Open ConfigOps Showcase &amp; Screenshots
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
