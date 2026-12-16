import type { APIRoute } from 'astro';

// Generated so it always points at the right domain (github.io now, howtospeakdata.com later).
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const notFound = new URL(`${base}/404`, site).pathname;
  const sitemap = new URL(`${base}/sitemap.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\nDisallow: ${notFound}\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
