# HANDOFF — Rose Render (portfolio Piotra Różyckiego)

Stan na 12 grudnia 2026 r. Dokument dla Piotra i dla agenta (Claude Code / Codex), który przejmuje projekt.

## Gdzie co jest

- Repo: `github.com/PiotrRose/RoseRender`, gałąź `main`.
- Hosting: Cloudflare Workers (projekt `roserender`), automatyczny deploy przy każdym pushu na `main`
  (Workers Builds: build `npm run build`, deploy `npx wrangler deploy`, zmienna `NODE_VERSION=22`).
- Podgląd: https://roserender.thorinpl21.workers.dev (ukryty przed Google: `noindex` + `robots.txt Disallow`).
- Docelowa domena: **roserender.com** (rejestrator i DNS: OVH). Obecnie pokazuje starą stronę z ChatGPT Sites.
- Poczta: `piotr@roserender.com` = przekierowanie OVH na Gmaila Piotra (MX OVH + SPF z `include:_spf.google.com`).

## Uruchomienie lokalnie

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # build do dist/
npm test               # scripts/check.mjs: linki, obrazy, języki, sitemap
npx wrangler dev       # podgląd z Workerem (przewijanie wideo, nagłówki)
```

Node 22. Unikać `npx astro check` (potrafi się zawiesić).

## Struktura

- `src/data/projects.ts` — wszystkie realizacje (kolejność `order`, `status: 'draft' | 'published'`, `featured`).
  W `role` / `year` / `client`: `null` = „do potwierdzenia”, `''` = wiersz ukryty.
  Media: `image` / `video` (`loop: true` = krótki klip w pętli, siatka 3 kolumn) / `embed` (YouTube nocookie, Vimeo).
- `src/data/i18n.ts` — wszystkie teksty EN/PL, kategorie, pasek usług (`marquee`), narzędzia, sekcja „Czym się zajmuję”.
- `src/data/site.ts` — e-mail i profile (ArtStation, LinkedIn, Instagram; ikony w `src/components/SocialIcons.astro`).
- `src/data/clients.ts` + `public/clients/` — logotypy „Współpracowałem z” (białe PNG).
- `src/data/sygnet.ts` — sygnet jako wektor (maska w hero).
- `src/scripts/scroll.ts` — efekty przewijania. Hero: kadr filmowy rośnie do pełnego ekranu, a z jego środka
  wychodzi obracająca się maska sygnetu (`<clipPath id="hero-clip">` w `src/views/Home.astro`).
- `worker/index.js` — mały Worker: obsługuje zapytania Range dla `.mp4` (bez niego filmów nie da się przewijać).
  Działa tylko dla `/video/*` i `/projects/*` (`run_worker_first` w `wrangler.jsonc`).
- `public/video/`, `public/projects/<slug>/` — media. **Limit Cloudflare: 25 MiB na plik.**
- `docs/POMYSLY.md` — odłożone pomysły (sekcja „Lab”: narzędzia GitHub, paczki Fab, kulisy pracy).

## Przepięcie na roserender.com — krok po kroku

Workers Custom Domain wymaga, żeby strefa DNS domeny była w Cloudflare. Plan: przenieść DNS z OVH do
Cloudflare (darmowy plan), domena zostaje zarejestrowana w OVH, poczta działa dalej.

1. **Spisz obecną strefę DNS w OVH** (Web Cloud → Domeny → roserender.com → Strefa DNS → Widok tekstowy) i zachowaj kopię.
   Najważniejsze: `MX 1 mx1.mail.ovh.net.`, `MX 5 mx2.mail.ovh.net.`, `MX 100 mx3.mail.ovh.net.`,
   `TXT @ "v=spf1 include:mx.ovh.com include:_spf.google.com ~all"` oraz ewentualne DKIM / autoconfig.
2. **Wyłącz DNSSEC w OVH** (ta sama strona domeny → „Wyłącz DNSSEC”) i odczekaj, aż status się zmieni.
   Bez tego zmiana serwerów DNS zepsuje domenę.
3. **Cloudflare → Add a domain → roserender.com → plan Free.** Cloudflare zaimportuje rekordy.
   Sprawdź, czy są wszystkie MX i TXT (SPF) z kroku 1; brakujące dopisz ręcznie.
   **Nie usuwaj rekordów poczty.** Rekordy MX/TXT zawsze „DNS only” (szara chmurka).
   Stare rekordy A strony ChatGPT (`162.159.143.30`, `172.66.3.26`) oraz TXT `_cf-custom-hostname`
   i `_openai-site-verification` można usunąć dopiero po kroku 6.
4. **OVH → Serwery DNS → Zmień serwery DNS** na dwa serwery `*.ns.cloudflare.com`, które poda Cloudflare.
   Propagacja: zwykle 1–24 h. W tym czasie poczta działa (MX są w obu strefach).
5. Gdy Cloudflare pokaże strefę jako **Active**: Workers & Pages → `roserender` → Settings → Domains & Routes →
   **Add → Custom domain** → `roserender.com`, potem drugi raz `www.roserender.com`.
   Cloudflare sam utworzy rekordy i certyfikat SSL. Jeśli kolidują ze starymi rekordami A, usuń stare.
6. **Włącz indeksowanie:** w ustawieniach builda (Settings → Build → Variables) dodaj `INDEXING=true`
   i zbuduj stronę ponownie („Retry build” w panelu Cloudflare albo dowolny nowy commit).
   Sprawdź `https://roserender.com/robots.txt` (ma być `Allow: /`) i brak nagłówka `X-Robots-Tag`.
7. **Test po przepięciu:** strona główna EN/PL, kilka realizacji, przewijanie filmu Time Gate,
   wysłanie maila na `piotr@roserender.com` z innej skrzynki i odpowiedź z Gmaila.
8. Opcjonalnie: przekierowanie `www → roserender.com` (Cloudflare → Rules → Redirect Rules)
   i zgłoszenie mapy strony w Google Search Console (`https://roserender.com/sitemap.xml`).
9. Stronę w ChatGPT Sites wyłączyć dopiero, gdy nowa działa na domenie.

## Zasady (ustalone z Piotrem)

- Nie usuwać rekordów poczty (MX, SPF, DKIM). Zmiany DNS tylko świadomie, z kopią strefy.
- Nie wymyślać klientów, dat ani nagród. W projektach zespołowych podawać dokładną rolę Piotra.
- Bez tokenów, haseł i plików `.env` w repo.
- Teksty piszemy w pierwszej osobie, „Rose Render” to podpis Piotra, nie „studio/pracownia”.
- Polska wersja: „zwiastuny” (nie „trailery”).
- Strona jest „otwarta na zlecenia”: kontakt bez narzucania budżetu.

## Do zrobienia / otwarte

- Showreel do obejrzenia (przycisk „Obejrzyj showreel”) — Piotr przygotuje film.
- Sekcja „Lab” (`docs/POMYSLY.md`) — gdy będą narzędzia/paczki/kulisy.
- Ewentualnie lepsze kadry Medic: Pacific War.
- Dwa rendery sci-fi (ekran dzień/noc) — nieprzypisane do projektu.
- Opinie klientów / leadów (brak).
