import { ArrowUp, Terminal } from 'lucide-react';
import { PROFILE } from '../config/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-[#040711]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <Terminal className="h-4 w-4 text-cyan-500" />
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} • Senior Workspace Engineer
          </span>
        </div>

        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          Built with React, TypeScript, Tailwind CSS, Vite &amp; Lucide • GitHub Pages Ready
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-700 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Top
        </a>
      </div>
    </footer>
  );
}
