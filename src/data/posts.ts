/**
 * Blog posts, newest first. Each post is a self-contained page under
 * public/blog/<slug>/; this list only feeds the Blog section on the home page.
 */

export type Post = {
  title: string;
  /** Path under the site root, with the trailing slash the page's relative assets need. */
  href: string;
  date: string;
  minutes: number;
  summary: string;
  /** Relative to public/. */
  image: string;
};

export const posts: Post[] = [
  {
    title: "How frequency losses add fine detail to diffusion models",
    href: "blog/frequency-losses-diffusion/",
    date: "20 December 2026",
    minutes: 10,
    summary:
      "What a Fourier or wavelet loss needs to add fine detail to a fine-tuned diffusion model, tested on FLUX.2, and why the extra detail does not show up in KID.",
    image: "posts/frequency-losses-diffusion.jpg",
  },
];
