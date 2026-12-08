import { useCallback, useEffect, useState } from 'react';

export interface GithubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface GithubProfileSummary {
  login: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface GithubActivityState {
  profile: GithubProfileSummary;
  repos: GithubRepoSummary[];
  languages: LanguageStat[];
  loading: boolean;
  error: string | null;
  isFallback: boolean;
  lastUpdated: string | null;
  refresh: () => void;
}

const FALLBACK_PROFILE: GithubProfileSummary = {
  login: 'SameeraD-Upadhya',
  name: 'SD UPADHYA',
  bio: 'Building real-world applications, exploring intelligent systems, and turning ideas into meaningful technology.',
  public_repos: 9,
  followers: 10,
  following: 14,
  html_url: 'https://github.com/SameeraD-Upadhya',
};

const FALLBACK_REPOS: GithubRepoSummary[] = [
  {
    name: 'VajrAstra-Kernel',
    description:
      'Stateless, zero-SSRF AI scam analyzer built for Indian digital payments and messaging threats.',
    language: 'TypeScript',
    html_url: 'https://github.com/SameeraD-Upadhya/VajrAstra-Kernel',
    homepage: 'https://vajrastra-kernel.vercel.app',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-11-20T00:00:00Z',
  },
  {
    name: 'Eco-Watch',
    description:
      'Full-stack, database-driven citizen environmental reporting and community monitoring platform.',
    language: 'JavaScript',
    html_url: 'https://github.com/SameeraD-Upadhya/Eco-Watch',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-15T00:00:00Z',
  },
  {
    name: 'Inv-Sync',
    description:
      'Fault-tolerant inventory-to-search synchronization engine with transactional outbox and concurrency-safe updates.',
    language: 'TypeScript',
    html_url: 'https://github.com/SameeraD-Upadhya/Inv-Sync',
    homepage: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-28T00:00:00Z',
  },
  {
    name: 'Precision-Agriculture---Smart-Drip-Irrigation-Simulation',
    description:
      'Interactive hydraulic network design and smart drip irrigation simulation platform.',
    language: 'JavaScript',
    html_url:
      'https://github.com/SameeraD-Upadhya/Precision-Agriculture---Smart-Drip-Irrigation-Simulation',
    homepage: null,
    stargazers_count: 1,
    forks_count: 0,
    updated_at: '2026-08-12T00:00:00Z',
  },
];

const CACHE_KEY = 'gh_activity_cache_v1';
const CACHE_TTL_MS = 1000 * 60 * 10; // 10 minutes

function computeLanguages(repos: GithubRepoSummary[]): LanguageStat[] {
  const counts: Record<string, number> = {};
  let total = 0;
  repos.forEach((r) => {
    if (r.language) {
      counts[r.language] = (counts[r.language] || 0) + 1;
      total += 1;
    }
  });
  if (total === 0) return [];
  return Object.entries(counts)
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);
}

export function useGithubActivity(): GithubActivityState {
  const [profile, setProfile] = useState<GithubProfileSummary>(FALLBACK_PROFILE);
  const [repos, setRepos] = useState<GithubRepoSummary[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchData = useCallback(async (bypassCache = false) => {
    setLoading(true);
    setError(null);

    if (!bypassCache) {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            setProfile(cached.profile);
            setRepos(cached.repos);
            setIsFallback(false);
            setLastUpdated(new Date(cached.timestamp).toLocaleTimeString());
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/SameeraD-Upadhya'),
        fetch('https://api.github.com/users/SameeraD-Upadhya/repos?per_page=100&sort=updated'),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(
          userRes.status === 403 || reposRes.status === 403
            ? 'GitHub API rate limit reached. Showing verified snapshot.'
            : 'Unable to reach GitHub API. Showing verified snapshot.'
        );
      }

      const userData = (await userRes.json()) as GithubProfileSummary;
      const reposData = (await reposRes.json()) as GithubRepoSummary[];

      setProfile(userData);
      setRepos(reposData);
      setIsFallback(false);
      const now = Date.now();
      setLastUpdated(new Date(now).toLocaleTimeString());

      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ timestamp: now, profile: userData, repos: reposData })
        );
      } catch {
        // Ignore storage errors
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'GitHub fetch failed');
      setProfile(FALLBACK_PROFILE);
      setRepos(FALLBACK_REPOS);
      setIsFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  return {
    profile,
    repos,
    languages: computeLanguages(repos),
    loading,
    error,
    isFallback,
    lastUpdated,
    refresh: () => fetchData(true),
  };
}
