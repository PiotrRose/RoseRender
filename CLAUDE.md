# Instrukcje dla agentów (Codex, Claude Code)

Projekt: portfolio Rose Render (Piotr Różycki), Astro + Cloudflare Workers.
**Zacznij od przeczytania `HANDOFF.md`** — tam jest struktura, komendy, zasady i plan przepięcia domeny.

- Rozmawiaj z Piotrem po polsku.
- Po zmianach: `npm run build && npm test`. Push na `main` = automatyczny deploy (1–2 min).
- Nie ruszaj rekordów poczty w DNS (MX, SPF, DKIM). Każdą zmianę DNS / domeny potwierdź z Piotrem.
- Nie wymyślaj klientów, dat ani ról. Bez sekretów w repo.
- Pliki w `public/` max 25 MiB (limit Cloudflare).
