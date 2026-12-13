/**
 * What each place in the playable portrait says when you stand at its door.
 * The places themselves — where they are, what they look like — are in
 * src/scripts/world/map.ts; this is only the copy, and it follows the CV.
 *
 * `links[0]` is what E / Enter opens.
 */
export type PlaceCopy = {
  kicker: string;
  title: string;
  body: string;
  links?: { label: string; href: string }[];
};

export const placeCopy: Record<string, PlaceCopy> = {
  welcome: {
    kicker: "t = 0",
    title: "You're inside a toy world model",
    body: "Like a real one, it only renders what you observe and slowly forgets what you've left behind. Unlike a real one, there's no network here: the world is hand-drawn and the noise is the forward diffusion process. Follow the road; it runs through my timeline.",
  },
  mining: {
    kicker: "2018 — 2022 · Mining University",
    title: "B.Sc. Engineering, research intern",
    body: "On-device detection and segmentation for pipeline-inspection robots at oil and gas plants. Thesis: real-time obstacle detection with LiDAR.",
    links: [{ label: "Paper · Infrastructures 2022", href: "https://doi.org/10.3390/infrastructures7060075" }],
  },
  itmo: {
    kicker: "2022 — 2024 · ITMO University",
    title: "Deep Learning Engineer, M.Sc. ML",
    body: "Data pipelines and distilled segmentation models (20% fewer FLOPs, same accuracy). M.Sc. with honours; thesis on super-resolution through depth estimation.",
    links: [{ label: "Paper · Journal of ITMO 2024", href: "https://doi.org/10.17586/2226-1494-2024-24-6-1024-1034" }],
  },
  huawei: {
    kicker: "2023 — 2025 · Huawei Research Institute",
    title: "Research Scientist",
    body: "Led quantized post-training of the night-HDR video restoration network on the Mate 70, which shipped to production weekly. Before that: video restoration architectures and diffusion training.",
  },
  startup: {
    kicker: "2025 · Founder",
    title: "A computer-vision startup",
    body: "Hired a team of five engineers and raised about €100K. Built retail video analytics for 3 of the top 5 national retailers. Acquired in 2025.",
  },
  tradingview: {
    kicker: "2025 — 2026 · TradingView",
    title: "Senior ML Engineer, AI Copilot",
    body: "Engineered the agent harness and the full offline and online evaluation for AI Copilot, which reads and edits charts for 2M+ monthly users.",
    links: [{ label: "Launch post", href: "https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/" }],
  },
  eccv: {
    kicker: "ECCV 2026 · Malmö",
    title: "LUA: upscale the latent, decode once",
    body: "First and corresponding author, as an independent researcher. #1 Hugging Face Daily Paper. 2.8× faster FLUX at 2048².",
    links: [
      { label: "Project page", href: "https://razinaleksandr.github.io/latent-upscaling-adapter/" },
      { label: "arXiv", href: "https://arxiv.org/abs/2511.10629" },
    ],
  },
  insait: {
    kicker: "2026 — now · INSAIT",
    title: "Research Scientist, ELLIS PhD",
    body: "Visual agents and generative world models for embodied AI, with Jinjin Gu (INSAIT) and Marc Pollefeys (ETH Zürich). Models like this one, except learned.",
    links: [{ label: "insait.ai", href: "https://insait.ai/" }],
  },
  real: {
    kicker: "2026 — now · open source",
    title: "Real: Agent Spaces",
    body: "A Mac app for running many Claude Code and Codex sessions at once, with a live map of which agent needs you. Free, MIT.",
    links: [
      { label: "real-agents.dev", href: "https://real-agents.dev/" },
      { label: "GitHub", href: "https://github.com/RazinAleksandr/real-app" },
    ],
  },
  mailbox: {
    kicker: "t = next",
    title: "The road ends here, for now",
    body: "If you work on world models, generative video or agents and want to talk, write to me.",
    links: [
      { label: "razin.x.aleks@gmail.com", href: "mailto:razin.x.aleks@gmail.com" },
      { label: "CV (PDF)", href: "/cv/Aleksandr_Razin_CV.pdf" },
    ],
  },
  ood: {
    kicker: "p(x) ≈ 0",
    title: "Out of distribution",
    body: "The model has never seen this pond, and no amount of looking will denoise it. Every model has one.",
  },
};
