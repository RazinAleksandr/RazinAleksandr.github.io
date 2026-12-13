/**
 * Where I've worked, newest first — the strip reads left to right back in
 * time and starts over after the oldest. `img` is a file in public/logos/;
 * `icon` is a brand mark from Icon.astro and `emblem` a square file in the
 * same folder, both set next to the name; with none of the three the name is
 * set in the display serif.
 *
 * Dates are stored `YYYY.MM` and printed `MM.YYYY`; `to` may be "now".
 */
export type Org = {
  name: string;
  from: string;
  to: string;
  /** the title I held there, printed under the dates */
  role?: string;
  href?: string;
  /** a wordmark, which carries the name and so replaces it */
  img?: string;
  /**
   * The file already carries the brand's own colours for a dark ground, so it
   * is neither flattened to cream nor held back with the other marks — at .58
   * a white wordmark reads grey and a red one reads brick.
   */
  brand?: boolean;
  /** a square mark — a crest or seal — which stands beside the name */
  emblem?: string;
  /** natural aspect ratio of `img`, for sizing by height */
  ratio?: number;
  icon?: string;
};

export const orgs: Org[] = [
  { name: "INSAIT", role: "Research Scientist", from: "2026.09", to: "now", href: "https://insait.ai/", img: "logos/insait.png", ratio: 370 / 132, brand: true },
  { name: "TradingView", role: "Senior ML Engineer", from: "2025.09", to: "2026.10", href: "https://www.tradingview.com/", icon: "tradingview" },
  { name: "Own startup", role: "Founder", from: "2025.04", to: "2025.09" },
  { name: "Huawei", role: "Research Scientist", from: "2023.05", to: "2025.04", href: "https://www.huawei.com/", icon: "huawei" },
  { name: "ITMO University", role: "Deep Learning Engineer", from: "2022.06", to: "2023.05", href: "https://www.topuniversities.com/universities/itmo-university", img: "logos/itmo.svg", ratio: 317 / 39 },
  { name: "Mining University", role: "Research Intern", from: "2021.01", to: "2021.12", href: "https://www.topuniversities.com/universities/saint-petersburg-mining-university", emblem: "logos/mining.png" },
  { name: "Saint Petersburg State University", role: "Mathematics Teacher", from: "2020.01", to: "2021.05", href: "https://www.topuniversities.com/universities/saint-petersburg-state-university", emblem: "logos/spbu.svg", ratio: 300 / 350 },
];
