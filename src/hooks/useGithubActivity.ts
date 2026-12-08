import { useCallback, useEffect, useState } from 'react';
import snapshotData from '../data/github-snapshot.generated.json';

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
  bytes?: number;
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

function formatSyncDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function useGithubActivity(): GithubActivityState {
  const [profile, setProfile] = useState<GithubProfileSummary>(snapshotData.profile);
  const [repos, setRepos] = useState<GithubRepoSummary[]>(snapshotData.repos);
  const [languages] = useState<LanguageStat[]>(snapshotData.languages);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(
    formatSyncDate(snapshotData.generatedAt)
  );

  const revalidate = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const res = await fetch('/api/github', { signal });
      if (!res.ok) return;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return;

      const data = await res.json();
      if (data?.profile && Array.isArray(data?.repos)) {
        setProfile(data.profile);
        setRepos(data.repos);
        if (data.generatedAt) {
          setLastUpdated(formatSyncDate(data.generatedAt));
        }
      }
    } catch {
      // Silent fallback to build-time snapshot
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    revalidate(controller.signal);
    return () => controller.abort();
  }, [revalidate]);

  return {
    profile,
    repos,
    languages,
    loading,
    error: null,
    isFallback: false,
    lastUpdated,
    refresh: () => revalidate(),
  };
}
