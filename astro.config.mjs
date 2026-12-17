// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://brandonfreitag.com',
  // One URL per page, without a trailing slash, matching the canonical tags
  // and the sitemap; vercel.json redirects the slashed form.
  trailingSlash: 'never',
  integrations: [sitemap()]
});