import type { APIRoute } from 'astro';

/**
 * robots.txt. Everything is crawlable. AI search and assistant crawlers are
 * named explicitly so their access is a stated decision, not an accident of
 * the wildcard rule. Noindex pages (thank-you, styleguide) are NOT disallowed
 * here on purpose: a crawler must be able to fetch them to see the noindex.
 */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'CCBot',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'Bytespider',
  'Amazonbot',
  'Diffbot',
  'AI2Bot',
  'cohere-ai',
  'DuckAssistBot',
  'MistralAI-User',
  'YouBot',
  'Google-CloudVertexBot',
  'anthropic-ai',
  'Timpibot',
  'Webzio-Extended',
  'img2dataset',
  'omgili',
  'PetalBot',
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap-index.xml', site).toString();
  const body = [
    '# Search engines and every other crawler: full access.',
    'User-agent: *',
    'Allow: /',
    '',
    '# AI search and assistant crawlers: full access, stated explicitly.',
    ...AI_CRAWLERS.map((ua) => `User-agent: ${ua}`),
    'Allow: /',
    '',
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
