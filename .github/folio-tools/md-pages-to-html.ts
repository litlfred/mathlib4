#!/usr/bin/env bun
/**
 * md-pages-to-html — turn the Jekyll-style `index.md` pages a platform page
 * writer leaves under a site directory (the bibliography: folio-assistant-core
 * bibliography-page.ts) into `index.html`, since this site is published as
 * static files with no Jekyll pass. The front matter's `title` becomes the
 * page title; the body is Markdown with raw HTML, rendered as written. The
 * rail step that runs after the build gives every page the site's chrome.
 *
 *   bun run .github/folio-tools/md-pages-to-html.ts <dir>
 */
import { readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const STYLE = `body{font:16px/1.55 system-ui,sans-serif;max-width:52rem;margin:0 auto;padding:1rem 1.25rem;color:#1f2328;background:#fff}
a{color:#0969da}code{font-size:.9em}dl.fa-bib-fields{display:grid;grid-template-columns:max-content 1fr;gap:.25rem 1rem}dt{font-weight:600}
@media (prefers-color-scheme:dark){body{color:#e6edf3;background:#0d1117}a{color:#58a6ff}}
html[data-theme=dark] body{color:#e6edf3;background:#0d1117}html[data-theme=light] body{color:#1f2328;background:#fff}`;

async function convert(dir: string): Promise<number> {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) n += await convert(p);
    else if (e.name === "index.md") {
      const src = readFileSync(p, "utf-8");
      const fm = /^---\n([\s\S]*?)\n---\n/.exec(src);
      const title = fm ? (/^title:\s*"?(.*?)"?\s*$/m.exec(fm[1]!)?.[1] ?? "") : "";
      const body = fm ? src.slice(fm[0].length) : src;
      const html = String(await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(body));
      writeFileSync(join(dir, "index.html"), `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><style>${STYLE}</style></head>\n<body>\n<main>\n${html}</main>\n</body></html>\n`);
      rmSync(p);
      n++;
    }
  }
  return n;
}

const dir = process.argv[2];
if (!dir) {
  console.error("usage: md-pages-to-html.ts <dir>");
  process.exit(2);
}
console.log(`md-pages-to-html: ${await convert(dir)} page(s) under ${dir}`);
