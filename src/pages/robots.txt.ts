import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://roserender.com');
  return new Response(`User-agent: *\nAllow: /\nDisallow: /coming-soon/\n\nSitemap: ${new URL('/sitemap.xml', base).href}\n`);
};
