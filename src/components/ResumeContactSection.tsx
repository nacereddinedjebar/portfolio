import { Award, Briefcase, ExternalLink, Github, Globe, Linkedin, Mail, ShieldCheck, Terminal } from 'lucide-react';
import { PROFILE, EXPERIENCE } from '../config/profile';
import { CERTIFICATIONS } from '../data/certifications';
import { CONFIGOPS_META } from '../data/configops';
import { POWERSHELL_SCRIPTS } from '../data/scripts';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

export function ResumeContactSection() {
  const { isSectionOpen } = useMobileSections();
  const resumeOpen = isSectionOpen('resume');
  const contactOpen = isSectionOpen('contact');

  return (
    <>
      {/* Executive Resume Summary Section (No private PDF / PII exposed) */}
      <section
        id="resume"
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${resumeOpen ? 'py-6 md:py-20' : 'py-2.5 md:py-20'}`}
      >
        <MobileSectionToggle sectionId="resume" code="08 // Executive Summary" title="Resume Overview" badge="12+ Yrs" />

        <div className={`${resumeOpen ? 'mt-5 block' : 'hidden md:block'} rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/70`}>
          <div className="hidden flex-col gap-6 md:flex lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                08 // Executive Credentials Summary
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
                Resume Overview
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                A public, privacy-safe summary of engineering experience, Microsoft Expert certifications, and
                enterprise automation tooling—crafted for global visitors without exposing personal contact details.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:bg-[#004182]"
              >
                <Linkedin className="h-4 w-4" />
                View Full Profile on LinkedIn
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                <Briefcase className="h-4 w-4" />
                Career Span
              </div>
              <div className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                12+ Years
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {EXPERIENCE.length} progressive roles across Banking, Gov &amp; Cloud MSP.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <Award className="h-4 w-4" />
                Certifications
              </div>
              <div className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                {CERTIFICATIONS.length} Verified
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                AZ-305, AZ-400, MS-102, MD-102, AZ-500, Fortinet NSE 1–3 &amp; ITIL v4.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                <Terminal className="h-4 w-4" />
                Tooling &amp; Code
              </div>
              <div className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                ConfigOps v2.0
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                C# .NET 4.8 SCCM extension + {POWERSHELL_SCRIPTS.length} sanitized PowerShell automation scripts.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                <ShieldCheck className="h-4 w-4" />
                Academic Degree
              </div>
              <div className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                MSc &amp; BSc
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Industrial Engineering &amp; Maintenance (University of Sciences &amp; Technologies).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & LinkedIn Section */}
      <section
        id="contact"
        className={`border-t border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-[#060b18] ${
          contactOpen ? 'py-6 md:py-20' : 'py-2.5 md:py-20'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MobileSectionToggle
            sectionId="contact"
            code="09 // Global Channels"
            title="Connect & LinkedIn"
            badge="LinkedIn & Email"
          />

          <div className={contactOpen ? 'mt-5 block' : 'hidden md:block'}>
          <div className="mb-10 hidden md:block">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              09 // Global Professional Channels
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Connect &amp; LinkedIn
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Open to global technical collaboration, SCCM/MECM architecture discussions, Intune UEM engineering, and
              PowerShell automation projects via LinkedIn and GitHub.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Dedicated LinkedIn Card */}
            <div
              id="linkedin"
              className="flex flex-col justify-between rounded-2xl border border-sky-500/35 bg-gradient-to-br from-sky-600/10 via-white to-cyan-500/10 p-6 shadow-sm sm:p-8 dark:from-sky-950/50 dark:via-slate-900 dark:to-cyan-950/40"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#0A66C2] p-3 text-white shadow-md">
                    <Linkedin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      Primary Contact Channel
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      LinkedIn Profile
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Connect directly with <strong>{PROFILE.name}</strong> on LinkedIn for professional inquiries,
                  enterprise systems engineering discussions, or feedback on ConfigOps Right Click Tools.
                </p>

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-cyan-300">
                  {PROFILE.linkedinUrl}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#004182] sm:w-auto"
                >
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Global Portfolio & GitHub Channel */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-cyan-500/20 dark:bg-slate-900/70">
              <div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-cyan-600 dark:text-cyan-400">
                    <Globe className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      Open Engineering Showcase
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      GitHub &amp; Tooling Releases
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Browse sanitized PowerShell automation scripts, explore ConfigOps Right Click Tools v2.0, or email{' '}
                  <a
                    href={`mailto:${CONFIGOPS_META.contactEmail}?subject=${encodeURIComponent(CONFIGOPS_META.licensingSubject)}`}
                    className="font-mono text-xs font-semibold text-cyan-600 underline decoration-cyan-500/40 underline-offset-2 hover:text-cyan-500 dark:text-cyan-400"
                  >
                    {CONFIGOPS_META.contactEmail}
                  </a>{' '}
                  if you are interested in licensing ConfigOps.
                </p>

                <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
                    Privacy-First Public Portfolio
                  </span>
                  <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-700 dark:text-cyan-300">
                    Global Enterprise Focus
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${CONFIGOPS_META.contactEmail}?subject=${encodeURIComponent(CONFIGOPS_META.licensingSubject)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500"
                >
                  <Mail className="h-4 w-4" />
                  ConfigOps Tool Inquiry
                </a>
                <a
                  href="#github"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repositories
                </a>
                <a
                  href="#scripts"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 dark:border-slate-700 dark:text-slate-200"
                >
                  <Terminal className="h-4 w-4 text-emerald-500" />
                  PowerShell Vault
                </a>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
