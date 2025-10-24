# Twenty Mile — Reloop

A minimal Vite + React build that advances one sacred verse per refresh (144 total), loops with tiny mutations, and supports optional ambient audio.

## Local Dev
```bash
npm install
npm run dev
```
Open the printed localhost URL. Refresh to advance.

## Build
```bash
npm run build
npm run preview
```

## Deploy (Vercel)
- Import this repo in Vercel (Framework: **Vite**)
- Build command: `npm run build`
- Output dir: `dist`

## Squarespace Embed
```html
<iframe src="https://YOUR-VERCEL-URL" style="width:100%;height:100vh;border:none" allow="autoplay"></iframe>
```

## Notes
- Per-user progress stored in `localStorage` key `tmr_progress`.
- Tiny doctrinal drift per loop via synonym swaps.
- Respect `prefers-reduced-motion`.
