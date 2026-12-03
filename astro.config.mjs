// @ts-check
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://austinmanaged.com';

/**
 * Paths that must never appear in the sitemap: review tooling, thank-you
 * pages (noindex) and redirect stubs. Keep in sync with scripts/lib/site.mjs.
 */
const SITEMAP_EXCLUDE = [/^\/styleguide\//, /^\/thank-you\//, /^\/404\/?$/, /^\/pricing\/$/];

/**
 * `/pricing/` is a short alias for `/home-watch/pricing/`. The redirect stub is
 * only generated once the target page exists, so Phase 0 builds never ship a
 * redirect to a missing page. The pricing page author gets it automatically.
 */
const pricingBuilt =
  existsSync('src/pages/home-watch/pricing.astro') ||
  existsSync('src/pages/home-watch/pricing/index.astro') ||
  existsSync('src/pages/home-watch/pricing.mdx');

/**
 * Sitemap <lastmod>, only where a real date exists: Learn guides carry
 * `updatedDate` / `publishDate` in frontmatter. Other pages get no lastmod
 * rather than a build timestamp, which search engines learn to ignore.
 */
const GUIDE_DIR = 'src/content/guides';
const guideLastmod = new Map();
if (existsSync(GUIDE_DIR)) {
  for (const file of readdirSync(GUIDE_DIR).filter((f) => f.endsWith('.mdx'))) {
    const front = readFileSync(`${GUIDE_DIR}/${file}`, 'utf8').split(/^---\s*$/m)[1] ?? '';
    const field = (name) => front.match(new RegExp(`^${name}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
    const slug = front.match(/^slug:\s*["']?([a-z0-9-]+)/m)?.[1] ?? file.replace(/\.mdx$/, '');
    const date = field('updatedDate') ?? field('publishDate');
    if (date) guideLastmod.set(`/learn/${slug}/`, date);
  }
}

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: pricingBuilt ? { '/pricing/': '/home-watch/pricing/' } : {},
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !SITEMAP_EXCLUDE.some((re) => re.test(path));
      },
      serialize: (item) => {
        const lastmod = guideLastmod.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Besley',
      cssVariable: '--font-besley',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/besley/files/besley-latin-wght-normal.woff2'],
            weight: '400 900',
            style: 'normal',
          },
          {
            src: ['./node_modules/@fontsource-variable/besley/files/besley-latin-wght-italic.woff2'],
            weight: '400 900',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: [
              './node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
            ],
            weight: '200 800',
            style: 'normal',
          },
          {
            src: [
              './node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-italic.woff2',
            ],
            weight: '200 800',
            style: 'italic',
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
