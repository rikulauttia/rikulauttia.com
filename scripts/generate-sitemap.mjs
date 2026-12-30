#!/usr/bin/env node

/**
 * Sitemap generator. lastmod comes from the content itself, never from the
 * build date, so a redeploy does not present old pages as new.
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const SITE_URL = 'https://rikulauttia.com';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));

const { updated } = readJson('src/content/profile.json');
const { articles } = readJson('src/content/writing.json');
const newestArticle = articles.map((a) => a.publishedDate).sort().at(-1);

const urls = [
  { path: '/', lastmod: updated },
  { path: '/writing', lastmod: newestArticle },
  ...articles.map((a) => ({ path: `/writing/${a.slug}`, lastmod: a.publishedDate })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, lastmod }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

writeFileSync(join(ROOT, 'public/sitemap.xml'), xml);
console.log(`Generated sitemap.xml with ${urls.length} URLs`);
