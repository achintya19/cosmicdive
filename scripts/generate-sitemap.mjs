import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultRootDir = path.resolve(__dirname, '..');

const DEFAULT_SITE_URL = 'https://cosmicdive.com';

const IGNORED_DIRS = new Set([
  'dist',
  'node_modules',
  'public',
  'src',
  'scripts',
]);

const LIVE_DAILY_ROUTES = new Set([
  '/',
  '/sky-tonight/',
  '/iss-live/',
  '/moon-phase/',
  '/missions/',
]);

const HIGH_PRIORITY_ROUTES = new Set([
  '/explore/',
  '/missions/',
  '/sky-tonight/',
  '/star-map/',
  '/iss-live/',
  '/moon-phase/',
  '/solar-system-3d/',
]);

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeSiteUrl(siteUrl) {
  const raw = (
    siteUrl ||
    process.env.SITE_URL ||
    process.env.VITE_SITE_URL ||
    DEFAULT_SITE_URL
  ).trim();
  return raw.replace(/\/+$/, '') || DEFAULT_SITE_URL;
}

/**
 * Recursively discovers all HTML page routes (index.html files) across the site.
 * Automatically picks up any newly added top-level or nested pages.
 */
export function discoverPageEntries(rootDir = defaultRootDir) {
  const entries = [];

  function walk(currentDir, relSegments) {
    const indexFile = path.join(currentDir, 'index.html');
    if (fs.existsSync(indexFile)) {
      const stat = fs.statSync(indexFile);
      const routePath =
        relSegments.length === 0 ? '/' : `/${relSegments.join('/')}/`;
      entries.push({
        routePath,
        filePath: indexFile,
        lastmod: stat.mtime.toISOString().slice(0, 10),
        depth: relSegments.length,
      });
    }

    const dirEntries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of dirEntries) {
      if (!entry.isDirectory()) continue;
      if (entry.name.startsWith('.')) continue;
      if (relSegments.length === 0 && IGNORED_DIRS.has(entry.name)) continue;
      walk(path.join(currentDir, entry.name), [...relSegments, entry.name]);
    }
  }

  walk(rootDir, []);

  entries.sort((a, b) => {
    if (a.routePath === '/') return -1;
    if (b.routePath === '/') return 1;
    if (a.depth !== b.depth) return a.depth - b.depth;
    return a.routePath.localeCompare(b.routePath);
  });

  return entries;
}

function resolveChangeFreq(entry) {
  if (LIVE_DAILY_ROUTES.has(entry.routePath)) return 'daily';
  if (entry.depth <= 1) return 'weekly';
  return 'monthly';
}

function resolvePriority(entry) {
  if (entry.routePath === '/') return '1.0';
  if (HIGH_PRIORITY_ROUTES.has(entry.routePath)) return '0.9';
  if (entry.depth <= 1) return '0.8';
  return '0.7';
}

export function buildSitemapXml(rootDir = defaultRootDir, siteUrl) {
  const origin = normalizeSiteUrl(siteUrl);
  const entries = discoverPageEntries(rootDir);

  const urlNodes = entries.map((entry) => {
    const loc = escapeXml(`${origin}${entry.routePath}`);
    const changefreq = resolveChangeFreq(entry);
    const priority = resolvePriority(entry);
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${entry.lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlNodes,
    '</urlset>',
    '',
  ].join('\n');

  return { xml, count: entries.length };
}

export function writeSitemap({
  rootDir = defaultRootDir,
  outFiles = [path.join(rootDir, 'public', 'sitemap.xml')],
  siteUrl,
} = {}) {
  const { xml, count } = buildSitemapXml(rootDir, siteUrl);
  for (const outFile of outFiles) {
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, xml, 'utf8');
  }
  return { xml, count };
}

const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const { count } = writeSitemap();
  console.log(`Generated public/sitemap.xml with ${count} URLs.`);
}
