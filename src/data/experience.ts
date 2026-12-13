/**
 * Experience and education, newest first, as the CV has them. One line each:
 * the page says where and as what; the CV says the rest.
 */
export type Stop = {
  when: string;
  /** one place, or several, each with its own link and the separator before it */
  org: string | { name: string; href?: string; sep?: string }[];
  href?: string;
  role: string;
  line?: string;
};

const QS = (slug: string) => `https://www.topuniversities.com/universities/${slug}`;

export const experience: Stop[] = [
  {
    when: "2026–now",
    org: "INSAIT",
    href: "https://insait.ai/",
    role: "Research Scientist",
    line: "Visual agents and generative world models for embodied AI, with Jinjin Gu and Marc Pollefeys.",
  },
  {
    when: "2025–2026",
    org: "Independent researcher",
    role: "First & corresponding author",
    line: "LUA, latent upscaling for diffusion models. ECCV 2026, #1 Hugging Face Daily Paper.",
  },
  {
    when: "2025–2026",
    org: "TradingView",
    href: "https://www.tradingview.com/",
    role: "Senior ML Engineer",
    line: "Agent harness and evaluation for AI Copilot (2M+ monthly users), multimodal search over text, charts and video, and about 20% lower LLM costs.",
  },
  {
    when: "2025",
    org: "Own startup",
    role: "Founder, Lead ML Engineer",
    line: "Text-to-image and image-to-image ad generation (about 15% higher CTR) and retail video analytics. Acquired in 2025.",
  },
  {
    when: "2023–2025",
    org: "Huawei Research Institute",
    href: "https://www.huawei.com/",
    role: "Research Scientist",
    line: "Video restoration and diffusion training. Led quantized post-training of the Mate 70 night-HDR video network. Intern from May 2023.",
  },
  {
    when: "2022–2023",
    org: "ITMO University",
    href: "https://www.topuniversities.com/universities/itmo-university",
    role: "Deep Learning Engineer",
    line: "Detection and segmentation pipelines. Distilled segmentation models to 20% fewer FLOPs with no loss in accuracy.",
  },
  {
    when: "2021",
    org: "Mining University",
    href: "https://www.topuniversities.com/universities/saint-petersburg-mining-university",
    role: "Research Intern",
    line: "On-device detection and segmentation for pipeline-inspection robots.",
  },
  {
    when: "2020–2021",
    org: "Saint Petersburg State University",
    href: QS("saint-petersburg-state-university"),
    role: "Mathematics Teacher, part-time",
    line: "Taught olympiad-level mathematics and programming to students preparing for university entrance exams.",
  },
];

export const education: Stop[] = [
  {
    when: "2026–now",
    org: [
      { name: "INSAIT", href: "https://insait.ai/" },
      { name: "Sofia University", href: QS("sofia-university-st-kliment-ohridski"), sep: ", " },
      { name: "ETH Zürich", href: QS("eth-zurich"), sep: " · " },
    ],
    role: "PhD Computer Science, ELLIS PhD Programme",
    line: "Advisors: Jinjin Gu (INSAIT), Marc Pollefeys (ETH Zürich).",
  },
  {
    when: "2022–2024",
    org: "ITMO University",
    href: "https://www.topuniversities.com/universities/itmo-university",
    role: "M.Sc. Machine Learning, with honours",
    line: "Thesis: image super-resolution through depth estimation.",
  },
  {
    when: "2018–2022",
    org: "Mining University",
    href: "https://www.topuniversities.com/universities/saint-petersburg-mining-university",
    role: "B.Sc. Engineering",
    line: "Thesis: real-time obstacle detection with LiDAR for robotic exploration.",
  },
];
