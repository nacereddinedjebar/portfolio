import { useState } from 'react';
import { Award, BookMarked, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, TRAINING_COURSES, type CertCategory } from '../data/certifications';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

const CERT_FILTERS: ('All' | CertCategory)[] = [
  'All',
  'Microsoft Expert',
  'Microsoft Associate',
  'Security & Network',
  'Fundamentals & ITSM',
];

const LEVEL_STYLES: Record<string, string> = {
  Expert: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  Associate: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  Core: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Foundational: 'border-slate-400/40 bg-slate-500/10 text-slate-700 dark:text-slate-300',
};

export function CertificationsSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('certifications');
  const [filter, setFilter] = useState<'All' | CertCategory>('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [showTraining, setShowTraining] = useState(false);

  const visibleCerts =
    filter === 'All' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.category === filter);
  const displayedCerts =
    filter === 'All' && !showAllCerts ? visibleCerts.slice(0, 8) : visibleCerts;

  return (
    <section
      id="certifications"
      className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${open ? 'py-6 md:py-20' : 'py-2.5 md:py-20'}`}
    >
      <MobileSectionToggle
        sectionId="certifications"
        code="05 // Verified Credentials"
        title="Certification Gallery"
        badge={`${CERTIFICATIONS.length} Certs`}
      />

      <div className={open ? 'mt-5 block' : 'hidden md:block'}>
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="hidden md:block">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            05 // Verified Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            Certification Gallery
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            14 industry certifications spanning Microsoft Cloud &amp; Endpoint Expert tracks, Fortinet Network
            Security, CompTIA A+, and ITIL v4.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CERT_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                filter === cat
                  ? 'bg-cyan-600 font-semibold text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayedCerts.map((cert) => (
          <article
            key={cert.id}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/65"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900 dark:text-white">
                  <Award className="h-4 w-4 text-cyan-500" />
                  {cert.code}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                    LEVEL_STYLES[cert.level]
                  }`}
                >
                  {cert.level}
                </span>
              </div>

              <h3 className="mt-3 font-display text-sm font-bold leading-snug text-slate-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                {cert.name}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {cert.focus}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>{cert.issuer}</span>
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            </div>
          </article>
        ))}
      </div>

      {filter === 'All' && visibleCerts.length > 8 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllCerts((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-300"
          >
            {showAllCerts
              ? 'Show Compact View (8)'
              : `Show All ${visibleCerts.length} Certifications (+${visibleCerts.length - 8} more)`}
          </button>
        </div>
      )}

      {/* Expandable IT Training Courses */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60">
        <button
          type="button"
          onClick={() => setShowTraining((prev) => !prev)}
          className="flex w-full items-center justify-between px-6 py-4 text-left"
        >
          <div className="flex items-center gap-2.5">
            <BookMarked className="h-5 w-5 text-emerald-500" />
            <div>
              <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Specialized IT Training Courses ({TRAINING_COURSES.length} Completed)
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Windows Server, Active Directory, Exchange, Defender, CEH, Linux &amp; CCNA
              </div>
            </div>
          </div>
          {showTraining ? (
            <ChevronUp className="h-5 w-5 text-slate-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-400" />
          )}
        </button>

        {showTraining && (
          <div className="grid gap-2.5 border-t border-slate-200 p-6 sm:grid-cols-2 lg:grid-cols-3 dark:border-slate-800">
            {TRAINING_COURSES.map((course) => (
              <div
                key={course}
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{course}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    </section>
  );
}
