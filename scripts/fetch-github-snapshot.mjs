import fs from 'node:fs';
import path from 'node:path';

const USERNAME = 'SameeraD-Upadhya';
const root = process.cwd();
const outPath = path.join(root, 'src', 'data', 'github-snapshot.generated.json');
const fallbackPath = path.join(root, 'src', 'data', 'github-snapshot.fallback.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'SameeraD-Upadhya-Portfolio-Build',
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function main() {
  try {
    const [user, rawRepos] = await Promise.all([
      fetchJson(`https://api.github.com/users/${USERNAME}`),
      fetchJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`),
    ]);

    const repos = rawRepos
      .filter((r) => !r.fork && !r.archived && r.name !== USERNAME)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        html_url: r.html_url,
        homepage: r.homepage || null,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        updated_at: r.updated_at,
      }));

    // Weight languages by bytes for top 8 non-fork repos
    const byteTotals = {};
    let totalBytes = 0;
    const topRepos = repos.slice(0, 8);
    await Promise.all(
      topRepos.map(async (repo) => {
        try {
          const langs = await fetchJson(
            `https://api.github.com/repos/${USERNAME}/${repo.name}/languages`
          );
          for (const [lang, bytes] of Object.entries(langs)) {
            byteTotals[lang] = (byteTotals[lang] || 0) + bytes;
            totalBytes += bytes;
          }
        } catch {
          // Ignore individual repo language fetch errors
        }
      })
    );

    const languages =
      totalBytes > 0
        ? Object.entries(byteTotals)
            .map(([language, bytes]) => ({
              language,
              bytes,
              percentage: Math.round((bytes / totalBytes) * 100),
            }))
            .sort((a, b) => b.bytes - a.bytes)
            .slice(0, 6)
        : [];

    const snapshot = {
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
      languages,
    };

    fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2));
    fs.writeFileSync(fallbackPath, JSON.stringify(snapshot, null, 2));
    console.log(`GitHub snapshot written (${repos.length} repos, ${languages.length} languages).`);
  } catch (err) {
    console.warn('GitHub snapshot fetch failed, reusing fallback:', err.message);
    if (fs.existsSync(fallbackPath)) {
      fs.copyFileSync(fallbackPath, outPath);
    } else {
      throw err;
    }
  }
}

main();
