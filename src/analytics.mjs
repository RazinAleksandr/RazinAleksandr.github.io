// The site's analytics ids, shared by the page layout (src/layouts/Base.astro) and the standalone blog posts
// (integrations/blog-chrome.mjs), so every page is counted the same way.

// The GA4 property the Jekyll site reported to, so the history continues in the same place.
export const GA = "G-QX68KTT819";
// Cloudflare Web Analytics for alexrazin.com: no cookies, so it also counts the visitors whose blockers stop GA.
// The beacon token is public by design.
export const CF_BEACON = "a2f2c7eb6ba548c3a2f6d4c86bd2fa7f";

// Both snippets as plain HTML, for pages that are not built from Base.astro.
export const ANALYTICS_HTML =
  `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>` +
  `<script>window.dataLayer=window.dataLayer||[];window.gtag=function gtag(){window.dataLayer.push(arguments)};` +
  `window.gtag("js",new Date());window.gtag("config","${GA}")</script>` +
  `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${CF_BEACON}"}'></script>`;
