import { ArrowRight, Cpu, Globe, Linkedin, ShieldCheck, Terminal, Wrench } from 'lucide-react';
import { PROFILE } from '../config/profile';

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-200/80 dark:border-cyan-500/15">
      <div className="cyber-grid absolute inset-0 pointer-events-none" />
      <div className="hud-scanlines absolute inset-0 pointer-events-none" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/10" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>SYSTEM_STATUS: READY</span>
              <span className="text-slate-400">•</span>
              <span className="inline-flex items-center gap-1">
                <Globe className="h-3.5 w-3.5" />
                {PROFILE.scope}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE.name}
              <span className="mt-2 block bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl lg:text-4xl">
                {PROFILE.role} &amp; SCCM Tooling Architect
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:from-cyan-500 hover:to-sky-500"
              >
                <Wrench className="h-4 w-4" />
                Explore ConfigOps v2.0
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#scripts"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              >
                <Terminal className="h-4 w-4 text-emerald-500" />
                PowerShell Vault
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-5 py-3 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Futuristic SysAdmin Command Telemetry Console */}
          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '120ms' }}>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-2xl shadow-cyan-950/20 dark:border-cyan-500/25 dark:bg-[#070d1f]">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    sysadmin@workspace-ops:~# telemetry
                  </span>
                </div>
                <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                  PS 5.1 / .NET 4.8
                </span>
              </div>

              <div className="space-y-3 p-5 font-mono text-xs leading-relaxed">
                <div>
                  <span className="text-emerald-400">PS C:\Ops&gt;</span>{' '}
                  <span className="text-cyan-300">Get-EngineerProfile -Identity ndjebar</span>
                </div>
                <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-3.5 text-[11.5px] space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">CurrentRole</span>
                    <span className="text-right text-slate-100">Senior Workspace Engineer</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Specialization</span>
                    <span className="text-right text-cyan-300">Endpoint, Cloud &amp; Security Ops</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">CorePlatforms</span>
                    <span className="text-right text-slate-100">SCCM • Intune • AD • Citrix</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">FlagshipBuild</span>
                    <span className="text-right text-emerald-400">ConfigOps Right Click Tools v2.0</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Certifications</span>
                    <span className="text-right text-amber-300">AZ-305 • AZ-400 • MS-102 • MD-102</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Zero-Trust &amp; Kerberos IWA Verified
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                    12+ Yrs Uptime
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero KPI Telemetry Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200/90 bg-white/80 p-4 backdrop-blur transition hover:border-cyan-500/40 dark:border-slate-800/90 dark:bg-slate-900/60"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </div>
              <div className="mt-0.5 text-xs text-cyan-600 dark:text-cyan-400">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
