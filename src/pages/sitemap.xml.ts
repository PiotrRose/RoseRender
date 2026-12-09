// Sitemap tylko z opublikowanych adresów (drafty są wykluczone w data/projects.ts).
import type { APIRoute } from 'astro';
import { languages, url } from '../data/i18n';
import { projects } from '../data/projects';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://roserender.com');
  const paths = ['/', '/work/', '/about/', '/contact/', ...projects.filter((p) => p.status === 'published').map((p) => `/work/${p.slug}/`)];
  const entries = paths
    .map((path) => {
      const links = languages
        .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${new URL(url(l, path), base).href}"/>`)
        .join('');
      return languages.map((l) => `<url><loc>${new URL(url(l, path), base).href}</loc>${links}</url>`).join('\n');
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
