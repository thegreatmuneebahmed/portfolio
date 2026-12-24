# Syed Muneeb Ahmed — portfolio

A single-page engineering portfolio with inspectable project evidence. The lead CampusNotes
walkthrough illustrates request flow, isolation and outage recovery, with links to the runnable tests.

**Live:** https://thegreatmuneebahmed.github.io/portfolio/

## Stack

- React 19 + TypeScript, Vite 6
- Tailwind CSS 4 (design tokens in `src/index.css`)
- `lucide-react` for the four icons used
- CSS motion and lightweight scroll hooks, with reduced-motion support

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
  components/figures/   project architecture diagrams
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
3. Open a pull request. Merges to main build and publish through the GitHub Pages workflow.
4. Check the workflow and the public URL after release.

Read [AGENTS.md](AGENTS.md), [STATUS.md](STATUS.md) and [CHANGELOG.md](CHANGELOG.md) for the shared Codex and Antigravity workflow. The original Worker manifest remains available for the previous hosting target.

If the domain changes, update the canonical URL, Open Graph and Twitter image URLs in `index.html`,
then rebuild and redeploy.

## Social image

`tools/og.html` is a fixed 1200×630 page. To regenerate the card, open
`http://127.0.0.1:5173/tools/og.html` with the dev server running, capture the viewport at 1200×630,
and save it as `public/og.png`.
