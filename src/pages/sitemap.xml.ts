import type { APIRoute } from 'astro';
import { site } from '../../site.config.mjs';
import { withBase } from '../lib/base.mjs';
import { stones, slugOf } from '../lib/stones';
import { months } from '../data/birthstones';

/**
 * Hand-rolled rather than an integration: one fewer dependency to keep in step
 * with Astro, and it lets sold stones stay in the index deliberately — their
 * pages are proof of trade and accumulate search value.
 */
const today = new Date().toISOString().slice(0, 10);

interface Entry {
  path: string;
  lastmod: string;
  priority: string;
  changefreq: string;
}

const entries: Entry[] = [
  { path: '/', lastmod: today, priority: '1.0', changefreq: 'weekly' },
  { path: '/collection', lastmod: today, priority: '0.9', changefreq: 'weekly' },
  { path: '/birthstones', lastmod: today, priority: '0.6', changefreq: 'monthly' },
  { path: '/about', lastmod: today, priority: '0.7', changefreq: 'monthly' },
  { path: '/how-to-buy', lastmod: today, priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', lastmod: today, priority: '0.6', changefreq: 'monthly' },
  ...months.map((month) => ({
    path: `/birthstones/${month.slug}`,
    lastmod: today,
    priority: '0.6',
    changefreq: 'monthly',
  })),
  ...stones.map((stone) => ({
    path: `/stone/${slugOf(stone)}`,
    lastmod: stone.dateAdded,
    // Available stones are the pages worth crawling first; sold ones stay indexed.
    priority: stone.status === 'sold' ? '0.4' : '0.8',
    changefreq: 'monthly',
  })),
];

export const GET: APIRoute = () => {
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((entry) =>
      [
        '  <url>',
        `    <loc>${new URL(withBase(entry.path), site.url).href}</loc>`,
        `    <lastmod>${entry.lastmod}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ].join('\n'),
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
