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
  role: string;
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
    when: "2026 — now",
    where: "Solo project",
    title: "Real: Agent Spaces",
    summary:
      "A Mac app for people who run many Claude Code and Codex sessions at once. Work is sorted into Spaces, a live map shows which agent is working and which one needs you, and an iPhone app answers from anywhere, end-to-end encrypted.",
    role: "Designed and built all of it: a Node server, a React UI and a Swift shell.",
    facts: ["MIT", "macOS + iOS", "signed and notarized"],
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
    when: "2025 — 2026",
    where: "Senior ML Engineer at TradingView",
    title: "TradingView AI Copilot",
    summary:
      "An assistant in the side panel of the chart that sees what you see and acts on it: switches symbols, adds indicators, draws levels, sets alerts and writes Pine Script, with every number grounded in TradingView data.",
    role: "Engineered the agent harness and the full offline and online evaluation, across thousands of tools and hundreds of agents. Also built multimodal search over text, charts and video, and cut LLM costs by about 20% a month.",
    facts: ["2M+ monthly users", "thousands of tools", "hundreds of agents"],
    links: [{ label: "Launch post", href: "https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/" }],
    figure: "copilot",
    alt: "Illustration of a price chart with a support level drawn on it and a copilot panel listing the actions it took",
    note: "A TradingView product built by a team. The figure is an illustration, not a screenshot.",
  },
];

export const more: Work[] = [
  {
    kind: "Open source",
    when: "2026",
    where: "Solo project",
    title: "vastkit",
    summary: "An agent skill that lets a coding agent rent Vast.ai GPUs under a cost cap, run jobs on them and stop the billing when it's done.",
    role: "",
    links: [{ label: "GitHub", href: "https://github.com/RazinAleksandr/vastkit" }],
    repo: "RazinAleksandr/vastkit",
    stars: 3,
  },
  {
    kind: "Founder",
    when: "2025",
    where: "Founder, lead ML engineer",
    title: "Retail video analytics startup",
    summary:
      "Detection, segmentation and tracking for 3 of the top 5 national retailers, saving them €20K+ a month.",
    role: "Founded it, hired a team of five engineers, raised about €100K. Acquired in 2025.",
    links: [],
  },
  {
    kind: "Industry",
    when: "2023 — 2025",
    where: "Huawei Research Institute",
    title: "Night-HDR video on the Mate 70",
    summary:
      "Enhancement, super-resolution and joint denoising and demosaicing for night video, quantized to run on the phone.",
    role: "Led quantized post-training; the refined strategy cut ghosting and flicker and shipped to production weekly.",
    links: [],
  },
  {
    kind: "Competition",
    when: "2023",
    where: "Kaggle",
    title: "OTTO recommender system",
    summary: "Session-based recommendation over a billion e-commerce events: the next clicks, carts and orders.",
    role: "Bronze medal, top 10% of 2,574 teams.",
    links: [{ label: "Kaggle", href: "https://www.kaggle.com/alexandrrazin/competitions" }],
  },
];
