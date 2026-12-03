#!/usr/bin/env node
/**
 * check:copy: copy lint over built HTML (visible text, title, meta, alt,
 * aria-label and JSON-LD). Fails on:
 *   - em dash (U+2014)
 *   - "homewatch" as one word (except "Homewatch CareGivers"; URLs ignored)
 *   - banned words (CONVENTIONS section 2); "luxury" allowed only on
 *     /home-watch/ and /home-watch/pricing/ (quoting the search term)
 *   - exclamation points inside <p> body paragraphs
 *   - more than one "peace of mind" per page
 *   - any phone-number pattern (the configured BUSINESS_PHONE is allowed)
 *   - AggregateRating or Review schema types
 * Prints (does not fail) every occurrence of claim words with page and
 * context into .reports/claims-review.txt for a human read.
 */
import { decode, isRedirectStub, jsonLdBlocks, metaContent, pages, requireDist, stripTags, title, visibleText, writeReport } from './lib/html.mjs';

requireDist();

const BANNED = ['synergy', 'leverage', 'solutions', 'ecosystem', 'premier', 'bespoke', 'passionate', 'seamless', 'world-class', 'hassle-free', 'luxury'];
const LUXURY_OK = new Set(['/home-watch/', '/home-watch/pricing/']);
const CLAIM_WORDS = ['insured', 'insurance', 'bonded', 'bonding', 'accredited', 'accreditation', 'licensed', 'certified', 'guarantee', 'years', 'clients', 'trusted'];
const PHONE = /(?:\+?1[\s.-]?)?\(?\b[2-9]\d{2}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g;
const allowedPhone = (process.env.BUSINESS_PHONE ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');

const failures = [];
const claims = [];
const fail = (route, rule, context) => failures.push({ route, rule, context });

function context(text, index, length) {
  const start = Math.max(0, index - 40);
  return text.slice(start, index + length + 40).replace(/\s+/g, ' ');
}

for (const page of pages()) {
  if (isRedirectStub(page.html)) continue;
  const { route, html } = page;

  const attrs = [...html.matchAll(/\s(?:alt|aria-label|title)="([^"]*)"/gi)].map((m) => decode(m[1]));
  const metas = [
    metaContent(html, 'name', 'description'),
    metaContent(html, 'property', 'og:title'),
    metaContent(html, 'property', 'og:description'),
    metaContent(html, 'property', 'og:image:alt'),
    metaContent(html, 'name', 'twitter:title'),
    metaContent(html, 'name', 'twitter:description'),
  ].filter(Boolean);
  const ld = jsonLdBlocks(html);
  const ldText = ld
    .map((raw) => {
      try {
        return JSON.stringify(JSON.parse(raw), (k, v) => (typeof v === 'string' && /^https?:\/\//.test(v) ? '' : v));
      } catch {
        return raw;
      }
    })
    .join(' ');
  const visible = visibleText(html);
  const corpus = [title(html), ...metas, ...attrs, visible, ldText].join(' \n ');

  // Em dash
  for (const m of corpus.matchAll(/—/g)) fail(route, 'em dash', context(corpus, m.index, 1));

  // homewatch one word (ignore the senior-care brand, URLs and paths)
  const noUrls = corpus.replace(/https?:\/\/\S+/g, ' ').replace(/(?:^|\s)\/[\w\-/.]+/g, ' ');
  for (const m of noUrls.matchAll(/homewatch(?!\s+care\s*givers)/gi)) fail(route, '"homewatch" as one word', context(noUrls, m.index, 9));

  // Banned words
  for (const word of BANNED) {
    if (word === 'luxury' && LUXURY_OK.has(route)) continue;
    const re = new RegExp(`\\b${word.replace('-', '[- ]')}\\b`, 'gi');
    for (const m of corpus.matchAll(re)) fail(route, `banned word "${word}"`, context(corpus, m.index, word.length));
  }

  // Exclamation points in body paragraphs
  const body = html.replace(/<head[\s\S]*?<\/head>/i, '').replace(/<script[\s\S]*?<\/script>/gi, '');
  for (const p of body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripTags(p[1]);
    if (text.includes('!')) fail(route, 'exclamation point in a paragraph', text.slice(0, 100));
  }

  // Peace of mind at most once
  const pom = (visible.match(/peace of mind/gi) ?? []).length;
  if (pom > 1) fail(route, `"peace of mind" used ${pom} times`, '');

  // Phone numbers (visible text, attributes, schema, and tel: links)
  const phoneCorpus = `${corpus} ${[...html.matchAll(/href="tel:([^"]*)"/gi)].map((m) => m[1]).join(' ')}`;
  for (const m of phoneCorpus.matchAll(PHONE)) {
    const digits = m[0].replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    if (allowedPhone && digits === allowedPhone) continue;
    fail(route, 'phone number pattern', context(phoneCorpus, m.index, m[0].length));
  }
  for (const m of html.matchAll(/href="tel:([^"]*)"/gi)) {
    const digits = m[1].replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    if (!allowedPhone || digits !== allowedPhone) fail(route, 'tel: link without a configured BUSINESS_PHONE', m[1]);
  }

  // Review / rating schema
  for (const raw of ld) {
    if (/"@type"\s*:\s*"(AggregateRating|Review)"/.test(raw) || /"(aggregateRating|review)"\s*:/.test(raw)) {
      fail(route, 'review or rating schema', raw.slice(0, 120));
    }
  }

  // Claims review (report only)
  const claimCorpus = [title(html), ...metas, ...attrs, visible].join(' \n ');
  for (const word of CLAIM_WORDS) {
    const re = new RegExp(`\\b${word}\\b`, 'gi');
    for (const m of claimCorpus.matchAll(re)) claims.push(`${route}  [${word}]  ...${context(claimCorpus, m.index, word.length)}...`);
  }
}

const header = `Claims review: every occurrence of ${CLAIM_WORDS.join(', ')}.\nRead each one by hand against CONVENTIONS section 1. Generated ${new Date().toISOString()}.\n\n`;
writeReport('claims-review.txt', header + (claims.length ? claims.join('\n') : '(none)') + '\n');

if (failures.length) {
  console.error(`check:copy FAILED with ${failures.length} problem(s):\n`);
  for (const f of failures) console.error(`  ${f.route}  ${f.rule}${f.context ? `\n      ${f.context}` : ''}`);
  console.error(`\nClaims for review: ${claims.length} (see .reports/claims-review.txt)`);
  process.exit(1);
}
console.log(`check:copy passed. ${claims.length} claim-word occurrence(s) listed in .reports/claims-review.txt for review.`);
