import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Gauge,
  Layers,
  Lock,
  Mail,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CONFIGOPS_BENCHMARKS,
  CONFIGOPS_META,
  CONFIGOPS_MODULES,
  CONFIGOPS_SCREENSHOTS,
  CONFIGOPS_SECURITY_PILLARS,
  type ConfigOpsScreenshot,
} from '../data/configops';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

type TabId = 'capabilities' | 'screenshots' | 'benchmarks';
type ScreenshotFilter = 'All' | ConfigOpsScreenshot['category'];

const SCREENSHOT_CATEGORIES: ScreenshotFilter[] = [
  'All',
  'Device',
  'Security',
  'Remote Tools',
  'Collection',
  'User Analyzer',
  'Distribution & Apps',
];

export function ConfigOpsSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('tools');
  const [activeTab, setActiveTab] = useState<TabId>('capabilities');
  const [imgFilter, setImgFilter] = useState<ScreenshotFilter>('All');
  const [showAllShots, setShowAllShots] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredScreenshots =
    imgFilter === 'All'
      ? CONFIGOPS_SCREENSHOTS
      : CONFIGOPS_SCREENSHOTS.filter((s) => s.category === imgFilter);
  const displayedScreenshots =
    imgFilter === 'All' && !showAllShots ? filteredScreenshots.slice(0, 6) : filteredScreenshots;

  const mailtoHref = `mailto:${CONFIGOPS_META.contactEmail}?subject=${encodeURIComponent(
    CONFIGOPS_META.licensingSubject
  )}`;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredScreenshots.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredScreenshots.length) % filteredScreenshots.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredScreenshots.length]);

  const activeShot = lightboxIndex !== null ? filteredScreenshots[lightboxIndex] : null;

  return (
    <section
      id="tools"
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'}`}
    >
      <MobileSectionToggle
        sectionId="tools"
        code="03 // Flagship Enterprise Tooling"
        title={CONFIGOPS_META.name}
        badge={`v${CONFIGOPS_META.version}`}
      />

      <div className={open ? 'mt-5 block' : 'hidden md:block'}>
      {/* Header */}
      <div className="mb-10 hidden flex-col gap-4 md:flex lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            03 // Flagship Enterprise Tooling
          </span>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              {CONFIGOPS_META.name}
            </h2>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
              v{CONFIGOPS_META.version} • Enterprise 64-bit
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            An enterprise-grade, zero-external-dependency C# / .NET 4.8 extension built natively for{' '}
            <strong className="text-slate-900 dark:text-white">
              Microsoft Endpoint Configuration Manager (SCCM / MECM)
            </strong>
            . Replaces slow nested console wizards with multi-threaded diagnostics, 1-click collection membership
            removal, LAPS &amp; BitLocker retrieval, live remote registry software audits, remote shells/logs,
            AD+SCCM user analytics, and SQLite-backed off-peak content distribution scheduling.
          </p>
        </div>

        <a
          href={mailtoHref}
          className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-500 hover:to-emerald-500"
        >
          <Mail className="h-4 w-4" />
          Request License / Demo
        </a>
      </div>

      {/* Security & Architecture Strip */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {CONFIGOPS_SECURITY_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-cyan-500/20 dark:bg-slate-900/60"
          >
            <div className="flex items-center gap-2 font-display text-xs font-bold text-slate-900 dark:text-cyan-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>{pillar.title}</span>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-400">
              {pillar.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Mode Switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="ConfigOps views">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'capabilities'}
            onClick={() => setActiveTab('capabilities')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'capabilities'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/25'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Layers className="h-4 w-4" />
            Capabilities &amp; Modules ({CONFIGOPS_MODULES.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'screenshots'}
            onClick={() => setActiveTab('screenshots')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'screenshots'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/25'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Eye className="h-4 w-4" />
            Screenshots Gallery ({CONFIGOPS_SCREENSHOTS.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'benchmarks'}
            onClick={() => setActiveTab('benchmarks')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'benchmarks'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/25'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Gauge className="h-4 w-4" />
            Benchmarks vs Native SCCM
          </button>
        </div>

        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          {CONFIGOPS_META.footprint}
        </div>
      </div>

      {/* Tab 1: Capabilities */}
      {activeTab === 'capabilities' && (
        <div className="grid gap-6 md:grid-cols-2">
          {CONFIGOPS_MODULES.map((mod) => (
            <article
              key={mod.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/65"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-700 dark:bg-slate-800 dark:text-cyan-300">
                    {mod.node}
                  </span>
                  {mod.badge && (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      {mod.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {mod.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {mod.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {mod.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11.5px] text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <strong className="text-slate-800 dark:text-slate-200">Problem Solved:</strong>{' '}
                {mod.problemSolved}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 2: Screenshots Gallery */}
      {activeTab === 'screenshots' && (
        <div>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {SCREENSHOT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setImgFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    imgFilter === cat
                      ? 'bg-cyan-500/20 font-semibold text-cyan-700 ring-1 ring-cyan-500/50 dark:text-cyan-300'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-500/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] text-amber-800 dark:text-amber-300">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>All server names, device IDs, IPs, keys &amp; user PII redacted</span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayedScreenshots.map((shot, idx) => (
              <div
                key={shot.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block aspect-video w-full overflow-hidden bg-slate-950 text-left"
                >
                  <img
                    src={shot.src}
                    alt={`${shot.title} — redacted ConfigOps screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-3 opacity-90">
                    <span className="rounded bg-cyan-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur">
                      {shot.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-slate-900/85 px-2 py-1 font-mono text-[10px] text-white">
                      <Maximize2 className="h-3 w-3" />
                      Inspect
                    </span>
                  </div>
                </button>

                <div className="p-4">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {shot.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {shot.caption}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {shot.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {imgFilter === 'All' && filteredScreenshots.length > 6 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllShots((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
              >
                {showAllShots
                  ? 'Show Compact Gallery (6)'
                  : `Show All ${filteredScreenshots.length} Screenshots (+${filteredScreenshots.length - 6} more)`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Benchmarks */}
      {activeTab === 'benchmarks' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-100/80 font-mono text-[11px] uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Operational Workflow</th>
                  <th className="px-5 py-3.5">Native SCCM Console</th>
                  <th className="px-5 py-3.5">Custom PowerShell</th>
                  <th className="px-5 py-3.5 text-cyan-700 dark:text-cyan-300">ConfigOps Tools</th>
                  <th className="px-5 py-3.5">Operational Gain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {CONFIGOPS_BENCHMARKS.map((row) => (
                  <tr key={row.workflow} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {row.workflow}
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{row.nativeSccm}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{row.powerShell}</td>
                    <td className="px-5 py-4 font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {row.configOps}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-block whitespace-nowrap rounded-md bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                        {row.gain}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Commercial Licensing & Demo Inquiry Box (Replaces public installer download) */}
      <div className="mt-10 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-[#070f23] to-slate-950 p-6 text-slate-100 shadow-xl sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
              <Lock className="h-4 w-4" />
              <span>COMMERCIAL_LICENSING // ConfigOps v{CONFIGOPS_META.version}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Interested in ConfigOps Right Click Tools?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              ConfigOps v{CONFIGOPS_META.version} is a commercial enterprise suite and is not distributed for free
              public download. Compatible with {CONFIGOPS_META.osRequirements}. Reach out directly for licensing,
              enterprise evaluation, or a live walkthrough.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 font-mono text-xs">
              <div className="flex items-center gap-2 truncate text-cyan-300">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{CONFIGOPS_META.contactEmail}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONFIGOPS_META.contactEmail, 'email')}
                className="inline-flex items-center gap-1 rounded bg-slate-800 px-3 py-1 text-slate-200 hover:bg-slate-700"
              >
                {copiedKey === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedKey === 'email' ? 'Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <a
              href={mailtoHref}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-400 lg:w-auto"
            >
              <Mail className="h-4 w-4" />
              Inquire About ConfigOps
            </a>
            <button
              type="button"
              onClick={() => setActiveTab('screenshots')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 lg:w-auto"
            >
              <Eye className="h-4 w-4 text-cyan-400" />
              Browse All {CONFIGOPS_SCREENSHOTS.length} Redacted Screenshots
            </button>
            <div className="font-mono text-[11px] text-slate-400">
              Runtime: {CONFIGOPS_META.runtime} • {CONFIGOPS_META.persistence}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeShot && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <span className="font-mono text-[11px] text-cyan-400">
                  {activeShot.category} • {lightboxIndex + 1} / {filteredScreenshots.length}
                </span>
                <h4 className="font-display text-base font-bold text-white">{activeShot.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot preview"
                className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex max-h-[70vh] items-center justify-center bg-slate-950 p-3">
              <img
                src={activeShot.src}
                alt={activeShot.title}
                className="max-h-[66vh] w-auto rounded-lg object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredScreenshots.length) % filteredScreenshots.length
                  )
                }
                aria-label="Previous screenshot"
                className="absolute left-3 rounded-full border border-slate-700 bg-slate-900/85 p-2 text-white hover:border-cyan-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredScreenshots.length)}
                aria-label="Next screenshot"
                className="absolute right-3 rounded-full border border-slate-700 bg-slate-900/85 p-2 text-white hover:border-cyan-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-300">
              {activeShot.caption}
            </div>
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
