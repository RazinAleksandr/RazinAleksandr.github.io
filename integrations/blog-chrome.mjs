// Standalone blog posts in public/blog/<slug>/ are generated elsewhere and must
// not be edited by hand. After the build, give each built copy the site's thin
// top bar (back to the Blog section, theme switch with the site's saved theme),
// favicon and analytics (src/analytics.mjs), so every post is counted like the
// other pages. The files in public/ stay untouched.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { ANALYTICS_HTML } from "../src/analytics.mjs";

const HEAD = `<script>(()=>{const t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="dark"||t==="light"?t:"light"})()</script>
<link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png"><link rel="apple-touch-icon" href="/icon-180.png">
<style>
.site-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:16px;height:52px;padding:0 20px;background:color-mix(in srgb,var(--bg) 86%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--rule);font-size:15px}
.site-bar a{color:var(--ink);text-decoration:none;padding:5px 12px;border:1px solid var(--rule);border-radius:999px;white-space:nowrap}
.site-bar a:hover{border-color:var(--fou);color:var(--fou)}
.site-bar button{font:inherit;font-size:18px;line-height:1;color:var(--mut);background:var(--soft);border:1px solid var(--rule);border-radius:999px;padding:6px 9px;cursor:pointer}
.site-bar button:hover{color:var(--ink)}
html{scroll-padding-top:76px}
.side{top:92px!important;max-height:calc(100vh - 132px)!important}
</style>`;

const BAR = `<header class="site-bar"><a href="/#blog">← Aleksandr Razin</a><button type="button" aria-label="Switch theme" title="Switch theme"></button></header>
<script>(()=>{const b=document.querySelector(".site-bar button"),r=document.documentElement;const u=()=>{const d=r.dataset.theme==="dark";b.textContent=d?"☀":"☾";b.setAttribute("aria-label",d?"Switch to light theme":"Switch to dark theme")};u();b.onclick=()=>{r.dataset.theme=r.dataset.theme==="dark"?"light":"dark";localStorage.setItem("theme",r.dataset.theme);u()}})()</script>`;

export default function blogChrome() {
  return {
    name: "blog-chrome",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const blog = join(fileURLToPath(dir), "blog");
        let slugs = [];
        try { slugs = (await readdir(blog, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name); } catch { return; }
        for (const slug of slugs) {
          const file = join(blog, slug, "index.html");
          let html;
          try { html = await readFile(file, "utf8"); } catch { continue; }
          if (html.includes('class="site-bar"') || html.includes('http-equiv="refresh"')) continue; // done, or a redirect stub
          if (!html.includes("</head>") || !/<body[^>]*>/.test(html)) { logger.warn(`blog/${slug}: no </head> or <body>, left as is`); continue; }
          html = html.replace("</head>", `${HEAD}${ANALYTICS_HTML}</head>`).replace(/<body[^>]*>/, (m) => `${m}\n${BAR}`);
          await writeFile(file, html);
          logger.info(`blog/${slug}: top bar added`);
        }
      },
    },
  };
}
