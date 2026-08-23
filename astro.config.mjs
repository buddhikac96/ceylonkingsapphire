import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { site } from './site.config.mjs';

export default defineConfig({
  site: site.url,
  base: site.base,
  integrations: [tailwind({ applyBaseStyles: false })],
  build: {
    // Stone URLs must stay stable forever — /stone/cs-0142, never /stone/cs-0142/
    format: 'file',
  },
  compressHTML: true,
});
