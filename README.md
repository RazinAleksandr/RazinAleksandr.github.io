# razinaleksandr.github.io

Personal site — Astro, static, deployed to GitHub Pages by Actions.

Paper and ink: a warm off-white page (or near-black, with the toggle), one
blue for links and one orange that only ever means "live". Newsreader for names
and headings, Inter for reading, JetBrains Mono for anything that is data.

The page reads top to bottom as a business card first: who and what in one
sentence, the four facts worth remembering, how to reach me, what I'm doing
now. Then selected work, research, experience, news and honours, and a
contact block.

**Fig. 1 is playable.** The portrait loops through the forward diffusion
process and back. Press play (or `P`) and it runs to `t = 1000`; from that
noise a small pixel world is sampled — a road through my timeline, one
building per place — that behaves like a world model: it renders only what the
player observes, a little ahead of where they face, and slowly forgets what
they leave behind. Each pixel is a real sample of
`x_t = sqrt(a_bar) x_0 + sqrt(1 - a_bar) e` at its tile's certainty. `G`
shows the ground truth. Everything the world says is also on the page, so
nothing depends on playing it.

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
| `/` | Hero and Fig. 1, now, selected work, research, experience, news & honours, contact |
| `/cv` | The CV as a PDF, embedded, with a download button |

## Where the content lives

All of it is data, not markup — edit these and the page follows:

| File | What it drives |
| --- | --- |
| `src/data/profile.ts` | name, role, thesis line, intro, the four-fact ledger, the "Now" block, links, CV file |
| `src/data/work.ts` | selected work: three featured entries and the "Also" list, each with its kind and my part |
| `src/data/publications.ts` | papers, thumbnails, author marks, links; `bibtex` is required on every entry |
| `src/data/experience.ts` | experience and education, newest first |
| `src/data/news.ts` | the dated `YYYY.MM` news list |
| `src/data/awards.ts` | honours |
| `src/data/world.ts` | what each place in the playable Fig. 1 says |

**Intro and news** take inline markdown — `**bold**`, `*italic*`, `` `code` ``,
`[text](href)` — and nothing else; the text is escaped first, so data files
can't inject markup.

**Work** entries say what kind of work each one is (Research, Industry,
Open source, Founder, Competition), where it was done and, under "My part",
what I did — so company work never reads as solo work. The TradingView figure
is an illustration drawn in `CopilotFigure.astro`, not a screenshot.

**The world** lives in `src/scripts/world/`: `map.ts` lays out and draws the
map, `pixels.ts` has the sprite and the sign font, `engine.ts` runs the
certainty field, the noise and the input. It is loaded the first time someone
opens it, so the page itself carries none of it. To add a place, add a
building in `map.ts` and its copy in `src/data/world.ts`.

**Paper thumbnails** are paths relative to `public/` (e.g. `pubs/lua.jpg`)
and get the site's base path at render time.

**The CV** is `public/cv/Aleksandr_Razin_CV.pdf`. Replace the file and update
`cv.updated` in `profile.ts`.

**Star counts** come from the GitHub API at build time. If the API is
unreachable or rate-limited the build falls back to the `stars` snapshot in
`work.ts` and says so in the build log, so it never fails and never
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
