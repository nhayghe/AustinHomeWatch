#!/usr/bin/env node
/**
 * check:schema: parses every JSON-LD block in dist/. Fails on invalid JSON,
 * missing @context/@type, missing required properties per type, and FAQ
 * schema text that does not appear in the page's visible text.
 *
 * Required (top-level nodes and @graph members):
 *   LocalBusiness: name, url, areaServed
 *   Service:       name, provider, and areaServed or serviceType
 *   FAQPage:       mainEntity[] of Question { name, acceptedAnswer.text }
 *   BreadcrumbList: itemListElement[] with position 1..n and absolute item URLs
 *   Article:       headline (in visible text), author.name, datePublished,
 *                  dateModified, image, publisher.logo, mainEntityOfPage
 *   AboutPage / ContactPage / CollectionPage: name, absolute url, ItemList shape
 *   Offer (anywhere): price, priceCurrency
 */
import { isRedirectStub, jsonLdBlocks, pages, requireDist, visibleText } from './lib/html.mjs';

requireDist();

const failures = [];
let blocks = 0;
const counts = {};
const fail = (route, msg) => failures.push(`${route}  ${msg}`);
const norm = (s) => String(s).replace(/\s+/g, ' ').trim().toLowerCase();
const types = (node) => (Array.isArray(node['@type']) ? node['@type'] : [node['@type']]);
const isAbs = (u) => typeof u === 'string' && /^https:\/\/[^/]+\//.test(u);

function walkOffers(node, cb) {
  if (Array.isArray(node)) return node.forEach((n) => walkOffers(n, cb));
  if (node && typeof node === 'object') {
    if (types(node).includes('Offer')) cb(node);
    Object.values(node).forEach((v) => walkOffers(v, cb));
  }
}

function checkNode(route, node, visible) {
  if (!node['@type']) return fail(route, 'node without @type');
  for (const t of types(node)) {
    counts[t] = (counts[t] ?? 0) + 1;
    if (t === 'LocalBusiness' || t.endsWith('Business')) {
      for (const k of ['name', 'url', 'areaServed']) if (!node[k]) fail(route, `${t} missing ${k}`);
      if (node['@id'] && node.description && !node.logo?.url && !node.logo) fail(route, `${t} (full node) missing logo`);
      if (node.sameAs && !(Array.isArray(node.sameAs) && node.sameAs.every(isAbs))) fail(route, `${t} sameAs must be absolute https URLs`);
      for (const k of ['address', 'aggregateRating', 'review', 'award', 'hasCredential', 'memberOf'])
        if (node[k]) fail(route, `${t} must not have ${k}`);
    }
    if (t === 'Service') {
      if (!node.name) fail(route, 'Service missing name');
      if (!node.provider) fail(route, 'Service missing provider');
      if (!node.areaServed && !node.serviceType) fail(route, 'Service needs areaServed or serviceType');
    }
    if (t === 'FAQPage') {
      const items = node.mainEntity;
      if (!Array.isArray(items) || !items.length) fail(route, 'FAQPage missing mainEntity');
      else
        for (const q of items) {
          if (!types(q).includes('Question') || !q.name) fail(route, 'FAQPage item is not a Question with a name');
          const a = q.acceptedAnswer?.text;
          if (!a) fail(route, `FAQ question without acceptedAnswer.text: ${q.name}`);
          if (q.name && !visible.includes(norm(q.name))) fail(route, `FAQ question not in visible text: ${q.name}`);
          if (a && !visible.includes(norm(a))) fail(route, `FAQ answer not in visible text: ${String(a).slice(0, 70)}...`);
        }
    }
    if (t === 'BreadcrumbList') {
      const items = node.itemListElement;
      if (!Array.isArray(items) || !items.length) fail(route, 'BreadcrumbList missing itemListElement');
      else
        items.forEach((it, i) => {
          if (it.position !== i + 1) fail(route, `BreadcrumbList position ${it.position} at index ${i}`);
          if (!it.name) fail(route, 'BreadcrumbList item missing name');
          if (!isAbs(it.item)) fail(route, `BreadcrumbList item URL not absolute: ${it.item}`);
        });
    }
    if (t === 'Article') {
      for (const k of ['headline', 'author', 'datePublished', 'dateModified', 'image', 'publisher', 'mainEntityOfPage'])
        if (!node[k]) fail(route, `Article missing ${k}`);
      if (node.headline && String(node.headline).length > 110) fail(route, 'Article headline over 110 characters');
      if (node.author && !node.author.name) fail(route, 'Article author missing name');
      if (node.publisher && !node.publisher.logo?.url) fail(route, 'Article publisher missing logo.url');
      if (node.headline && !visible.includes(norm(node.headline))) fail(route, 'Article headline not in visible text');
    }
    if (t === 'WebSite') for (const k of ['name', 'url']) if (!node[k]) fail(route, `WebSite missing ${k}`);
    if (['AboutPage', 'ContactPage', 'CollectionPage'].includes(t)) {
      for (const k of ['name', 'url']) if (!node[k]) fail(route, `${t} missing ${k}`);
      if (!isAbs(node.url)) fail(route, `${t} url not absolute`);
      const list = node.mainEntity?.itemListElement;
      if (list) list.forEach((it, i) => {
        if (it.position !== i + 1 || !it.name || !isAbs(it.url)) fail(route, `${t} ItemList entry ${i + 1} is malformed`);
      });
    }
  }
  walkOffers(node, (offer) => {
    if (offer.price === undefined || offer.price === '') fail(route, 'Offer missing price');
    if (!offer.priceCurrency) fail(route, 'Offer missing priceCurrency');
  });
}

for (const { route, html } of pages()) {
  if (isRedirectStub(html)) continue;
  const visible = norm(visibleText(html));
  for (const raw of jsonLdBlocks(html)) {
    blocks++;
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      fail(route, `invalid JSON-LD: ${e.message}`);
      continue;
    }
    for (const node of Array.isArray(data) ? data : [data]) {
      if (!node['@context']) fail(route, 'JSON-LD block missing @context');
      if (Array.isArray(node['@graph'])) node['@graph'].forEach((n) => checkNode(route, n, visible));
      else checkNode(route, node, visible);
    }
  }
}

if (failures.length) {
  console.error(`check:schema FAILED with ${failures.length} problem(s):\n`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
const summary = Object.entries(counts)
  .map(([k, v]) => `${k} ${v}`)
  .join(', ');
console.log(`check:schema passed: ${blocks} JSON-LD block(s)${summary ? ` (${summary})` : ''}.`);
