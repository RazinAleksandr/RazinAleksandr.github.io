/**
 * Projects, newest first: software and products that have somewhere to go —
 * a site, a repo, a launch post. Papers are in publications.ts; work with
 * nothing public to link is in experience.ts.
 *
 * Work done in a team says what my part was, so company work never reads as
 * solo work. Facts follow the CV PDF and the public pages linked.
 *
 * `repo` is "owner/name": the star count is fetched from GitHub at build time
 * (src/lib/stars.ts) and falls back to `stars` when the API is unreachable.
 */

export type Project = {
  title: string;
  /** what kind of work, when, and where or with whom */
  meta: string;
  /** one or two sentences: what it is */
  summary: string;
  /** what I did, for work done in a team; empty for my own projects */
  role?: string;
  /** thumbnail, relative to public/ */
  image?: string;
  links: { label: string; href: string }[];
  repo?: string;
  stars?: number;
};

export const projects: Project[] = [
  {
    title: "Real: Agent Spaces",
    meta: "Open source, 2026–now, my own project",
    summary:
      "A Mac app for running many Claude Code and Codex sessions at once. Sessions are grouped into Spaces, a map shows which agent is working and which one is waiting for you, and the iPhone app lets you reply from anywhere.",
    links: [
      { label: "real-agents.dev", href: "https://real-agents.dev/" },
      { label: "GitHub", href: "https://github.com/RazinAleksandr/real-app" },
    ],
    image: "thumbs/real.jpg",
    repo: "RazinAleksandr/real-app",
    stars: 5,
  },
  {
    title: "TradingView AI Copilot",
    meta: "Industry, 2025–2026, Senior ML Engineer at TradingView",
    summary:
      "An AI assistant in the TradingView chart panel, used by 2M+ people a month. It reads the chart you have open and can switch symbols, add indicators, draw levels, set alerts and write Pine Script.",
    image: "thumbs/copilot.jpg",
    role: "Engineered the agent harness and the full offline and online evaluation, for thousands of tools and hundreds of agents.",
    links: [{ label: "Launch post", href: "https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/" }],
  },
];
