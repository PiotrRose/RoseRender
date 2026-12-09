# Rose Render — strona portfolio

Statyczna strona portfolio Rose Render (Piotr Różycki), zbudowana w [Astro](https://astro.build).
Angielski domyślnie (`/`), pełna wersja polska (`/pl/`).

## Wymagania

- Node.js 20 lub nowszy (testowane na Node 22)
- npm

## Uruchomienie lokalne

```bash
npm install
npm run dev          # podgląd z odświeżaniem: http://localhost:4321
```

## Build i testy

```bash
npm run build        # pełne portfolio -> dist/
npm test             # sprawdza linki, obrazy, wersje EN/PL, sitemap
npm run preview      # podgląd zbudowanej strony
```

Warianty buildu:

| Komenda | Wynik |
| --- | --- |
| `npm run build` | Pełne portfolio, tylko projekty ze statusem `published`. |
| `npm run build:preview` | Jak wyżej, ale także projekty `draft` (z żółtą etykietą, `noindex`). |
| `npm run build:maintenance` | Tylko publiczny ekran „Portfolio coming soon / Strona w budowie”. |

Komendy działają tak samo na Windows, macOS i Linux (zmienne ustawia `cross-env`).
Na Cloudflare Pages zmienne `MAINTENANCE` / `SHOW_DRAFTS` ustawia się w panelu.

Katalog wynikowy: **`dist/`**.

## Struktura

```
public/                 logo, ikony, (docelowo) obrazy projektów w public/projects/<slug>/
src/data/i18n.ts        teksty interfejsu EN/PL, kategorie, narzędzia, dyscypliny
src/data/projects.ts    lista realizacji (tytuły, opisy, galerie, status)
src/data/site.ts        e-mail kontaktowy i linki do profili
src/views/*.astro       widoki stron (wspólne dla EN i PL)
src/pages/              adresy URL (cienkie wrappery na widoki)
src/components/         nagłówek, stopka, karta projektu, siatka, media/placeholder
src/styles/global.css   cały wygląd (kolory z logo na górze pliku)
scripts/postbuild.mjs   tryb "w budowie" i porządkowanie 404
scripts/check.mjs       test wyniku buildu
```

Szczegóły (jak dodać projekt, tryb „w budowie”, wdrożenie) są w **HANDOFF.md**.
