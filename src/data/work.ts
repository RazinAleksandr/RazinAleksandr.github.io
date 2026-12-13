/**
 * Projects, newest first: what I built inside companies and on my own. The
 * papers are in publications.ts.
 *
 * Every entry says what kind of work it is and what my part in it was, so
 * company work never reads as solo work and solo work never reads as a
 * company's. Facts follow the CV PDF and the public pages linked.
 *
 * `repo` is "owner/name": the star count is fetched from GitHub at build time
 * (src/lib/stars.ts) and falls back to `stars` when the API is unreachable.
 */

export type Kind = "Research" | "Industry" | "Open source" | "Founder" | "Competition";

export type Work = {
  kind: Kind;
  when: string;
  /** where it was done and as what */
  where: string;
  title: string;
  /** one or two sentences: what it is */
  summary: string;
  /** what I did, with the verb that is true: led, built, engineered; empty when `where` says it */
  role?: string;
  /** short facts set in mono: venue, scale, speed */
  facts?: string[];
  links: { label: string; href: string }[];
  repo?: string;
  stars?: number;
  /** a command worth copying */
  install?: string;
  /** the figure: an image under public/, or a named built-in illustration */
  image?: string;
  figure?: "copilot";
  alt?: string;
  /** small print under the entry */
  note?: string;
};

export const featured: Work[] = [
  {
    kind: "Open source",
    when: "2026–now",
    where: "Solo project",
    title: "Real: Agent Spaces",
    summary:
      "A Mac app for running many Claude Code and Codex sessions at once. Sessions are grouped into Spaces, a map shows which agent is working and which one is waiting for you, and the iPhone app lets you reply from anywhere.",
    links: [
      { label: "real-agents.dev", href: "https://real-agents.dev/" },
      { label: "GitHub", href: "https://github.com/RazinAleksandr/real-app" },
    ],
    repo: "RazinAleksandr/real-app",
    stars: 5,
    install: "brew install --cask razinaleksandr/real/real",
    image: "work/real-map.webp",
    alt: "Real's map view: three Spaces as regions, projects as blocks, and chats as chips coloured by status",
  },
  {
    kind: "Industry",
    when: "2025–2026",
    where: "Senior ML Engineer at TradingView",
    title: "TradingView AI Copilot",
    summary:
      "An AI assistant in the TradingView chart panel, used by 2M+ people a month. It reads the chart you have open and can switch symbols, add indicators, draw levels, set alerts and write Pine Script.",
    role: "Engineered the agent harness and the full offline and online evaluation, for thousands of tools and hundreds of agents.",
    links: [{ label: "Launch post", href: "https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/" }],
    figure: "copilot",
    alt: "Illustration of a price chart with a support level drawn on it and a copilot panel listing the actions it took",
    note: "Illustration, not a product screenshot.",
  },
];

export const more: Work[] = [
  {
    kind: "Founder",
    when: "2025",
    where: "Lead ML engineer",
    title: "Computer vision startup",
    summary:
      "Post-trained text-to-image and image-to-image models for ad generation, with better identity preservation and about 15% higher client ad CTR. Shipped detection, segmentation and tracking to 3 of the top 5 national retailers, saving them €20K+ a month.",
    role: "Founded the company, hired five engineers and raised about €100K. Acquired by a large IT company in 2025.",
    links: [],
  },
  {
    kind: "Industry",
    when: "2023–2025",
    where: "Huawei Research Institute",
    title: "Night-HDR video on the Mate 70",
    summary:
      "Led quantized post-training of the night-HDR video restoration network on the Mate 70, which does enhancement, super-resolution and joint denoising and demosaicing on the phone.",
    role: "The new training strategy reduced ghosting and flicker and went to production in the weekly releases.",
    links: [],
  },
];
