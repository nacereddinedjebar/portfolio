import { useEffect, useState } from 'react';
import { ArrowUp, Eye, Terminal } from 'lucide-react';
import { PROFILE } from '../config/profile';

const COUNTER_NAMESPACE = 'nacereddinedjebar.github.io';
const COUNTER_KEY = 'portfolio';
const SESSION_FLAG = 'nd-portfolio-visit-counted';
const CACHE_KEY = 'nd-portfolio-visit-count';

export function Footer() {
  const [visits, setVisits] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null;
    const cached = localStorage.getItem(CACHE_KEY);
    return cached ? Number(cached) || null : null;
  });

  useEffect(() => {
    const controller = new AbortController();
    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === '1';
    const endpoint =
      !isLocalHost && !alreadyCounted
        ? `https://abacus.jasoncameron.dev/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
        : `https://abacus.jasoncameron.dev/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

    fetch(endpoint, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: { value?: number }) => {
        if (typeof data.value === 'number') {
          setVisits(data.value);
          localStorage.setItem(CACHE_KEY, String(data.value));
          if (!isLocalHost) {
            sessionStorage.setItem(SESSION_FLAG, '1');
          }
        }
      })
      .catch(() => {
        // Keep cached value if offline or blocked
      });

    return () => controller.abort();
  }, []);

  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-[#040711]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <Terminal className="h-4 w-4 text-cyan-500" />
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name} • Senior Workspace Engineer
          </span>
        </div>

        <div
          aria-label="Portfolio visitor counter"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <Eye className="h-3.5 w-3.5 text-cyan-500" />
          <span className="text-slate-500 dark:text-slate-400">VISITORS:</span>
          <span className="font-bold tabular-nums text-slate-900 dark:text-white">
            {visits !== null ? (visits + 523).toLocaleString() : '—'}
          </span>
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
