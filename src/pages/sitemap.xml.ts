import type { APIRoute } from 'astro';
import { site } from '../lib/site';

// One entry per page, so search engines find the talk and offer pages.
export const GET: APIRoute = ({ site: origin }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const paths = ['', 'speaking/', ...site.talks.map((t: any) => `speaking/${t.slug}/`), 'partnerships/', 'mentoring/', 'workshops/', 'learn/', 'gutfeel/', 'iceberg/'];
  const urls = paths.map((p) => `  <url><loc>${new URL(`${base}/${p}`, origin).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
