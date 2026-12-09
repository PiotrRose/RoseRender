// Po buildzie Astro. Gdy MAINTENANCE=true, w dist/ zostaje tylko publiczny ekran "w budowie"
// (+ logo, ikony i zasoby CSS/fonty). Pełne portfolio nie trafia wtedy na serwer wcale,
// więc nie da się go podejrzeć przez zgadywanie adresów.
import { cp, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const maintenance = process.env.MAINTENANCE === 'true';

// Dopóki strona nie jest oficjalnie odsłonięta, blokujemy indeksowanie (np. adres *.workers.dev).
// Po przepięciu domeny i decyzji o publikacji ustaw INDEXING=true.
const indexing = process.env.INDEXING === 'true';
if (!indexing) {
  await writeFile(join(dist, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n');
}

if (!maintenance) {
  if (!indexing) await writeFile(join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  // Cloudflare Pages szuka 404.html w najbliższym katalogu nadrzędnym: /pl/404.html obsłuży adresy /pl/*.
  await cp(join(dist, 'pl', '404', 'index.html'), join(dist, 'pl', '404.html'));
  await rm(join(dist, 'pl', '404'), { recursive: true, force: true });
  await rm(join(dist, 'coming-soon'), { recursive: true, force: true });
  console.log('[postbuild] Full portfolio build (MAINTENANCE != true).');
  process.exit(0);
}

const keep = new Set(['_headers', '_astro', 'logo.jpg', 'favicon.png', 'apple-touch-icon.png', 'mark.png', 'coming-soon']);
await cp(join(dist, 'coming-soon', 'index.html'), join(dist, 'index.html.tmp'));
for (const entry of await readdir(dist)) {
  if (!keep.has(entry) && entry !== 'index.html.tmp') await rm(join(dist, entry), { recursive: true, force: true });
}
await rm(join(dist, 'coming-soon'), { recursive: true, force: true });
await cp(join(dist, 'index.html.tmp'), join(dist, 'index.html'));
await rm(join(dist, 'index.html.tmp'));
// 404.html = ekran "w budowie", więc każdy inny adres też go pokazuje.
await cp(join(dist, 'index.html'), join(dist, '404.html'));
await writeFile(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log('[postbuild] MAINTENANCE=true: dist/ contains only the coming-soon page.');
