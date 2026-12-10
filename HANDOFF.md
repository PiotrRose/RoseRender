# HANDOFF — Rose Render, prototyp v0.1

Stan na 9 grudnia 2026 r. Przygotowane przez Claude’a dla Piotra Różyckiego.

## Co to jest

Nowa implementacja strony w Astro (zamiast poprzedniego HTML + Worker w ChatGPT Sites).
Kierunek wizualny: synteza inspiracji wskazanych przez Piotra (duży hero z typografią
„plakatową”, przesuwający się pasek narzędzi, wyróżniona realizacja, numerowane sekcje,
pełnoekranowe menu na telefonie) z kolorystyką logo i układem galerii w stylu ArtStation.
Żaden szablon nie został skopiowany.

## Co działa

- Strony: główna, Work (siatka + filtry), 6 stron realizacji, About, Contact, 404 — w EN i PL.
- Osobne adresy językowe (`/work/...` i `/pl/work/...`), przełącznik języka na każdej stronie,
  `hreflang`, canonical, Open Graph, sitemap.xml, robots.txt, dane strukturalne (Person + marka).
- Cała treść jest w HTML z buildu (działa bez JavaScriptu; JS tylko filtruje, otwiera menu i animuje).
- Strona realizacji: boczny opis (przyklejony na desktopie), długa galeria w sekcjach
  Overview / Details / Behind the scenes, dowolna liczba materiałów i proporcji,
  obsługa obrazów, wideo (mp4/webm) i embedów (YouTube/Vimeo), poprzedni/następny projekt.
- Responsywność (telefon, tablet, desktop), widoczny fokus klawiatury, link „przejdź do treści”,
  animacje wyłączane przy `prefers-reduced-motion`.
- Statusy `draft` / `published` działają na etapie buildu (draft nie trafia do `dist/` ani do sitemap).
- Tryb „w budowie” (`npm run build:maintenance`): w `dist/` jest tylko ekran coming soon
  (EN, PL przez `/?lang=pl`), każdy adres pokazuje ten ekran.
- Fonty (Barlow Condensed, DM Sans) są lokalne, bez Google Fonts.

## Efekty przewijania i kursor

- `src/scripts/scroll.ts` steruje zmiennymi CSS przy przewijaniu:
  - nagłówek: na stronie głównej przezroczysty i większy, po przewinięciu kompaktowy z tłem;
    chowa się przy przewijaniu w dół i wraca przy przewijaniu w górę (na wszystkich stronach),
  - hero: obraz/showreel w ramce rośnie do pełnego ekranu, napis ROSE / RENDER rozjeżdża się
    i znika, na końcu pojawia się podpis „Showreel” (zmienna `--p` 0→1),
  - paralaksa obrazów w kartach (`data-parallax`), wyłączona dla placeholderów,
  - pasek narzędzi lekko się pochyla zależnie od prędkości przewijania.
- Przy `prefers-reduced-motion` ruch jest wyłączony, hero jest zwykłą sekcją.
- Obraz hero: w `src/views/Home.astro` w `.hero-frame` zamień placeholder na `<Media src="/hero.jpg" ...>`
  albo na `<video autoplay muted loop playsinline>` ze showreelem.
- `src/scripts/cursor.ts`: kropka + pierścień, tylko dla myszy. Etykiety ustawia atrybut
  `data-cursor="Tekst"` (np. „View”/„Zobacz” na kartach prac).
- Poprzednia wersja z obiektem 3D (three.js) jest w historii gita (commit „Interaktywny obiekt 3D…”).

## Indeksowanie (Google)

Domyślnie build dodaje `X-Robots-Tag: noindex` (plik `dist/_headers`) i `robots.txt` z `Disallow: /`,
żeby prototyp pod adresem `*.workers.dev` nie trafił do Google. Gdy strona będzie oficjalnie
pod roserender.com, ustaw zmienną buildu `INDEXING=true`.

## Materiały z poprzedniej strony (10.12.2026)

Z `D:\PROJEKTY\FIRMA\Web` dodano: film w hero (`public/video/hero*.mp4`, z `BG_videos/1sekwencja.mp4`,
bez dźwięku, skompresowany), 8 realizacji z miniaturami i galeriami (`public/projects/<slug>/`),
filmy Priest Simulator i timelapse pokoju (Vampire Clans) oraz portret na stronie About.
Tytuły realizacji wzięto z nazw plików; opisy, rola, rok, klient i narzędzia są do uzupełnienia.

## Co jest placeholderem (do uzupełnienia przez Piotra)

- **Wszystkie obrazy** (oznaczone czerwoną etykietą PLACEHOLDER) i render/wideo w hero.
- **Sześć „projektów”** to przykładowe obszary z briefu, nie prawdziwe realizacje.
- Teksty oznaczone `[DRAFT]` / `[SZKIC]` / `[PLACEHOLDER]` (hero, About, dyscypliny, opisy).
- Rola, klient, rok, narzędzia i credits każdej realizacji.
- Publiczny e-mail kontaktowy (`src/data/site.ts`) i linki do profili (ArtStation itd.).
- Zdjęcie/portret na stronie About.

## Jak dodać realizację

1. Wrzuć obrazy do `public/projects/<slug>/` (np. `public/projects/forest-temple/01.jpg`).
   Zalecane: JPG/WebP, dłuższy bok 2400–3000 px, do ~500 KB.
2. W `src/data/projects.ts` dodaj wpis do `allProjects` (zamiast `demo(...)` wpisz pełny obiekt):

```ts
{
  slug: 'forest-temple',
  category: 'games',            // 3d | games | mapping | graphic
  title: { en: 'Forest Temple', pl: 'Leśna świątynia' },
  summary: { en: '...', pl: '...' },
  description: { en: '...', pl: '...' },
  role: { en: 'Environment art, lighting', pl: 'Środowisko, oświetlenie' },
  year: 2025,
  client: 'Nazwa klienta albo null',
  tools: ['Blender', 'Unreal Engine'],
  cover: { src: '/projects/forest-temple/cover.jpg', width: 1600, height: 1000,
           alt: { en: '...', pl: '...' } },
  media: [
    { type: 'image', src: '/projects/forest-temple/01.jpg', width: 2560, height: 1440,
      section: 'overview', alt: { en: '...', pl: '...' }, caption: { en: '...', pl: '...' } },
    { type: 'embed', src: 'https://player.vimeo.com/video/123', width: 1920, height: 1080,
      section: 'overview', alt: { en: 'Flythrough', pl: 'Przelot' } },
  ],
  credits: [{ name: 'Studio X', role: { en: 'Game developer', pl: 'Producent gry' } }],
  status: 'draft',              // zmień na 'published', gdy gotowe
  order: 1,                     // kolejność na liście
  featured: true,               // opcjonalnie: wyróżniona na stronie głównej
}
```

3. `npm run build:preview` pokaże też drafty; `npm run build && npm test` — wersja publiczna.

Kolejność = pole `order`. Miniatura = `cover`. Wymiary (`width`/`height`) to wymiary pliku —
strona nie „skacze” przy ładowaniu. Duże filmy hostuj na Vimeo/YouTube (embed), nie w repo.

## Wdrożenie — zalecane: GitHub + Cloudflare (za darmo)

Cloudflare tworzy teraz nowe projekty jako Workers ze statycznymi plikami. Konfiguracja jest
w `wrangler.jsonc` (pliki z `dist/`, strona 404 z `404.html`). W kreatorze: Build command
`npm run build`, Deploy command `npx wrangler deploy`, a w Advanced settings → Build variables
`NODE_VERSION=22` i `MAINTENANCE=true`. Poniżej opis dla starszego kreatora Pages (działa analogicznie).

1. Repozytorium na GitHubie z tym projektem.
2. Cloudflare Pages → Create project → Connect to Git → wybierz repo.
   - Build command: `npm run build`
   - Output directory: `dist`
   - Zmienna środowiskowa `NODE_VERSION` = `22`
3. **Na czas prac**: w ustawieniach produkcji dodaj zmienną `MAINTENANCE` = `true`.
   Domena pokaże wtedy tylko ekran „w budowie”. Pełne portfolio widać na adresach podglądu
   gałęzi (np. `dev.<projekt>.pages.dev`) — do zabezpieczenia hasłem/kontem przez
   **Cloudflare Access** (darmowe do 50 osób), żeby nie były publiczne.
4. **Odsłonięcie portfolio**: usuń zmienną `MAINTENANCE` i zrób ponowny deploy — tylko po decyzji Piotra.
5. **Domena roserender.com** (OVH): w Cloudflare Pages → Custom domains → dodaj `roserender.com`
   (i ewentualnie `www`), potem ustaw w OVH rekordy, które Cloudflare wskaże.
   **Nie usuwać rekordów poczty (MX, SPF, DKIM).** Przed zmianą DNS sprawdzić bieżącą strefę.

### Alternatywa: zostać przy ChatGPT Sites

Wynik `dist/` to zwykła strona statyczna, więc pasuje do wariantu A z briefu
(`.openai/hosting.json` z `"static": { "directory": "dist" }` i dotychczasowym `project_id`).
Uwaga: wariant statyczny nie ma serwerowej ochrony `/preview/` z poprzedniej wersji —
w trybie „w budowie” należy publikować build `MAINTENANCE=true`, a pełne portfolio
trzymać w podglądzie chronionym przez platformę.

## Testy wykonane (9.12.2026)

- `npm run build` — OK, 23 strony.
- `npm test` — OK: 22 strony HTML, brak zepsutych linków, obrazy mają wymiary i alt,
  każda strona ma wersję PL i hreflang, sitemap bez 404/coming-soon.
- `npm run build:maintenance` + `npm test` — OK, w `dist/` tylko ekran „w budowie”.
- Zrzuty ekranu w Chrome (desktop 1440 px i telefon 390 px): strona główna, realizacja, About.

### Czego nie sprawdzono

- Wdrożenia na Cloudflare Pages / Sites i zachowania domeny (brak dostępu).
- Cloudflare Access dla podglądu.
- Wyglądu z prawdziwymi renderami i filmami.
- Audytu dostępności czytnikiem ekranu i testów na Safari/iOS.
