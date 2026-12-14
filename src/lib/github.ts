export type RepoStats = {
  stars: number;
  forks: number;
  language: string | null;
  updated: string;
  url: string;
};

const CACHE_KEY = "gh-repo-cache-v1";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour — stay well under the 60 req/hr unauthenticated limit

/**
 * Fetches public repo metadata for a user in ONE request (GET /users/:user/repos).
 * Results are cached in localStorage. Any failure (rate limit, offline, placeholder
 * username) resolves to an empty map so the UI falls back to static project data.
 */
export async function fetchRepoStats(username: string): Promise<Record<string, RepoStats>> {
  if (!username || username.startsWith("YOUR-")) return {};

  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw) as { at: number; user: string; data: Record<string, RepoStats> };
      if (cached.user === username && Date.now() - cached.at < CACHE_TTL_MS) return cached.data;
    }
  } catch {
    /* storage unavailable — ignore */
  }

  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return {};
    const repos = (await res.json()) as Array<{
      name: string;
      stargazers_count: number;
      forks_count: number;
      language: string | null;
      pushed_at: string;
      html_url: string;
    }>;
    const data: Record<string, RepoStats> = {};
    for (const r of repos) {
      data[r.name] = {
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        updated: r.pushed_at,
        url: r.html_url,
      };
    }
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), user: username, data }));
    } catch {
      /* ignore */
    }
    return data;
  } catch {
    return {};
  }
}

export function tenure(startIso: string, now = new Date()): string {
  const start = new Date(startIso);
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months -= 1;
  months = Math.max(0, months);
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m || !y) parts.push(`${m} mo${m !== 1 ? "s" : ""}`);
  return parts.join(" ");
}
