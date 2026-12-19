/**
 * Everything about the person, in one place. Kept short on purpose: the page
 * is not the CV — the CV is on /cv.
 */

export const profile = {
  name: "Aleksandr Razin",
  first: "Aleksandr",
  last: "Razin",
  role: "Research Scientist",
  org: "INSAIT",
  orgHref: "https://insait.ai/",
  location: "Sofia",
  email: "razin.x.aleks@gmail.com",

  /**
   * The bio, in three parts: who and on what now; what I did before, as a
   * short list a reader can scan; the degree. Inline markdown.
   */
  intro:
    "I'm a Research Scientist at [INSAIT](https://insait.ai/) and an [ELLIS PhD student](https://ellis.eu/student/2026-aleksandr-razin), advised by [Dr. Jinjin Gu](https://scholar.google.com/citations?hl=en&user=uMQ-G-QAAAAJ) (INSAIT) and [Prof. Marc Pollefeys](https://scholar.google.com/citations?hl=en&user=YYH0BjEAAAAJ) (ETH Zürich). My research focuses on **visual agents, generative world models and embodied AI.**",
  before: "Before that, about five years in applied research and production ML:",
  highlights: [
    "First and corresponding author of [LUA](https://razinaleksandr.github.io/latent-upscaling-adapter/) (ECCV 2026), latent upscaling for diffusion models, the [#1 Hugging Face Daily Paper](https://huggingface.co/papers/2511.10629).",
    "At [Huawei](https://www.huawei.com/), led quantized post-training of night-HDR video restoration models shipped on Huawei devices.",
    "At [TradingView](https://www.tradingview.com/), built a multi-agent multimodal [AI copilot](https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/) used by 2M+ people a month.",
    "Founded a computer-vision startup, acquired in 2025.",
  ],
  degree: "M.Sc. in Machine Learning with honours, [ITMO University](https://www.topuniversities.com/universities/itmo-university).",

  tagline: "Visual agents and generative world models for embodied AI.",

  links: {
    github: "https://github.com/RazinAleksandr",
    linkedin: "https://www.linkedin.com/in/a-razin/",
    x: "https://x.com/arazinml",
    // sorted newest first, not by citation count
    scholar: "https://scholar.google.com/citations?view_op=list_works&hl=en&user=-AsUnsgAAAAJ&sortby=pubdate",
    telegram: "https://t.me/xalexrazin",
  },

  cv: { file: "cv/Aleksandr_Razin_CV.pdf", updated: "November 2026" },
} as const;
