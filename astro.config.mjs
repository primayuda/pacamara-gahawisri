import { defineConfig } from 'astro/config';
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],
  // site: "https://pacamara-astro-6y7xr.kinsta.page"
});
