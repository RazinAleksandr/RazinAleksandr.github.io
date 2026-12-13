/**
 * Live GitHub star counts, resolved once at build time.
 *
 * One unauthenticated request covers every repo under the account, plus one
 * per repository that lives under someone else's. If a request fails —
 * offline, rate-limited, renamed repo — we fall back to the snapshot in the
 * data file rather than failing the build or printing a zero, and say so in
 * the build log so a silently stale number is visible to whoever built it.
 */

type StarMap = Record<string, number>; // "owner/name" → stars

const USER = "RazinAleksandr";
let cache: Promise<StarMap> | null = null;

const get = (url: string) =>
  fetch(url, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "razin-site-build" },
    signal: AbortSignal.timeout(8000),
  }).then((res) => {
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return res.json();
  });

async function load(others: string[]): Promise<StarMap> {
  const out: StarMap = {};
  try {
    const repos = (await get(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`)) as {
      full_name: string; stargazers_count: number;
    }[];
    for (const r of repos) out[r.full_name.toLowerCase()] = r.stargazers_count;
    console.log(`[stars] fetched ${repos.length} repos from GitHub`);
  } catch (err) {
    console.warn(`[stars] falling back to the snapshot for ${USER}'s repos — ${(err as Error).message}`);
  }
  await Promise.all(
    others.map(async (full) => {
      try {
        const r = (await get(`https://api.github.com/repos/${full}`)) as { stargazers_count: number };
        out[full.toLowerCase()] = r.stargazers_count;
      } catch (err) {
        console.warn(`[stars] falling back to the snapshot for ${full} — ${(err as Error).message}`);
      }
    })
  );
  return out;
}

/** stars for each "owner/name", from GitHub when it answers */
export async function liveStars(repos: string[]): Promise<(full: string, fallback?: number) => number> {
  const others = repos.filter((r) => !r.toLowerCase().startsWith(`${USER.toLowerCase()}/`));
  cache ??= load(others);
  const map = await cache;
  return (full, fallback = 0) => map[full.toLowerCase()] ?? fallback;
}
