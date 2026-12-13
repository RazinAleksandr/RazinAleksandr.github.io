/**
 * Publications, newest first.
 *
 * `authors` is split so the component can mark me without string matching.
 * `image` is relative to public/ and gets the site's base path at render
 * time, so it works at the domain root and under /next/ alike.
 * Every link here was checked against the live source.
 */

export type Publication = {
  title: string;
  /** `mark`: "*" equal contribution, "†" corresponding author, as the paper has them */
  authors: { name: string; me?: boolean; mark?: string }[];
  venue: string;
  year: string;
  /** Short note after the venue, e.g. an award. Every entry has `bibtex`. */
  note?: string;
  abstract: string;
  image?: string;
  /** shown large, with my part and the numbers */
  featured?: { role: string; facts: string[]; repo?: string; stars?: number; alt: string };
  links: { label: string; href: string }[];
  bibtex: string;
};

export const publications: Publication[] = [
  {
    title: "LUA: Latent Upscaling Adapter for Diffusion-Based Image Synthesis",
    authors: [
      { name: "Aleksandr Razin", me: true, mark: "*†" },
      { name: "Danil Kazantsev", mark: "*" },
      { name: "Ilya Makarov" },
    ],
    venue: "ECCV",
    year: "2026",
    note: "#1 Hugging Face Daily Paper",
    abstract:
      "Diffusion models pay for resolution twice: denoising at scale, then post-hoc super-resolution that adds artifacts after decoding. LUA upscales the latent before the single VAE decode instead: a drop-in module with no change to the base model and no extra diffusion stage, transferable across SDXL, SD3 and FLUX. On FLUX at 2048², generation drops from 103.6 s to 37.0 s on one RTX 6000 Ada.",
    image: "pubs/lua.jpg",
    featured: {
      role: "First and corresponding author, as an independent researcher. Led the theory and the experimental design.",
      facts: ["ECCV 2026, main track", "FLUX at 2048²: 103.6 s → 37.0 s", "SDXL · SD3 · FLUX"],
      repo: "vaskers5/LUA",
      stars: 62,
      alt: "LUA figure: a FLUX latent, the latent upscaled four times by LUA, and the decoded 4096-pixel image of a bee on a flower",
    },
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2511.10629" },
      { label: "Project page", href: "https://razinaleksandr.github.io/latent-upscaling-adapter/" },
      { label: "Code", href: "https://github.com/vaskers5/LUA" },
      { label: "Hugging Face", href: "https://huggingface.co/papers/2511.10629" },
    ],
    bibtex: `@inproceedings{razin2026lua,
  title     = {LUA: Latent Upscaling Adapter for Diffusion-Based Image Synthesis},
  author    = {Razin, Aleksandr and Kazantsev, Danil and Makarov, Ilya},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026},
  eprint    = {2511.10629},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV}
}`,
  },
  {
    title:
      "Improving question answering in programming domain with pretrained language model fine-tuning using structured diverse online forum data",
    authors: [
      { name: "Alexey Gorbatovski" },
      { name: "Aleksandr Razin", me: true },
      { name: "Auezh Aliev" },
      { name: "Sergey Kovalchuk" },
    ],
    venue: "Journal of ITMO",
    year: "2024",
    abstract:
      "Fine-tuning pretrained language models on structured, diverse online forum data to improve question answering in the programming domain.",
    image: "pubs/qa-model.png",
    links: [
      { label: "DOI", href: "https://doi.org/10.17586/2226-1494-2024-24-6-1024-1034" },
      { label: "Journal", href: "https://ntv.ifmo.ru/en/article/23225/gorbatovskiy_a.v._i_dr.uluchshenie_voprosno-otvetnyh_sistem_v_oblasti_programmirovaniya_s_doobucheniem_yazykovyh_modeley_na_strukturirovannyh_raznorodnyh_dannyh_onlayn-forumov.htm" },
    ],
    bibtex: `@article{gorbatovski2024qa,
  title   = {Improving question answering in programming domain with pretrained
             language model fine-tuning using structured diverse online forum data},
  author  = {Gorbatovski, Alexey and Razin, Aleksandr and Aliev, Auezh and Kovalchuk, Sergey},
  journal = {Scientific and Technical Journal of Information Technologies, Mechanics and Optics},
  volume  = {24},
  number  = {6},
  pages   = {1024--1034},
  year    = {2024},
  doi     = {10.17586/2226-1494-2024-24-6-1024-1034}
}`,
  },
  {
    title:
      "Robot Crawler for Surveying Pipelines and Metal Structures of Complex Spatial Configuration",
    authors: [
      { name: "Vladimir Pshenin" },
      { name: "Anastasia Liagova" },
      { name: "Aleksandr Razin", me: true },
      { name: "Alexander Skorobogatov" },
      { name: "Maxim Komarovsky" },
    ],
    venue: "Infrastructures",
    year: "2022",
    abstract:
      "A crawling robot for surveying pipelines and metal structures of complex spatial configuration at oil and gas facilities, with on-device perception replacing manual inspection.",
    image: "pubs/robot-crawler.png",
    links: [
      { label: "DOI", href: "https://doi.org/10.3390/infrastructures7060075" },
      { label: "MDPI", href: "https://www.mdpi.com/2412-3811/7/6/75" },
    ],
    bibtex: `@article{pshenin2022crawler,
  title   = {Robot Crawler for Surveying Pipelines and Metal Structures of Complex Spatial Configuration},
  author  = {Pshenin, Vladimir and Liagova, Anastasia and Razin, Aleksandr and Skorobogatov, Alexander and Komarovsky, Maxim},
  journal = {Infrastructures},
  volume  = {7},
  number  = {6},
  pages   = {75},
  year    = {2022},
  doi     = {10.3390/infrastructures7060075}
}`,
  },
];
