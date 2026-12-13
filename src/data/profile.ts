/**
 * Everything about the person, in one place. Kept short on purpose: the page
 * is not the CV — the CV is on /cv. The wording follows the CV and LinkedIn.
 */

export const profile = {
  name: "Aleksandr Razin",
  first: "Aleksandr",
  last: "Razin",
  role: "Research Scientist",
  org: "INSAIT",
  orgHref: "https://insait.ai/",
  location: "Sofia, Bulgaria",
  email: "razin.x.aleks@gmail.com",

  /** the first sentence under the name: where, and with whom — inline markdown */
  lede:
    "Research Scientist at [INSAIT](https://insait.ai/) and ELLIS PhD researcher, advised by [Dr. Jinjin Gu](https://scholar.google.com/citations?hl=en&user=uMQ-G-QAAAAJ) (INSAIT) and [Prof. Marc Pollefeys](https://scholar.google.com/citations?hl=en&user=YYH0BjEAAAAJ) (ETH Zurich).",

  /** then the rest of the summary, as the CV has it — inline markdown */
  intro:
    "About five years of industry experience in applied research (Huawei) and production ML engineering. First and corresponding author of an **ECCV 2026** paper on diffusion latent upscaling (#1 Hugging Face Daily Paper); led quantized post-training of night-HDR video restoration shipped on Huawei devices; built a multi-agent multimodal AI copilot for TradingView (2M+ monthly users); founded a computer vision startup, acquired in 2025.",

  interests: ["Visual agents", "Generative world models", "Embodied AI"],

  /** what I'm looking for: said at the top of the page and again at the end */
  seeking: {
    what: "Looking for a research internship",
    areas: "generative computer vision, avatars and world models",
    tags: ["Generative computer vision", "Avatars", "World models"],
  },

  tagline: "Visual agents, generative world models and embodied AI.",

  links: {
    github: "https://github.com/RazinAleksandr",
    linkedin: "https://www.linkedin.com/in/a-razin/",
    x: "https://x.com/arazinml",
    // sorted newest first, not by citation count
    scholar: "https://scholar.google.com/citations?view_op=list_works&hl=en&user=-AsUnsgAAAAJ&sortby=pubdate",
    huggingface: "https://huggingface.co/RazinAleks",
    telegram: "https://t.me/xalexrazin",
  },

  handles: { x: "@arazinml" },

  cv: { file: "cv/Aleksandr_Razin_CV.pdf", updated: "November 2026" },
} as const;
