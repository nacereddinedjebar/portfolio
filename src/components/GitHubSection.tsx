import { useEffect, useState } from 'react';
import { ExternalLink, GitBranch, Github, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { MobileSectionToggle, useMobileSections } from '../context/MobileSectionsContext';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export function GitHubSection() {
  const { isSectionOpen } = useMobileSections();
  const open = isSectionOpen('github');
  const [username, setUsername] = useState(PROFILE.githubUsername);
  const [inputHandle, setInputHandle] = useState(PROFILE.githubUsername);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username.trim()) {
      setRepos([]);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`https://api.github.com/users/${encodeURIComponent(username.trim())}/repos?sort=updated&per_page=6`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(res.status === 404 ? `GitHub user "${username}" not found` : `GitHub API error (${res.status})`);
        }
        return res.json() as Promise<GitHubRepo[]>;
      })
      .then((data) => {
        setRepos(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [username]);

  return (
    <section
      id="github"
      className={`border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-[#060b18] ${
        open ? 'py-6 md:py-16' : 'py-2.5 md:py-16'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MobileSectionToggle sectionId="github" code="Live Sync" title="GitHub Repositories" badge="API" />

        <div className={`${open ? 'mt-5 block' : 'hidden md:block'} rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-cyan-500/20 dark:bg-slate-900/70`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                <Github className="h-4 w-4" />
                <span>Live GitHub Integration</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Repositories &amp; GitHub Pages Sync
              </h2>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                Connects directly to the GitHub REST API to surface live public repositories, languages, stars, and
                forks. Set <code className="font-mono text-cyan-600 dark:text-cyan-400">githubUsername</code> in{' '}
                <code className="font-mono">src/config/profile.ts</code> or test any handle below.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setUsername(inputHandle.trim());
              }}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                type="text"
                value={inputHandle}
                onChange={(e) => setInputHandle(e.target.value)}
                placeholder="Enter GitHub username..."
                aria-label="GitHub username"
                className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 font-mono text-xs text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-cyan-600 dark:bg-cyan-600 dark:hover:bg-cyan-500"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                Sync Feed
              </button>
            </form>
          </div>

          {!username && (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-400">
              STATUS: Awaiting GitHub handle configuration. Enter your GitHub username above to preview live
              repositories or configure <span className="text-cyan-600 dark:text-cyan-400">PROFILE.githubUsername</span> before deploying to GitHub Pages.
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 font-mono text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {repos.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-sm font-bold text-slate-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                        {repo.name}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {repo.description || 'Enterprise systems engineering & automation repository.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{repo.language || 'PowerShell / C#'}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitBranch className="h-3 w-3 text-cyan-500" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
