/**
 * Everything about the person, in one place. Kept short on purpose: the page
 * is not the CV — the CV is on /cv. Facts follow the CV PDF.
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

  /** one sentence: what I work on, said so someone outside the field gets it */
  thesis:
    "I work on generative world models: models that predict how the visual world changes when an agent acts in it.",

  /** where now, then where before — inline markdown */
  intro:
    "Research Scientist at [INSAIT](https://insait.ai/) and ELLIS PhD student with [Jinjin Gu](https://scholar.google.com/citations?hl=en&user=uMQ-G-QAAAAJ) and [Marc Pollefeys](https://scholar.google.com/citations?hl=en&user=YYH0BjEAAAAJ) (ETH Zürich). Before this, I wrote a first-author ECCV 2026 paper on fast high-resolution diffusion, built the agent harness and evaluation for TradingView's AI Copilot, post-trained night-HDR video for the Huawei Mate 70, and founded a computer-vision startup that was acquired.",

  tagline: "Generative world models and visual agents for embodied AI.",

  /** the four numbers a reader should leave with */
  ledger: [
    { value: "ECCV 2026", label: "first & corresponding author", href: "#research" },
    { value: "#1", label: "Hugging Face Daily Paper", href: "https://huggingface.co/papers/2511.10629" },
    { value: "2M+", label: "monthly users, TradingView AI Copilot", href: "#work" },
    { value: "ELLIS", label: "PhD programme, top 15% of 6,000+", href: "https://ellis.eu/student/2026-aleksandr-razin" },
  ],

  /** what I'm doing now — the part of the page that changes most */
  now: {
    updated: "December 2026",
    items: [
      {
        verb: "Researching",
        body: "World models for embodied agents in the [visual cognition and intelligence](https://insait.ai/dr-jinjin-gu/) group at INSAIT.",
      },
      {
        verb: "Building",
        body: "[Real](https://real-agents.dev/), an open-source Mac app for running many coding agents at once.",
      },
      {
        verb: "Writing",
        body: "[How I run ten coding agents at once without losing track of who's waiting](https://real-agents.dev/blog/many-coding-agents/)",
      },
    ],
  },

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
