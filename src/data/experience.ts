/**
 * Where I've worked, newest first, as a timeline: the years, the place's mark,
 * the title and the place, and at most one line on what I did there.
 *
 * The mark is one of: `icon` (a brand path from Icon.astro, drawn in `color`),
 * `img` (a file in public/), or neither, which draws a quiet star. `tile` is
 * the mark's background, for marks drawn for a dark ground.
 */
export type Job = {
  years: string;
  role: string;
  org: string;
  href?: string;
  line?: string;
  icon?: string;
  color?: string;
  img?: string;
  tile?: string;
};

const QS = (slug: string) => `https://www.topuniversities.com/universities/${slug}`;

export const experience: Job[] = [
  {
    years: "2026 – now",
    role: "Research Scientist",
    org: "INSAIT",
    href: "https://insait.ai/",
    line: "Visual agents and generative world models for embodied AI.",
    img: "logos/insait.png",
    tile: "#141414",
  },
  {
    years: "2025 – 2026",
    role: "Senior ML Engineer",
    org: "TradingView",
    href: "https://www.tradingview.com/",
    line: "Built TradingView's multi-agent [AI Copilot](https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/), used by 2M+ people a month.",
    icon: "tradingview",
    color: "#131722",
  },
  {
    years: "2025",
    role: "Founder",
    org: "Own startup",
    line: "Trained diffusion models for ad generation and built video analytics for retail. Acquired in 2025.",
    img: "logos/startup.svg",
    tile: "#111",
  },
  {
    years: "2023 – 2025",
    role: "Research Scientist",
    org: "Huawei",
    href: "https://www.huawei.com/",
    line: "Video restoration and diffusion models; led quantized post-training of the Mate 70 night-HDR video network.",
    icon: "huawei",
    color: "#c7000b",
  },
  {
    years: "2022 – 2023",
    role: "Research Engineer",
    org: "ITMO University",
    href: QS("itmo-university"),
    img: "logos/itmo-mark.svg",
    tile: "#1c1c22",
  },
  {
    years: "2021",
    role: "Research Intern",
    org: "Mining University",
    href: QS("saint-petersburg-mining-university"),
    img: "logos/mining.png",
  },
  {
    years: "2020 – 2021",
    role: "Mathematics Teaching Assistant",
    org: "Saint Petersburg State University",
    href: QS("saint-petersburg-state-university"),
    line: "Taught Olympiad-level mathematics and programming to students preparing for university entrance exams.",
    img: "logos/spbu.svg",
  },
];
