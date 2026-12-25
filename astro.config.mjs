// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import svelte from '@astrojs/svelte';
// import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ruangan.my',
  base: '/',
  // Home page headings; downloaded at build time and self-hosted
  fonts: [{ provider: fontProviders.google(), name: 'Shantell Sans', cssVariable: '--font-marker', weights: [500, 700], styles: ['normal'], subsets: ['latin'] }],
  integrations: [mdx(), sitemap(), svelte()],

  vite: {
    plugins: [tailwindcss()],
  },
});