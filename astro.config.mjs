// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { remarkKeys } from './src/lib/remark-keys.mjs';

const site = process.env.SITE_URL || 'https://omarchy-blog.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'never',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkKeys],
    shikiConfig: {
      themes: {
        light: 'catppuccin-latte',
        dark: 'tokyo-night',
      },
      defaultColor: false,
      wrap: true,
    },
  },
});
