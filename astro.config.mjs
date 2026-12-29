import { defineConfig } from 'astro/config';
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  // Canonical domain (the bare domain redirects here). Needed for absolute og:image / og:url.
  site: "https://www.gahawisrikomodo.com",
  integrations: [mdx()],
  // Membership info moved from two blog posts to one page.
  redirects: {
    "/blog/member": "/keanggotaan",
    "/blog/benefit": "/keanggotaan",
  },
  build: {
    // One small stylesheet: inline it so it no longer blocks first paint.
    inlineStylesheets: "always",
  },
  image: {
    // Makes images inside Markdown/MDX posts responsive (srcset + sizes) automatically.
    // Components set their own, more exact, `widths` and `sizes`.
    layout: "constrained",
    // Finer steps at the small end so phones don't get a much larger file than they need.
    breakpoints: [320, 480, 640, 750, 828, 1080, 1280, 1668, 2048],
  },
});
