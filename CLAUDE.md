# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal site and technical writing platform for Abinesh U (abinesh.blog) — React 19 + TanStack Start (SSR) + TypeScript + Tailwind v4. This is a personal site, not built to accept external contributions.

## Commands

Requires [Bun](https://bun.sh).

```bash
bun install
bun dev            # Vite dev server (vite.config.ts pins port 8080; README.md says 3000 — these disagree, check the terminal output for the actual port)
bun build          # production build
bun build:dev      # build in development mode
bun preview        # preview a production build locally
bun lint           # ESLint
bun format         # Prettier --write
bun test           # run the full test suite (Bun test runner)
bun test tests/contact-dom.test.tsx   # run a single test file
```

There is no separate typecheck script — `tsc` is invoked implicitly by the build; run `bunx tsc --noEmit` to typecheck standalone.

## Git hygiene

Do not rewrite published git history on the connected branch: no force-push, rebase, amend, or squash of commits that are already pushed (see `AGENTS.md`). Keep the branch in a working state.

## Architecture

### Routing

TanStack Start file-based routing — every `.tsx` in `src/routes/` is a route. Do **not** create `src/pages/`, `src/routes/_app/index.tsx`, or `app/layout.tsx` (Next.js/Remix conventions). `src/routes/__root.tsx` is the only root layout and wraps every page; it also owns global SEO/JSON-LD (`Person`, `WebSite`, etc.) and the not-found/error boundary components. `routeTree.gen.ts` is auto-generated — never edit it by hand. Full route-naming conventions (dynamic `$id`, optional `{-$category}`, splat `$.tsx`, layout `_layout.tsx`) are in `src/routes/README.md` — read it before adding a route.

### Content model — blog posts are split across two places

Blog post **metadata** (title, slug, date, category, excerpt, social image, index like `ART-13`) lives in the `articles` array in `src/lib/content.ts`. Blog post **body content** is a plain Markdown file in `src/content/blog/<slug>.md` with **no frontmatter** — it's loaded at build time as a raw string via `import.meta.glob("../content/blog/*.md", { query: "?raw" })` in `src/routes/blog_.$slug.tsx` and rendered with `react-markdown` + `remark-gfm`. To add a post: write the `.md` body file, then add a matching entry to the `articles` array in `content.ts` — the blog index and RSS feed (`src/routes/rss[.]xml.ts`) both read from `content.ts`, not the filesystem. `src/lib/content.ts` also holds the `systems` and `projects` arrays that drive `/systems` and `/projects`.

### SSR entry and error handling (`src/server.ts`)

This is the actual `fetch` handler wired into Vite/Nitro (`server: { entry: "server" }` in `vite.config.ts`), wrapping TanStack Start's generated server entry rather than being replaced by it. It does three things unrelated to normal route handling, in order: (1) canonical-host redirect (`www.` / http / any host other than `abinesh.blog` → 308 to the canonical host, skipped on localhost), (2) normalizes `/index.html`/`/index` to `/` so the router matches, (3) detects a specific h3 failure mode — in-handler throws that h3 swallows into a 500 JSON body (`{"unhandled":true,"message":"HTTPError"}`) that a plain try/catch never sees — and re-renders those as a proper HTML error page via `src/lib/error-page.ts` + `src/lib/error-capture.ts`. Security headers (CSP, X-Frame-Options, etc.) are applied to every response at the end of this chain, not per-route.

### Styling

Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config.js` — v4 is CSS-first; tokens live in `src/styles.css`). CSS is transformed with Lightning CSS in **both** dev and build (`css: { transformer: "lightningcss" }` in `vite.config.ts`) specifically so hand-written vendor-prefixed CSS (e.g. `-webkit-backdrop-filter`) behaves identically in dev and the static build — don't remove that option to "simplify" the config. Radix UI primitives + `class-variance-authority` for variant components live under `src/components/ui/`.

### Contact form hardening

`src/routes/contact.tsx` obfuscates the destination mail address to deter scraper harvesting; `tests/contact-*.test.ts(x)` cover adversarial extraction attempts against it. Preserve the obfuscation approach when touching this route, and run its tests after any change there.

### Path alias

`@/*` → `./src/*` (configured in both `tsconfig.json` and `vite.config.ts` — keep them in sync if changed).
