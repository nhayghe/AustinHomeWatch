/**
 * Content collections. A new city, audience or guide is a data file, never a
 * code change. See docs/CONVENTIONS.md section 5 for a complete example of
 * each. `published: false` keeps an entry out of routes, sitemap, grids and
 * links (src/lib/content.ts is the only place that filters on it).
 */
import { readdirSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entries must be .mdx: markdown links in MDX bodies go through the link
// helper (SafeLink), plain .md bodies would not. Fail loudly instead of
// silently ignoring a .md file.
for (const dir of ['locations', 'audiences', 'guides']) {
  let files: string[] = [];
  try {
    files = readdirSync(`./src/content/${dir}`);
  } catch {
    /* empty collection */
  }
  const md = files.filter((f) => f.endsWith('.md'));
  if (md.length) throw new Error(`src/content/${dir}: use .mdx, not .md (${md.join(', ')})`);
}

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slugs are lowercase words joined by hyphens');

const faq = z.object({
  q: z.string().min(8),
  /** Answer. Inline markdown allowed: **bold**, [label](/path/). */
  a: z.string().min(20),
});

const noEmDash = (s: string) => !s.includes('—');
const copy = z.string().refine(noEmDash, 'Em dashes are not allowed (CONVENTIONS section 2)');

/** Images, if any, must carry alt text: the build fails without it. */
const imageWithAlt = (image: () => z.ZodTypeAny) =>
  z.object({
    src: image(),
    alt: z.string().min(8, 'Every image needs descriptive alt text'),
  });

const regions = ['austin', 'lake-travis', 'north', 'hill-country-southwest'] as const;

const locations = defineCollection({
  loader: glob({ base: './src/content/locations', pattern: '**/[^_]*.mdx' }),
  schema: ({ image }) =>
    z.object({
      slug,
      /** City name as written, e.g. "Lago Vista". */
      name: z.string(),
      tier: z.union([z.literal(1), z.literal(2), z.literal(3)]),
      /** false = no route, not in sitemap, grids, map, links or the form city list. */
      published: z.boolean(),
      region: z.enum(regions),
      lat: z.number().min(29).max(32),
      lon: z.number().min(-100).max(-96),
      /** Map label side override when the automatic placement is wrong. */
      mapLabel: z.enum(['right', 'left', 'above', 'below']).optional(),
      county: z.string(),
      /** <title>, 50 to 60 characters. */
      title: copy,
      /** Meta description, 140 to 160 characters, contains a CTA verb. */
      description: copy,
      /** One line: the angle / dominant buyer for this city (PLAN 5.2 table). Hero lede. */
      angle: copy,
      /** Opening paragraphs. Must explain home watch on first use. Inline markdown. */
      intro: copy,
      /** (a) Real neighborhood and community names. */
      neighborhoods: z.array(z.string()).min(3),
      /** (b) Local housing fact, from research/MARKET-RESEARCH.md only. */
      housingFact: copy,
      /** Source line for the housing fact, e.g. "2020 Census". */
      housingFactSource: z.string().optional(),
      /** (c) Local risk profile. Markdown (paragraphs, lists). */
      riskProfile: copy,
      /** (d) Local logistics: utilities, gate access, distance. Markdown. */
      logistics: copy,
      /** (e) Who buys here. Markdown. Link the matching audience page. */
      whoBuys: copy,
      /** (f) A named local anchor (lake, employer, ISD, highway) used naturally. Markdown. */
      anchor: copy,
      /** Optional heading overrides for the uniqueness blocks (questions owners ask). */
      headings: z
        .object({
          neighborhoods: copy.optional(),
          housingFact: copy.optional(),
          riskProfile: copy.optional(),
          logistics: copy.optional(),
          whoBuys: copy.optional(),
          anchor: copy.optional(),
        })
        .default({}),
      /** At least 2 city-specific questions. */
      cityFaqs: z.array(faq).min(2),
      /** The 2 geographically nearest location slugs. */
      nearby: z.array(slug).length(2),
      /** The 2 most relevant audience slugs. */
      audiences: z.array(slug).length(2),
      /** 2 relevant guide slugs. */
      guides: z.array(slug).length(2),
      /** Internal note only. Never rendered. */
      competitorPresent: z.string().optional(),
      /** Embed the compact consult form (top 6 locations, PLAN 7.3). */
      showCompactForm: z.boolean().default(false),
      image: imageWithAlt(image).optional(),
    }),
});

const audiences = defineCollection({
  loader: glob({ base: './src/content/audiences', pattern: '**/[^_]*.mdx' }),
  schema: ({ image }) =>
    z.object({
      slug,
      published: z.boolean().default(true),
      /** Short name for tags and lists, e.g. "Second-home owners". */
      name: z.string(),
      title: copy,
      description: copy,
      h1: copy,
      primaryKeyword: z.string(),
      /** Hero lede, one or two sentences. */
      lede: copy,
      /** Card / tag text on hubs and grids, one sentence. */
      summary: copy,
      /** Location slugs to link (PLAN 5.3 "Links:"). */
      locations: z.array(slug).default([]),
      guides: z.array(slug).default([]),
      /** Extra related links: any internal path. */
      related: z.array(z.object({ href: z.string(), label: z.string() })).default([]),
      faqs: z.array(faq).default([]),
      showCompactForm: z.boolean().default(false),
      image: imageWithAlt(image).optional(),
    }),
});

const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '**/[^_]*.mdx' }),
  schema: ({ image }) =>
    z.object({
      slug,
      published: z.boolean().default(true),
      number: z.string().regex(/^G([1-9]|1[0-8])$/, 'G1 to G18'),
      title: copy,
      description: copy,
      h1: copy,
      primaryKeyword: z.string(),
      /** Short summary for hub lists, one or two sentences. */
      summary: copy,
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      /** The one primary conversion target (PLAN 5.4). */
      primaryCta: z.enum(['pillar', 'pricing', 'checklist']),
      related: z
        .object({
          guides: z.array(slug).default([]),
          audiences: z.array(slug).default([]),
          locations: z.array(slug).default([]),
          pages: z.array(z.object({ href: z.string(), label: z.string() })).default([]),
        })
        .default({ guides: [], audiences: [], locations: [], pages: [] }),
      faqs: z.array(faq).default([]),
      image: imageWithAlt(image).optional(),
    }),
});

export const collections = { locations, audiences, guides };
