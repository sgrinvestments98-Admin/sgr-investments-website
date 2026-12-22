# SGR Investments website

Static site built with [Astro](https://astro.build), based on the design review PDF (v1, 16 Nov 2026).

## Run locally
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live
- `src/data/site.ts` holds business details (ARN, licence numbers, phone, social links). Values in `[square brackets]` are still waiting on SGR.
- `src/components/` holds the shared header, footer, orange CTA band and page hero.
- Anything still unconfirmed is wrapped in `<span class="ph">`, which shows with a dashed orange outline so it can't slip through to launch unnoticed.
- Contact enquiries go to WhatsApp (+91 98404 67989) via a pre-filled wa.me link.

## Monthly market note
- Each note is a Markdown file in `src/content/market-notes/YYYY-MM.md` with `title`, `month`, `summary`, `published` and `dataAsOf` at the top.
- The newest file automatically becomes the feature on `/insights`, and each note gets its own page at `/insights/market-note/YYYY-MM`. Older notes stay listed under "Earlier notes".
- New notes are drafted on a branch and opened as a pull request, so the owner can read the Vercel preview and approve before anything goes live on the site.
