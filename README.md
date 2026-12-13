# razinaleksandr.github.io

Personal site — Astro, static, deployed to GitHub Pages by Actions.

Laid out the way research homepages are (Barron, Mildenhall, Peebles): one
column, the system's own typeface, blue links, a thumbnail beside every paper
and project, the main paper on a pale wash. Red marks two things: what I'm
looking for, and honours next to a venue. Light or dark follows the OS. No
web fonts.

The page opens with the name, where I work and with whom, the internship I'm
looking for, Email and CV buttons and profile links, with the portrait
beside them; the rest of the summary follows, then a running strip of where
I've worked. Then research (first, because it is the point), projects, news,
experience, education and honours, and it ends where it began: the
internship, my email and the same two buttons. Every list is newest first.

**The portrait** runs the forward diffusion process and back on a loop; move
across it (or drag on glass) and the pointer is the timestep, noise on the
left and the photograph on the right. Each noisy frame is a real sample of
`x_t = sqrt(a_bar) x_0 + sqrt(1 - a_bar) e` with the cosine schedule.

## Running it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview    # serve the built output
```

Node 22+. No other setup.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Name and portrait, where I've worked, research, projects, news, experience, education, honours, contact |
| `/cv` | The CV as a PDF, embedded, with a download button |

## Where the content lives

All of it is data, not markup — edit these and the page follows:

| File | What it drives |
| --- | --- |
| `src/data/profile.ts` | name, role, the summary, research interests, what I'm looking for (`seeking`), links, CV file |
| `src/data/logos.ts` | the strip of where I've worked, newest first |
| `src/data/publications.ts` | papers, author marks, links, thumbnail (`image`, optional `hover`, `fit: "contain"` for a diagram); `featured` puts a paper on the wash; `bibtex` is required on every entry |
| `src/data/work.ts` | projects: things with a public link, each with a thumbnail, what kind of work it was and my part |
| `src/data/experience.ts` | experience and education, newest first; `org` can be a list of places, each with its own link |
| `src/data/news.ts` | the dated `YYYY.MM` news list: only what the page says nowhere else |
| `src/data/awards.ts` | honours |

**Intro and news** take inline markdown — `**bold**`, `*italic*`, `` `code` ``,
`[text](href)` — and nothing else; the text is escaped first, so data files
can't inject markup.

**Projects** are software and products with somewhere to go: a site, a repo,
a launch post. Papers go in `publications.ts`; work with nothing public to
link goes in `experience.ts`. Work done in a team says "My part", so company
work never reads as solo work; my own projects leave `role` empty.

**Logos** are written newest first. The strip runs left to right back in
time and starts over after the oldest; it pauses under the pointer, and with
reduced motion it holds still and scrolls by hand. Each stop shows the mark,
the name, the dates and the title. Each entry uses `img` (a wordmark in
`public/logos/`), `emblem` (a crest set next to the name; `ratio` if it is
not square), `icon` (a mark from `Icon.astro`), or none of these. Marks are
flattened to ink.

**Thumbnails** live in `public/thumbs/`, 4:3, at least 400 px wide, cut from
each paper's own figure or the product's public screenshots; paths in the
data files are relative to `public/` and get the site's base path at render
time. `hover` is a second image that fades in under the pointer: what the
model sees (LUA's upscaled latent, the crawler's depth map). The thumbnail
and the title of a paper go to its project page when it has one.

**The CV** is `public/cv/Aleksandr_Razin_CV.pdf`. Replace the file and update
`cv.updated` in `profile.ts`.

**Star counts** come from the GitHub API at build time. If the API is
unreachable or rate-limited the build falls back to the `stars` snapshot in
`work.ts` and `publications.ts` and says so in the build log, so it never fails and never
silently shows a stale zero.

## Deploying

`.github/workflows/deploy-astro.yml` publishes `main` to the root of
`gh-pages` on push, manual dispatch, and daily at 05:23 UTC to refresh page views.
Other branches do not deploy. The retired `/next/` copy is removed by the next
production deployment; it is no longer built.

See [search and page-view setup](docs/site-services.md) for Google/Bing ownership
verification and the optional Google Analytics counter.

## Sources

Content comes from the CV. These were verified independently:

| Claim | Source |
| --- | --- |
| ECCV 2026, `arXiv:2511.10629` | [arxiv.org/abs/2511.10629](https://arxiv.org/abs/2511.10629) |
| #1 Hugging Face Daily Paper, 14 Nov 2025 | HF daily-papers API |
| LUA code | [github.com/vaskers5/LUA](https://github.com/vaskers5/LUA) |
| *Infrastructures* 2022 | DOI `10.3390/infrastructures7060075` |
| Dr. Jinjin Gu at INSAIT | [insait.ai/dr-jinjin-gu](https://insait.ai/dr-jinjin-gu/) |
| LUA timing, author marks | [project page](https://razinaleksandr.github.io/latent-upscaling-adapter/) |
| AI Copilot capabilities, its thumbnail | [TradingView launch post](https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/) (preview image) |
| QA paper summary | [abstract, Scientific and Technical Journal of ITMO](https://doi.org/10.17586/2226-1494-2024-24-6-1024-1034) |
| Robot crawler summary | [abstract, MDPI](https://www.mdpi.com/2412-3811/7/6/75) |
| Real | [github.com/RazinAleksandr/real-app](https://github.com/RazinAleksandr/real-app), [real-agents.dev](https://real-agents.dev/) |
| Saint Petersburg State University crest | [en.wikipedia.org, File:Coat of arms of SPbU.svg](https://en.wikipedia.org/wiki/File:Coat_of_arms_of_SPbU.svg) |
