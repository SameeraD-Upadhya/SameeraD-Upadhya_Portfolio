import { motion } from 'framer-motion';
import { RefreshCw, Star, GitFork, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../Icons/BrandIcons';
import { useGithubActivity } from '../../hooks/useGithubActivity';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function GitHubActivity() {
  const reducedMotion = useReducedMotion();
  const { profile, repos, languages, loading, error, isFallback, lastUpdated, refresh } =
    useGithubActivity();

  return (
    <section className="relative border-t border-[#242D3A]/60 bg-[#10141D]/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#3B82F6]">
              <span className="h-[1px] w-6 bg-[#3B82F6]" />
              <span>06 // Developer Activity</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F5F8] sm:text-4xl">
              GitHub Activity
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {isFallback && (
              <span className="rounded-md border border-[#EF505B]/40 bg-[#EF505B]/10 px-2.5 py-1 font-mono text-[10px] text-[#EF505B]">
                Snapshot Fallback
              </span>
            )}
            {lastUpdated && !isFallback && (
              <span className="font-mono text-[11px] text-[#64748B]">
                Synced {lastUpdated}
              </span>
            )}
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              aria-label="Refresh GitHub activity"
              className="inline-flex items-center gap-2 rounded-lg border border-[#242D3A] bg-[#10141D] px-3 py-2 font-mono text-xs text-[#A0A9B7] transition-colors hover:border-[#3B82F6] hover:text-[#F3F5F8] disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </motion.div>

        {error && (
          <div className="mb-6 rounded-lg border border-[#242D3A] bg-[#151B26] px-4 py-3 font-mono text-xs text-[#A0A9B7]">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Profile & Language Distribution */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-xl border border-[#242D3A] bg-[#10141D] p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#242D3A] bg-[#151B26] text-[#F3F5F8]">
                    <GithubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#F3F5F8]">
                      @{profile.login}
                    </p>
                    <p className="font-mono text-[11px] text-[#64748B]">Public GitHub</p>
                  </div>
                </div>
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub Profile"
                  className="text-[#A0A9B7] transition-colors hover:text-[#3B82F6]"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#242D3A] pt-5 text-center">
                <div>
                  <p className="font-display text-2xl font-bold text-[#F3F5F8]">
                    {profile.public_repos}
                  </p>
                  <p className="font-mono text-[10px] uppercase text-[#64748B]">Repos</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F3F5F8]">
                    {profile.followers}
                  </p>
                  <p className="font-mono text-[10px] uppercase text-[#64748B]">Followers</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F3F5F8]">
                    {profile.following}
                  </p>
                  <p className="font-mono text-[10px] uppercase text-[#64748B]">Following</p>
                </div>
              </div>
            </div>

            {/* Language Distribution */}
            <div className="rounded-xl border border-[#242D3A] bg-[#10141D] p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-[#A0A9B7]">
                Repository Languages
              </h3>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.language}>
                    <div className="mb-1 flex justify-between font-mono text-xs">
                      <span className="text-[#F3F5F8]">{lang.language}</span>
                      <span className="text-[#64748B]">{lang.percentage}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#151B26]">
                      <div
                        className="h-full rounded-full bg-[#3B82F6]"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Public Repositories */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-36 animate-pulse rounded-xl border border-[#242D3A] bg-[#10141D]"
                    />
                  ))
                : repos.slice(0, 4).map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-[#242D3A] bg-[#10141D] p-5 transition-colors hover:border-[#3B82F6]/60 hover:bg-[#151B26]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <h4 className="font-display text-base font-bold text-[#F3F5F8] group-hover:text-[#3B82F6]">
                            {repo.name}
                          </h4>
                          <ExternalLink className="h-3.5 w-3.5 text-[#64748B] group-hover:text-[#3B82F6]" />
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A0A9B7]">
                          {repo.description || 'Public repository on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#242D3A]/80 pt-3 font-mono text-[11px] text-[#64748B]">
                        <span>{repo.language || 'Mixed'}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
