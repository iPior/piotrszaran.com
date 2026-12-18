import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  // The production origin. Canonical URLs and the sitemap use it (see src/lib/seo.ts).
  site: 'https://www.piotrszaran.com',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // The resume page is a print source for the PDF, not a page to land on.
      filter: page => !new URL(page).pathname.startsWith('/resume'),
    }),
  ],
})
