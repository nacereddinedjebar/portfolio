import { useMemo, useState } from 'react';
import { BookOpen, Check, Code2, Copy, Download, FileCode2, Search, ShieldCheck, Terminal, X } from 'lucide-react';
import { POWERSHELL_SCRIPTS, type PowerShellScript, type ScriptCategory } from '../data/scripts';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

const CATEGORIES: ('All' | ScriptCategory)[] = [
  'All',
  'SCCM / MECM',
  'Active Directory',
  'Security & LAPS',
  'Endpoint & Intune',
  'Networking & Print',
];

export function ScriptsSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('scripts');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ScriptCategory>('All');
  const [showAllScripts, setShowAllScripts] = useState(false);
  const [selectedScript, setSelectedScript] = useState<PowerShellScript | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POWERSHELL_SCRIPTS.filter((script) => {
      const matchesCat = category === 'All' || script.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        script.title.toLowerCase().includes(q) ||
        script.fileName.toLowerCase().includes(q) ||
        script.description.toLowerCase().includes(q) ||
        script.resolves.toLowerCase().includes(q) ||
        script.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleDownloadPs1 = (script: PowerShellScript) => {
    const blob = new Blob([script.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = script.fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isFiltered = query.trim().length > 0 || category !== 'All';
  const displayedScripts = isFiltered || showAllScripts ? filtered : filtered.slice(0, 6);

  return (
    <section
      id="scripts"
      className={`border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-[#060b18] ${
        open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MobileSectionToggle
          sectionId="scripts"
          code="04 // Automation Repository"
          title="PowerShell Script Vault"
          badge={`${POWERSHELL_SCRIPTS.length} Scripts`}
        />

        <div className={open ? 'mt-5 block' : 'hidden md:block'}>
        <div className="mb-8 hidden flex-col gap-4 md:flex lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              04 // Production Automation Repository
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              PowerShell Script Vault ({POWERSHELL_SCRIPTS.length})
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Real-world PowerShell automation authored for SCCM/MECM, Active Directory, LAPS &amp; BitLocker,
              Microsoft Intune, and enterprise networking—sanitized for public use with full explanations and{' '}
              <code className="text-cyan-600 dark:text-cyan-400">.ps1</code> download.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-800 dark:text-emerald-200">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>All internal domains, IPs, hostnames &amp; license keys sanitized</span>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search scripts: SCCM, LAPS, BitLocker, GPO, DHCP, Intune..."
              aria-label="Search PowerShell scripts"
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
                    ? 'bg-emerald-600 font-semibold text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Script Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
            No PowerShell scripts matched &ldquo;{query}&rdquo;. Try clearing filters or searching another keyword.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedScripts.map((script) => (
              <article
                key={script.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      <FileCode2 className="h-3.5 w-3.5" />
                      {script.fileName}
                    </span>
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                      {script.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {script.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {script.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] dark:border-slate-800 dark:bg-slate-950/60">
                    <div className="font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                      What it resolves:
                    </div>
                    <p className="mt-1 line-clamp-2 text-slate-600 dark:text-slate-400">
                      {script.resolves}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {script.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedScript(script)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-cyan-600 dark:bg-cyan-600 dark:hover:bg-cyan-500"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Explanation &amp; Code
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(script.code, script.id)}
                    aria-label={`Copy ${script.fileName}`}
                    className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    {copiedId === script.id ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadPs1(script)}
                    aria-label={`Download ${script.fileName}`}
                    className="rounded-xl border border-slate-300 p-2 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {!isFiltered && filtered.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllScripts((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 font-mono text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              {showAllScripts
                ? 'Show Compact Preview (6)'
                : `Show All ${filtered.length} PowerShell Scripts (+${filtered.length - 6} more)`}
            </button>
          </div>
        )}
        </div>
      </div>

      {/* Script Detail Modal */}
      {selectedScript && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedScript(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-cyan-500/30 bg-white shadow-2xl dark:bg-[#070d1f]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-[#070d1f]/95">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <Terminal className="h-4 w-4" />
                  <span>{selectedScript.fileName}</span>
                  <span>•</span>
                  <span>{selectedScript.category}</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {selectedScript.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedScript(null)}
                aria-label="Close script modal"
                className="rounded-lg border border-slate-300 p-1.5 text-slate-600 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    What It Does
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedScript.description}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Problem Resolved
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                    {selectedScript.resolves}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Step-by-Step Execution Logic
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedScript.explanation.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  {selectedScript.parameters.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        Parameters
                      </h4>
                      <div className="mt-2.5 space-y-2 text-xs">
                        {selectedScript.parameters.map((p) => (
                          <div key={p.name}>
                            <code className="font-semibold text-cyan-700 dark:text-cyan-300">{p.name}</code>{' '}
                            <span className="font-mono text-[10px] text-slate-500">[{p.type}]</span>
                            <div className="text-slate-600 dark:text-slate-400">{p.description}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Prerequisites ({selectedScript.targetPlatform})
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                      {selectedScript.prerequisites.map((req) => (
                        <li key={req}>• {req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                    <Code2 className="h-4 w-4 text-cyan-500" />
                    Sanitized PowerShell Source
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(selectedScript.code, selectedScript.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-200"
                    >
                      {copiedId === selectedScript.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === selectedScript.id ? 'Copied' : 'Copy Code'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadPs1(selectedScript)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download .ps1
                    </button>
                  </div>
                </div>

                <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-cyan-100">
                  <code>{selectedScript.code}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
