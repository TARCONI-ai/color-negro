import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/*
  Preview deploy on a GitHub Pages project URL (e.g. https://tarconi-ai.github.io/color-negro/).
  When PAGES_BASE is set (e.g. "/color-negro"), after the build:
  - root-relative URLs in HTML and CSS get the prefix,
  - every page gets <meta name="robots" content="noindex"> so this copy never competes with jaspervpl.com,
  - robots.txt disallows everything.
  Without PAGES_BASE the build is identical to the main site.
*/
const pagesBase = (process.env.PAGES_BASE || '').replace(/\/+$/, '');

function pagesPreview(base) {
  const rootUrl = (u) => u.startsWith('/') && !u.startsWith('//') && !u.startsWith(base + '/');
  const prefix = (u) => (rootUrl(u) ? base + u : u);
  const fixCss = (s) =>
    s.replace(/url\((['"]?)(\/[^'")]*)\1\)/g, (m, q, u) => `url(${q}${prefix(u)}${q})`);
  const fixHtml = (s) =>
    fixCss(
      s
        .replace(/\b(href|src|action|poster)="(\/[^"]*)"/g, (m, a, u) => `${a}="${prefix(u)}"`)
        .replace(/\bsrcset="([^"]*)"/g, (m, set) =>
          `srcset="${set.split(',').map((part) => part.replace(/^(\s*)(\S+)/, (x, sp, u) => sp + prefix(u))).join(',')}"`,
        ),
    ).replace(/<head>/, '<head><meta name="robots" content="noindex">');

  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) await walk(p);
      else if (p.endsWith('.html')) await writeFile(p, fixHtml(await readFile(p, 'utf8')));
      else if (p.endsWith('.css')) await writeFile(p, fixCss(await readFile(p, 'utf8')));
    }
  }

  return {
    name: 'pages-preview',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const out = fileURLToPath(dir);
        await walk(out);
        await writeFile(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
      },
    },
  };
}

export default defineConfig({
  site: 'https://jaspervpl.com',
  devToolbar: { enabled: false },
  integrations: [sitemap(), ...(pagesBase ? [pagesPreview(pagesBase)] : [])],
  // English at /, Spanish at /es/, Dutch at /nl/
  i18n: {
    locales: ['en', 'es', 'nl'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
