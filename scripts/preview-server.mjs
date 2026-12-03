#!/usr/bin/env node
/**
 * Zero-dependency static server for dist/, plus the form test webhook.
 *
 *   node scripts/preview-server.mjs [host] [port]      (default 127.0.0.1 4321)
 *
 * - Correct content types, directory index (/foo/ -> foo/index.html),
 *   301 from /foo to /foo/ when that directory exists, dist/404.html with 404.
 * - Brotli or gzip for text responses when the client accepts it (cached).
 * - POST /__test-webhook accepts application/x-www-form-urlencoded and
 *   application/json, appends each payload as one JSON line to
 *   .preview/webhook.log, then:
 *     form posts -> 303 to the `redirect` field (path only, same origin)
 *     JSON posts -> 200 {"ok":true}
 *   Set PUBLIC_FORM_TEST_MODE=true at build time so forms post here.
 *
 * Also importable: `startServer({ host, port, root })` returns the server.
 */
import { createServer } from 'node:http';
import { appendFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, gzipSync, constants as zc } from 'node:zlib';

const ROOT = resolve(fileURLToPath(import.meta.url), '..', '..');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.webmanifest': 'application/manifest+json',
};
const COMPRESSIBLE = /^(text\/|application\/(json|xml|manifest)|image\/svg)/;

export function startServer({ host = '127.0.0.1', port = 4321, root = join(ROOT, 'dist'), quiet = false } = {}) {
  const cache = new Map();
  const logFile = join(ROOT, '.preview', 'webhook.log');

  function send(req, res, status, file, extraHeaders = {}) {
    const type = TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream';
    const body = readFileSync(file);
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff', ...extraHeaders };
    const accept = String(req.headers['accept-encoding'] ?? '');
    if (COMPRESSIBLE.test(type) && body.length > 1024) {
      const enc = /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null;
      if (enc) {
        const key = `${file}:${enc}:${statSync(file).mtimeMs}`;
        let out = cache.get(key);
        if (!out) {
          out =
            enc === 'br'
              ? brotliCompressSync(body, { params: { [zc.BROTLI_PARAM_QUALITY]: 9 } })
              : gzipSync(body, { level: 9 });
          cache.set(key, out);
        }
        res.writeHead(status, { ...headers, 'Content-Encoding': enc, Vary: 'Accept-Encoding', 'Content-Length': out.length });
        return res.end(req.method === 'HEAD' ? undefined : out);
      }
    }
    res.writeHead(status, { ...headers, 'Content-Length': body.length });
    res.end(req.method === 'HEAD' ? undefined : body);
  }

  function notFound(req, res) {
    const page = join(root, '404.html');
    if (existsSync(page)) return send(req, res, 404, page);
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }

  function safeRedirect(value) {
    try {
      const u = new URL(String(value || '/'), 'http://local.invalid');
      return `${u.pathname}${u.search}`;
    } catch {
      return '/';
    }
  }

  function webhook(req, res) {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > 64 * 1024) req.destroy();
      else chunks.push(c);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      const type = String(req.headers['content-type'] ?? '');
      let payload = {};
      const isJson = type.includes('application/json');
      try {
        if (isJson) payload = JSON.parse(raw || '{}');
        else payload = Object.fromEntries(new URLSearchParams(raw));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: 'invalid body' }));
      }
      mkdirSync(join(ROOT, '.preview'), { recursive: true });
      appendFileSync(logFile, JSON.stringify({ receivedAt: new Date().toISOString(), contentType: type, payload }) + '\n');
      if (!quiet) console.log(`[webhook] ${payload.form_type ?? '?'} from ${payload.page ?? '?'}`);
      if (isJson) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true }));
      }
      res.writeHead(303, { Location: safeRedirect(payload.redirect) });
      res.end();
    });
  }

  const server = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://local.invalid');
    if (url.pathname === '/__test-webhook') {
      if (req.method === 'POST') return webhook(req, res);
      res.writeHead(405, { Allow: 'POST' });
      return res.end();
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end();
    }
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      return notFound(req, res);
    }
    const target = normalize(join(root, pathname));
    if (target !== root && !target.startsWith(root + sep)) return notFound(req, res);

    if (existsSync(target) && statSync(target).isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { Location: `${pathname}/${url.search}` });
        return res.end();
      }
      const index = join(target, 'index.html');
      return existsSync(index) ? send(req, res, 200, index) : notFound(req, res);
    }
    if (existsSync(target)) return send(req, res, 200, target);
    if (existsSync(`${target}.html`)) return send(req, res, 200, `${target}.html`);
    return notFound(req, res);
  });

  server.listen(port, host, () => {
    if (!quiet) console.log(`Serving ${root} at http://${host}:${server.address().port}/`);
  });
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const host = process.argv[2] ?? '127.0.0.1';
  const port = Number(process.argv[3] ?? 4321);
  if (!existsSync(join(ROOT, 'dist'))) {
    console.error('dist/ not found. Run `npm run build` first.');
    process.exit(1);
  }
  startServer({ host, port });
}
