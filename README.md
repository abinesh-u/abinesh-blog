# abinesh.blog

Personal site and technical writing platform for Abinesh U — AI systems engineering, agentic infrastructure, and architecture notes. Built with React 19, TanStack Start (SSR), TypeScript, and Tailwind v4.

Live at [abinesh.blog](https://abinesh.blog).

## Quick start

Requires [Bun](https://bun.sh).

```bash
bun install
bun dev
```

The dev server starts at `http://localhost:3000`.

## Scripts

| Command           | Purpose                                  |
| ------------------ | ----------------------------------------- |
| `bun dev`          | Start the Vite dev server                 |
| `bun build`        | Production build                          |
| `bun build:dev`    | Build in development mode                 |
| `bun preview`      | Preview a production build locally        |
| `bun lint`         | Run ESLint                                 |
| `bun format`       | Format the codebase with Prettier          |
| `bun test`         | Run the test suite (Bun test runner)       |

## Stack

- **Core**: React 19 + TypeScript
- **Routing & SSR**: TanStack Start — file-based routing, server functions, SSR
- **Styling**: Tailwind CSS v4 + Radix UI primitives (`@radix-ui/react-*`), `class-variance-authority` for variants
- **Content**: Blog posts authored as Markdown (`src/content/blog/`), rendered via `react-markdown` + `remark-gfm`
- **Forms/validation**: `react-hook-form` + `zod`
- **Runtime & tooling**: Bun (package manager, script runner, test runner), Vite 8
- **Deployment**: Vercel, canonical host `abinesh.blog` (redirects from `www.` and the `.vercel.app` domain)

## Repository structure

```
├── public/                  # Static assets — favicons, logos, images
├── src/
│   ├── components/          # Shared UI (SiteShell, icons, ui/ primitives)
│   ├── content/blog/         # Blog posts as Markdown files
│   ├── hooks/                # Shared React hooks
│   ├── lib/                  # Content definitions, metadata, utilities
│   ├── routes/                # TanStack Router file-based routes (see src/routes/README.md)
│   │   ├── __root.tsx         # Root layout, global SEO, Person schema
│   │   ├── index.tsx          # Homepage
│   │   ├── about.tsx          # About page
│   │   ├── blog.tsx / blog_.$slug.tsx  # Blog index and post pages
│   │   ├── projects.tsx       # Projects page
│   │   ├── systems.tsx        # Systems/architecture page
│   │   ├── contact.tsx        # Contact page
│   │   ├── rss[.]xml.ts       # Server-rendered RSS 2.0 feed
│   │   └── sitemap[.]xml.ts   # Server-rendered sitemap
│   ├── server.ts              # SSR fetch handler and security headers middleware
│   ├── start.ts                # Client hydration entry point
│   └── styles.css              # Global styling tokens
└── tests/                     # Integration and DOM tests (contact flow, adversarial cases)
```

Routing conventions (file → URL, dynamic/splat segments, layout routes) are documented in `src/routes/README.md` — read that before adding a route.

## Key features

- **SEO / structured data**: JSON-LD for `Person`, `ProfilePage`, `WebSite`, `BreadcrumbList`, and `CollectionPage`.
- **RSS and sitemap**: server-rendered at `/rss.xml` and `/sitemap.xml`.
- **Contact form hardening**: obfuscated mail channel to deter scraper harvesting, with adversarial test coverage in `tests/`.
- **Interactive topology visuals**: SVG blueprint background with hover-linked highlighting, and viewport-triggered reveal animations via `IntersectionObserver`.

## Writing a blog post

Add a Markdown file to `src/content/blog/`. Existing posts are the format reference (frontmatter + body). The blog index and RSS feed pick up new posts automatically.

## Contributing

This is a personal site, not built to accept external contributions. If you're the author working from a new machine: clone, `bun install`, `bun dev`, and check `AGENTS.md` for git hygiene rules (no rewriting published history on the connected branch).

## License

Copyright © 2026 Abinesh U. All rights reserved. Code and content in this repository are proprietary.
