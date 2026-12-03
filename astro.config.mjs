// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: set this to the live address once the domain is known, e.g. 'https://www.dmhc.com.et'
  // It turns on the sitemap, canonical links and full image links for social previews.
  // site: 'https://example.com',

  integrations: [sitemap()],
});
