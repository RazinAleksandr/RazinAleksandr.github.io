/**
 * Projects, newest first — the same three, in the same order, as on LinkedIn.
 * Every card has the same parts: a picture, the name, the dates, one sentence,
 * links. `image` is relative to public/; the first link is where the card's
 * picture and name go.
 */

export type Project = {
  name: string;
  /** "Mon YYYY – Mon YYYY", or "– Present" */
  dates: string;
  blurb: string;
  image: string;
  /** object-position for the crop, when the centre is not the point */
  focus?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Real",
    dates: "Dec 2026 – Present",
    blurb:
      "An open-source desktop app for running many Claude Code and Codex agents at once, grouped into Spaces, with an iPhone companion.",
    image: "projects/real.jpg",
    focus: "left center",
    links: [
      { label: "real-agents.dev", href: "https://real-agents.dev/" },
      { label: "GitHub", href: "https://github.com/RazinAleksandr/real-app" },
    ],
  },
  {
    name: "Latent Upscaling Adapter",
    dates: "Dec 2025 – Feb 2026",
    blurb:
      "A drop-in adapter that upscales the latent before decoding: single-pass 2K/4K synthesis. ECCV 2026.",
    image: "projects/lua.jpg",
    links: [
      { label: "Project page", href: "https://razinaleksandr.github.io/latent-upscaling-adapter/" },
      { label: "Code", href: "https://github.com/vaskers5/LUA" },
    ],
  },
  {
    name: "Kaggle: OTTO Recommender",
    dates: "Nov 2022 – Feb 2023",
    blurb:
      "A multi-objective recommender for clicks, carts and orders in e-commerce sessions. Bronze medal, top 10% of 2,574 teams.",
    image: "projects/otto.jpg",
    links: [
      { label: "Competition", href: "https://www.kaggle.com/competitions/otto-recommender-system" },
      { label: "Profile", href: "https://www.kaggle.com/alexandrrazin/competitions" },
    ],
  },
];
