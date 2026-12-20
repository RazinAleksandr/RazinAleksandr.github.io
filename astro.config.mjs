// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import blogChrome from "./integrations/blog-chrome.mjs";

export default defineConfig({
  site: "https://alexrazin.com",
  base: "/",
  trailingSlash: "ignore",
  integrations: [
    mdx(),
    // Standalone posts in public/blog/ are not Astro pages: list them by hand.
    sitemap({ customPages: ["https://alexrazin.com/blog/frequency-losses-diffusion/"] }),
    blogChrome(),
  ],
  vite: {
    build: {
      rollupOptions: {
        output: {
          // Astro names chunks after their route file, so [...slug].astro
          // becomes _slug_.css — and Jekyll drops leading-underscore files just
          // like it drops leading-underscore directories. Name them ourselves.
          assetFileNames: "astro/a.[hash][extname]",
          chunkFileNames: "astro/c.[hash].js",
          entryFileNames: "astro/e.[hash].js",
        },
      },
    },
  },
  build: {
    inlineStylesheets: "auto",
    // NOT the default "_astro": GitHub Pages runs Jekyll on a branch without a
    // .nojekyll, and Jekyll drops every directory starting with an underscore,
    // which silently 404s the whole stylesheet and script bundle.
    assets: "astro",
  },
  devToolbar: { enabled: false },
});
