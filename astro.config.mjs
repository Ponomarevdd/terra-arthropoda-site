import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://ponomarevdd.github.io';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Preserve backdrop-filter / SVG filter declarations used by Glisse across browsers
      cssMinify: false,
    },
  },
});
