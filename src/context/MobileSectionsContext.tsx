import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';

export const COLLAPSIBLE_SECTION_IDS = [
  'about',
  'achievements',
  'tools',
  'scripts',
  'certifications',
  'skills',
  'projects',
  'github',
  'resume',
  'contact',
] as const;

export type CollapsibleSectionId = (typeof COLLAPSIBLE_SECTION_IDS)[number];

interface MobileSectionsContextValue {
  openSections: Record<CollapsibleSectionId, boolean>;
  isSectionOpen: (id: CollapsibleSectionId) => boolean;
  toggleSection: (id: CollapsibleSectionId) => void;
  openSection: (id: CollapsibleSectionId) => void;
  expandAll: () => void;
  collapseAll: () => void;
  openCount: number;
}

const MobileSectionsContext = createContext<MobileSectionsContextValue | null>(null);

const buildMap = (value: boolean): Record<CollapsibleSectionId, boolean> => ({
  about: value,
  achievements: value,
  tools: value,
  scripts: value,
  certifications: value,
  skills: value,
  projects: value,
  github: value,
  resume: value,
  contact: value,
});

function resolveSectionFromHash(hash: string): CollapsibleSectionId | null {
  const clean = hash.replace(/^#/, '').toLowerCase();
  if (clean === 'linkedin') return 'contact';
  if ((COLLAPSIBLE_SECTION_IDS as readonly string[]).includes(clean)) {
    return clean as CollapsibleSectionId;
  }
  return null;
}

export function MobileSectionsProvider({ children }: { children: ReactNode }) {
  const [openSections, setOpenSections] = useState<Record<CollapsibleSectionId, boolean>>(() => {
    const initial = buildMap(false);
    if (typeof window !== 'undefined' && window.location.hash) {
      const target = resolveSectionFromHash(window.location.hash);
      if (target) initial[target] = true;
    }
    return initial;
  });

  useEffect(() => {
    const openFromHash = (hash: string) => {
      const target = resolveSectionFromHash(hash);
      if (target) {
        setOpenSections((prev) => (prev[target] ? prev : { ...prev, [target]: true }));
      }
    };

    const onHashChange = () => openFromHash(window.location.hash);
    const onLinkClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href) openFromHash(href);
    };

    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onLinkClick);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onLinkClick);
    };
  }, []);

  const isSectionOpen = (id: CollapsibleSectionId) => openSections[id];

  const toggleSection = (id: CollapsibleSectionId) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  const openSection = (id: CollapsibleSectionId) =>
    setOpenSections((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

  const expandAll = () => setOpenSections(buildMap(true));
  const collapseAll = () => setOpenSections(buildMap(false));
  const openCount = Object.values(openSections).filter(Boolean).length;

  return (
    <MobileSectionsContext.Provider
      value={{ openSections, isSectionOpen, toggleSection, openSection, expandAll, collapseAll, openCount }}
    >
      {children}
    </MobileSectionsContext.Provider>
  );
}

export function useMobileSections() {
  const ctx = useContext(MobileSectionsContext);
  if (!ctx) throw new Error('useMobileSections must be used within MobileSectionsProvider');
  return ctx;
}

export function MobileSectionsToolbar() {
  const { openCount, expandAll, collapseAll } = useMobileSections();
  const total = COLLAPSIBLE_SECTION_IDS.length;
  const allOpen = openCount === total;

  return (
    <div className="border-b border-slate-200/80 bg-slate-100/80 px-4 py-3 md:hidden dark:border-slate-800/80 dark:bg-[#060b18]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
          MOBILE_SECTIONS: <span className="font-bold text-cyan-600 dark:text-cyan-400">{openCount}/{total}</span> OPEN
        </div>
        <button
          type="button"
          onClick={allOpen ? collapseAll : expandAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300"
        >
          {allOpen ? <ChevronsDownUp className="h-3.5 w-3.5" /> : <ChevronsUpDown className="h-3.5 w-3.5" />}
          {allOpen ? 'Collapse All' : 'Expand All'}
        </button>
      </div>
    </div>
  );
}

interface MobileSectionToggleProps {
  sectionId: CollapsibleSectionId;
  code: string;
  title: string;
  badge?: string;
}

export function MobileSectionToggle({ sectionId, code, title, badge }: MobileSectionToggleProps) {
  const { isSectionOpen, toggleSection } = useMobileSections();
  const open = isSectionOpen(sectionId);

  return (
    <button
      type="button"
      onClick={() => toggleSection(sectionId)}
      aria-expanded={open}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left shadow-sm transition hover:border-cyan-500/40 md:hidden dark:border-cyan-500/20 dark:bg-slate-900/75"
    >
      <div className="min-w-0">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          {code}
        </div>
        <div className="truncate font-display text-base font-bold text-slate-900 dark:text-white">
          {title}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {badge && (
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
            {badge}
          </span>
        )}
        <span className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
          {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </span>
      </div>
    </button>
  );
}
