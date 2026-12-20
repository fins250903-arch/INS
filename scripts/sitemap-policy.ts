/**
 * Build-time sitemap rules. Imported from astro.config only (uses node:fs).
 * Keeps redirected URLs, retired Hiroshima pages, and blog posts whose
 * frontmatter canonical points elsewhere out of the sitemap, and stamps blog
 * URLs with the article date instead of the build clock. /aio/ uses the same
 * editorial date as shared pricing and FAQ copy.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { keywordLps } from '../src/data/keyword-lp.ts';
import { TOUYU_HOKEN_PUBLISHED } from '../src/data/touyu-hoken.ts';
import { SITE_CONTENT_UPDATED } from '../src/data/site.ts';
import { CHIIKI_REGIONS } from '../src/data/blog-chiiki.ts';
import { sameOriginPath } from '../src/lib/canonical-url.ts';
import { createMatcher, type RedirectRule } from '../workers/legacy-redirects/src/match';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_ORIGIN = 'https://insbs.net';
const APEX_HOST = 'insbs.net';

const redirectRules = (
  JSON.parse(readFileSync(path.join(ROOT, 'redirects.config.json'), 'utf8')) as {
    rules: RedirectRule[];
  }
).rules.filter((rule) => !rule.host);

const matchApexRedirect = createMatcher(redirectRules);

function isLegacyBlogSlugPage(pathname: string): boolean {
  // `/blog/{slug}/` is a redirect to `/blog/{region}/{slug}/`. Real posts have two segments.
  return /^\/blog\/[^/]+\/$/.test(pathname);
}

export function includeInSitemap(pageUrl: string): boolean {
  let pathname: string;
  try {
    pathname = new URL(pageUrl).pathname;
  } catch {
    return false;
  }

  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (normalizedPath === '/touyu-hoken/') return true;
  // Insurance pickup pages stay indexable. Okayama's other URLs are noindex
  // and dropped here; /okayama/touyu-hoken/ is a new page and stays in the sitemap.
  // Hiroshima uses the slug hiroshima because /hirosima/* still redirects home.
  if (/^\/[^/]+\/touyu-hoken\/$/.test(normalizedPath)) {
    if (/^\/(hokkaidou|hokkaido|okinawa)\//.test(normalizedPath)) return false;
    return true;
  }

  if (
    pathname.includes('/admin') ||
    pathname.includes('/thanks') ||
    pathname.includes('/compare') ||
    pathname.includes('/okayama') ||
    pathname.toLowerCase().includes('hirosima')
  ) {
    return false;
  }

  if (isLegacyBlogSlugPage(pathname)) return false;
  if (matchApexRedirect(APEX_HOST, pathname)) return false;
  if (canonicalizedAway.has(normalizeSitemapUrl(pageUrl))) return false;
  if (noindexBlogUrls.has(normalizeSitemapUrl(pageUrl))) return false;
  if (emptyChiikiUrls.has(normalizeSitemapUrl(pageUrl))) return false;
  return true;
}

function frontmatterValue(block: string, key: string): string | undefined {
  const matched = block.match(new RegExp(`^${key}:\\s*["']?([^\\n"']+)`, 'm'));
  return matched?.[1]?.trim();
}

function parseCategories(block: string): string[] {
  const inline = block.match(/^categories:\s*\[(.*)\]\s*$/m);
  if (inline) {
    return inline[1]
      .split(',')
      .map((item) => item.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  }
  const csv = block.match(/^categories:[ \t]+([^[\n].*)$/m);
  if (csv) {
    return csv[1]
      .split(',')
      .map((item) => item.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  }
  const listed = block.match(/^categories:\s*\n((?:[ \t]*-[ \t].*\n?)*)/m);
  if (!listed) return [];
  return listed[1]
    .split('\n')
    .map((line) => line.replace(/^[ \t]*-[ \t]*/, '').trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean);
}

function walkMarkdown(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdown(full, files);
      continue;
    }
    if (entry.isFile() && entry.name.endsWith('.md')) files.push(full);
  }
  return files;
}

function loadBlogLastmod(): Map<string, string> {
  const dates = new Map<string, string>();
  const root = path.join(ROOT, 'src/content/blog');
  for (const file of walkMarkdown(root)) {
    const raw = readFileSync(file, 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) continue;
    const block = frontmatter[1];
    if (frontmatterValue(block, 'draft') === 'true') continue;
    const region = frontmatterValue(block, 'region');
    const published = frontmatterValue(block, 'date')?.slice(0, 10);
    const updated = frontmatterValue(block, 'updatedDate')?.slice(0, 10);
    const stamp = updated && /^\d{4}-\d{2}-\d{2}$/.test(updated) ? updated : published;
    if (!region || !stamp || !/^\d{4}-\d{2}-\d{2}$/.test(stamp)) continue;
    const slug = path.basename(file, '.md');
    dates.set(`${SITE_ORIGIN}/blog/${region}/${slug}/`, stamp);
  }
  return dates;
}

const blogLastmod = loadBlogLastmod();

/** Blog URLs whose frontmatter canonical points at a different page. */
function loadCanonicalizedAway(): Set<string> {
  const excluded = new Set<string>();
  const root = path.join(ROOT, 'src/content/blog');
  for (const file of walkMarkdown(root)) {
    const raw = readFileSync(file, 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) continue;
    const block = frontmatter[1];
    if (frontmatterValue(block, 'draft') === 'true') continue;
    const region = frontmatterValue(block, 'region');
    const canonical = frontmatterValue(block, 'canonicalUrl') || frontmatterValue(block, 'canonical');
    if (!region || !canonical) continue;
    const self = `/blog/${region}/${path.basename(file, '.md')}/`;
    const target = sameOriginPath(canonical);
    const pointsElsewhere = target ? target !== self : true;
    if (pointsElsewhere) excluded.add(`${SITE_ORIGIN}${self}`);
  }
  return excluded;
}

const canonicalizedAway = loadCanonicalizedAway();

function loadNoindexBlogUrls(): Set<string> {
  const excluded = new Set<string>();
  const root = path.join(ROOT, 'src/content/blog');
  for (const file of walkMarkdown(root)) {
    const raw = readFileSync(file, 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) continue;
    const block = frontmatter[1];
    if (frontmatterValue(block, 'draft') === 'true') continue;
    if (!/^\s*noindex:\s*true\s*$/m.test(block)) continue;
    const region = frontmatterValue(block, 'region');
    if (!region) continue;
    excluded.add(`${SITE_ORIGIN}/blog/${region}/${path.basename(file, '.md')}/`);
  }
  return excluded;
}

function loadEmptyChiikiUrls(): Set<string> {
  const used = new Set<string>();
  const root = path.join(ROOT, 'src/content/blog');
  for (const file of walkMarkdown(root)) {
    const raw = readFileSync(file, 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatter) continue;
    const block = frontmatter[1];
    if (frontmatterValue(block, 'draft') === 'true') continue;
    for (const category of parseCategories(block)) used.add(category);
  }
  const excluded = new Set<string>();
  for (const region of CHIIKI_REGIONS) {
    if (!used.has(region.categoryLabel)) {
      excluded.add(`${SITE_ORIGIN}/blog/chiiki/${region.slug}/`);
    }
  }
  return excluded;
}

const noindexBlogUrls = loadNoindexBlogUrls();
const emptyChiikiUrls = loadEmptyChiikiUrls();

function landingPageUrls(): Set<string> {
  const urls = new Set<string>();
  const regions = [
    ...JSON.parse(readFileSync(path.join(ROOT, 'src/data/region-lp.json'), 'utf8')),
    ...JSON.parse(readFileSync(path.join(ROOT, 'src/data/region-lp-extra.json'), 'utf8'))
  ] as { slug: string }[];
  for (const region of regions) {
    urls.add(`${SITE_ORIGIN}/${region.slug}/`);
    for (const keyword of keywordLps) {
      urls.add(`${SITE_ORIGIN}/${region.slug}/${keyword.slug}/`);
    }
  }
  return urls;
}

const landingPages = landingPageUrls();
const AIO_SUMMARY_URL = `${SITE_ORIGIN}/aio/`;

function normalizeSitemapUrl(pageUrl: string): string {
  const url = new URL(pageUrl);
  const pathname = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
  return `${SITE_ORIGIN}${pathname}`;
}

export function sitemapLastmod(pageUrl: string): string | undefined {
  const normalized = normalizeSitemapUrl(pageUrl);
  const article = blogLastmod.get(normalized);
  if (article) return article;
  if (normalized === AIO_SUMMARY_URL) return SITE_CONTENT_UPDATED;
  if (normalized.endsWith('/touyu-hoken/')) return TOUYU_HOKEN_PUBLISHED;
  if (landingPages.has(normalized)) return SITE_CONTENT_UPDATED;
  return undefined;
}
