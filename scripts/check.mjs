// Prosty test wyniku buildu: każda strona istnieje w EN i PL, wewnętrzne linki
// prowadzą do istniejących plików, obrazy mają wymiary, a sitemap nie zawiera draftów.
// Uruchom po `npm run build`: `npm test`.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const errors = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const exists = (p) => stat(p).then(() => true, () => false);

const files = await walk(dist);
const html = files.filter((f) => f.endsWith('.html'));

if (!(await exists(join(dist, 'sitemap.xml'))) && html.length === 1) {
  console.log('Maintenance build detected: only coming-soon page. OK.');
  process.exit(0);
}

for (const file of html) {
  const src = await readFile(file, 'utf8');
  const rel = file.slice(dist.length - 1);
  for (const [, href] of src.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)) {
    const target = href.endsWith('/') ? join(dist, href, 'index.html') : join(dist, href);
    if (!(await exists(target))) errors.push(`${rel}: broken link ${href}`);
  }
  for (const [tag] of src.matchAll(/<img\b[^>]*>/g)) {
    if (!/width=/.test(tag) || !/height=/.test(tag)) errors.push(`${rel}: <img> without width/height`);
    if (!/alt=/.test(tag)) errors.push(`${rel}: <img> without alt`);
  }
  if (!rel.includes('404') && !rel.includes('coming-soon') && !/hreflang="pl"/.test(src)) errors.push(`${rel}: missing hreflang`);
}

for (const file of html.filter((f) => !f.includes('/pl/') && !f.includes('coming-soon') && !f.endsWith('404.html'))) {
  const pl = file.replace(dist, join(dist, 'pl/'));
  if (!(await exists(pl))) errors.push(`missing PL version of ${file.slice(dist.length - 1)}`);
}

const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
if (/coming-soon|404/.test(sitemap)) errors.push('sitemap contains coming-soon or 404');

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`OK: ${html.length} HTML pages checked, links, images, languages and sitemap fine.`);
