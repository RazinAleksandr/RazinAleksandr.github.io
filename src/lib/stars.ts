/**
 * Live GitHub star counts, resolved at build time.
 *
 * One unauthenticated request covers every repo under the account, plus one
 * per repository that lives under someone else's. If a request fails —
 * offline, rate-limited, renamed repo — we fall back to the snapshot in the
 * data file rather than failing the build or printing a zero, and say so in
 * the build log so a silently stale number is visible to whoever built it.
 */

const USER = "RazinAleksandr";

const get = (url: string) =>
  fetch(url, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "razin-site-build" },
    signal: AbortSignal.timeout(8000),
  }).then((res) => {
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return res.json();
  });

let mine: Promise<Record<string, number>> | null = null;
const others = new Map<string, Promise<number | undefined>>();

function loadMine() {
  return (mine ??= get(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`).then(
    (repos: { full_name: string; stargazers_count: number }[]) => {
      console.log(`[stars] fetched ${repos.length} repos from GitHub`);
      return Object.fromEntries(repos.map((r) => [r.full_name.toLowerCase(), r.stargazers_count]));
    },
    (err: Error) => {
      console.warn(`[stars] falling back to the snapshot for ${USER}'s repos — ${err.message}`);
      return {};
    }
  ));
}

function loadOther(full: string) {
  const key = full.toLowerCase();
  if (!others.has(key)) {
    others.set(key, get(`https://api.github.com/repos/${full}`).then(
      (r: { stargazers_count: number }) => r.stargazers_count,
      (err: Error) => {
        console.warn(`[stars] falling back to the snapshot for ${full} — ${err.message}`);
        return undefined;
      }
    ));
  }
  return others.get(key)!;
}

/** stars for each "owner/name", from GitHub when it answers */
export async function liveStars(repos: string[]): Promise<(full: string, fallback?: number) => number> {
  const map: Record<string, number> = { ...(await loadMine()) };
  for (const full of repos) {
    if (full.toLowerCase().startsWith(`${USER.toLowerCase()}/`)) continue;
    const n = await loadOther(full);
    if (n !== undefined) map[full.toLowerCase()] = n;
  }
  return (full, fallback = 0) => map[full.toLowerCase()] ?? fallback;
}
