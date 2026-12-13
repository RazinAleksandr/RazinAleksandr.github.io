# razinaleksandr.github.io

Personal site — Astro, static, deployed to GitHub Pages by Actions.

Paper and ink: a warm off-white page (or near-black, with the toggle), one
blue for links and one orange that only ever means "live". Newsreader for names
and headings, Inter for reading, JetBrains Mono for anything that is data.

The page reads top to bottom as a business card first: what I'm looking for
(a research internship), who, where and with whom, the summary as the CV and
LinkedIn have it, research interests, how to reach me, and a running strip
of where I've worked. Then research (first,
because it is the point), projects, experience, news and honours, and it ends where it began: the
internship I'm looking for, and how to reach me. Every list is newest first.

**Fig. 1** is the portrait under the diffusion process, set like a figure in
a paper: the image, and under it the trajectory `x_1000 … x_0` as a strip of
samples with a playhead. It loops on its own; move across it (or drag on
glass) and the pointer is the timestep, noise on the left and the photograph
on the right. Each noisy frame is a real sample of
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
| `/` | Hero and Fig. 1, where I've worked, research, projects, experience, news & honours, contact |
| `/cv` | The CV as a PDF, embedded, with a download button |

## Where the content lives

All of it is data, not markup — edit these and the page follows:

| File | What it drives |
| --- | --- |
| `src/data/profile.ts` | name, role, the summary, research interests, what I'm looking for (`seeking`), links, CV file |
| `src/data/logos.ts` | the strip of where I've worked, newest first |
| `src/data/publications.ts` | papers, thumbnails, author marks, links; `featured` sets one large; `fit: "contain"` keeps a figure uncropped; `bibtex` is required on every entry |
| `src/data/work.ts` | projects: featured entries and the "Also" list, each with its kind and my part |
| `src/data/experience.ts` | experience and education, newest first; `org` can be a list of places, each with its own link |
| `src/data/news.ts` | the dated `YYYY.MM` news list |
| `src/data/awards.ts` | honours |

**Intro and news** take inline markdown — `**bold**`, `*italic*`, `` `code` ``,
`[text](href)` — and nothing else; the text is escaped first, so data files
can't inject markup.

**Work** entries say what kind of work each one is (Industry, Open source,
Founder) and where it was done. Work done in a team also says "My part", so
company work never reads as solo work; my own projects leave `role` empty.
The TradingView figure is an illustration drawn in `CopilotFigure.astro`,
not a screenshot.

**Logos** are written newest first. The strip runs left to right back in
time and starts over after the oldest; it pauses under the pointer, and with
reduced motion it holds still and scrolls by hand. Each stop shows the mark,
the name, `from — to` and the title. Each entry uses `img` (a file in
`public/logos/`), or `icon` (a brand mark from `Icon.astro`, set next to the
name), or neither, in which case the name is set in the display serif. Marks
are drawn in ink and take their own colour back on hover.

**Figures** never leave a gap under them: a featured figure is mounted on a
panel that runs as tall as its text, and a row's thumbnail fills the full
height of its row. The figure and the title of a paper go to its project
page when it has one.

**Paper thumbnails** are paths relative to `public/` (e.g. `pubs/lua.jpg`)
and get the site's base path at render time.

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
| AI Copilot capabilities | [TradingView launch post](https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/) |
| Real | [github.com/RazinAleksandr/real-app](https://github.com/RazinAleksandr/real-app), [real-agents.dev](https://real-agents.dev/) |

`public/work/real-map.webp` is the hero image from real-agents.dev.
