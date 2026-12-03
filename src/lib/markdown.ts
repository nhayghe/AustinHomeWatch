/**
 * A deliberately small markdown renderer for frontmatter strings (location
 * blocks, FAQ answers, summaries). Supports: paragraphs (blank line), "- "
 * bullet lists, "1. " numbered lists, **bold**, *italic*, [label](/internal/path/) and
 * [label](https://external). Internal links go through href(): a link to a
 * page that does not exist yet renders as its plain label.
 *
 * toPlainText() produces exactly the visible text of the rendered HTML, which
 * is what FAQPage schema uses so schema and page never drift.
 */
import { href } from './links';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** "1. " at the start of a line: a numbered list item. */
const ORDERED = /^\d+\. /;

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function renderInline(md: string): string {
  let out = escapeHtml(md.trim());
  out = out.replace(LINK, (_m, label: string, target: string) => {
    const resolved = href(target.replace(/&amp;/g, '&'));
    if (!resolved) return label;
    const external = /^https?:/.test(resolved);
    return external
      ? `<a href="${escapeHtml(resolved)}" rel="noopener">${label}</a>`
      : `<a href="${escapeHtml(resolved)}">${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>');
  return out;
}

export function renderBlocks(md: string): string {
  return md
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length && lines.every((l) => /^[-*] /.test(l))) {
        return `<ul>${lines.map((l) => `<li>${renderInline(l.slice(2))}</li>`).join('')}</ul>`;
      }
      if (lines.length && lines.every((l) => ORDERED.test(l))) {
        return `<ol>${lines.map((l) => `<li>${renderInline(l.replace(ORDERED, ''))}</li>`).join('')}</ol>`;
      }
      return `<p>${renderInline(lines.join(' '))}</p>`;
    })
    .join('\n');
}

export function toPlainText(md: string): string {
  return md
    .replace(LINK, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1$2')
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      // Mirror renderBlocks: list markers vanish only when the whole block is a list.
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.every((l) => /^[-*] /.test(l))) return lines.map((l) => l.slice(2)).join(' ');
      if (lines.every((l) => ORDERED.test(l))) return lines.map((l) => l.replace(ORDERED, '')).join(' ');
      return lines.join(' ');
    })
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}
