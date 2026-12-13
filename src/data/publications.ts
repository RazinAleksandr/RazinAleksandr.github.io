/**
 * Publications, newest first.
 *
 * `authors` is split so the component can mark me without string matching.
 * `image` is the thumbnail, relative to public/ (thumbs/ holds them, cut from
 * the papers' figures); `hover` is a second image that fades in under the
 * pointer, e.g. what the model sees. Both get the site's base path at render
 * time, so they work at the domain root and under /next/ alike.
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
  hover?: string;
  /** "contain" for a diagram that must not be cropped; photos fill their frame */
  fit?: "contain";
  /** set on a pale wash, as research pages mark their main papers */
  featured?: boolean;
  /** GitHub repo for the live star count; `stars` is the snapshot if the API is down */
  repo?: string;
  stars?: number;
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
      "A small module that upscales a diffusion model's latent before the VAE decode, in one feed-forward pass, with no change to the base model and no extra diffusion stage. It works with SDXL, SD3 and FLUX; on FLUX at 2048², generation takes 37.0 s instead of 103.6 s.",
    image: "thumbs/lua-image.jpg",
    hover: "thumbs/lua-latent.jpg",
    featured: true,
    repo: "vaskers5/LUA",
    stars: 62,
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
      "Splits Stack Overflow's Python questions by topic, fine-tunes a Llama 7B model for each topic with RLHF on the forum's votes, and routes every question to its model. Routing improves ROUGE by up to 22.5%, and RLHF by up to 11.2% more.",
    image: "thumbs/qa.png",
    fit: "contain",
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
      "A robot on magnetic wheels that moves over pipes from 100 mm in diameter, carrying LiDAR and an EMAT sensor; convolutional networks find structural elements and classify their defects. Tested on a purpose-built rig.",
    image: "thumbs/robot-photo.jpg",
    hover: "thumbs/robot-depth.jpg",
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
