# Syed Muneeb Ahmed — portfolio

A single-page portfolio built as an engineering document: hairline frames, blueprint cobalt, editorial
typography, and one accurate diagram per project. No fabricated terminal output, metrics or demos.

**Live:** https://syed-muneeb-ahmed-portfolio-jiyvtv.freebuff.site

## Stack

- React 19 + TypeScript, Vite 6
- Tailwind CSS 4 (design tokens in `src/index.css`)
- `lucide-react` for the four icons used
- No animation library: reveals and scroll progress are CSS plus a small IntersectionObserver hook

## Commands

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production bundle into dist/
npm run preview    # serve the built output
```

## Structure

```
src/
  components/           sections and the shared section header
  components/figures/   four hand-authored SVG diagrams
  data/profile.ts       identity, domain lists, principles
  lib/hooks.ts          reveal, scroll progress, active section
worker/index.js         static asset worker (SPA fallback to /)
deploy.manifest.json    Cloudflare Sites deployment manifest
tools/og.html           source for public/og.png (1200x630)
```

## Content rules

Project copy is limited to what the repositories and course records support. Where a link cannot be
public (coursework archives), the page says so. Where results cannot be reproduced from a public
repository, the limitations block says so. Do not add metrics, employers, certificates or demo links
that do not exist.

## Updating

1. Edit content in `src/data/profile.ts` and `src/components/Work.tsx`.
2. `npm run build` — typecheck and bundle must pass.
3. Deploy with the Sites manifest: `deploy.manifest.json` (entry `worker/index.js`, assets `./dist`).
4. After a production deploy, confirm the environment is published and reload the URL.

If the domain changes, update the canonical URL, Open Graph and Twitter image URLs in `index.html`,
then rebuild and redeploy.

## Social image

`tools/og.html` is a fixed 1200×630 page. To regenerate the card, open
`http://127.0.0.1:5173/tools/og.html` with the dev server running, capture the viewport at 1200×630,
and save it as `public/og.png`.
