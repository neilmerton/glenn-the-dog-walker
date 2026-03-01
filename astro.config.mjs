// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://glenn-the-dog-walker.netlify.app',
  adapter: netlify(),
  integrations: [sitemap(), icon()],
  experimental: {
    fonts: [
      {
        provider: fontProviders.bunny(),
        name: 'Inter',
        cssVariable: "--font-body",
        subsets: ["latin"],
        fallbacks: ["sans-serif"]
      },
      {
        provider: fontProviders.bunny(),
        name: 'Outfit',
        cssVariable: "--font-heading",
        subsets: ["latin"],
        fallbacks: ["sans-serif"]
      }
    ]
  }
});