export const config = {
  runtime: 'edge',
};

const USERNAME = 'SameeraD-Upadhya';

export default async function handler() {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'SameeraD-Upadhya-Portfolio-Edge',
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return new Response(JSON.stringify({ error: 'GitHub upstream unavailable' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const user = await userRes.json();
    const rawRepos = await reposRes.json();

    const repos = rawRepos
      .filter((r: { fork: boolean; archived: boolean; name: string }) => !r.fork && !r.archived && r.name !== USERNAME)
      .map((r: Record<string, unknown>) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        html_url: r.html_url,
        homepage: r.homepage || null,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        updated_at: r.updated_at,
      }));

    return new Response(
      JSON.stringify({
        generatedAt: new Date().toISOString(),
        profile: {
          login: user.login,
          name: user.name || USERNAME,
          bio: user.bio || '',
          public_repos: user.public_repos,
          followers: user.followers,
          following: user.following,
          html_url: user.html_url,
        },
        repos,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch {
    return new Response(JSON.stringify({ error: 'Internal error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
