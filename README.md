# Farouk Ouledmeriem — Portfolio

Personal portfolio site. Built with Next.js App Router, React 19, TypeScript and
Tailwind CSS v4, deployed on Vercel.

## Stack

| Tool         | Version | Notes                                     |
| ------------ | ------- | ----------------------------------------- |
| Next.js      | 16.3    | App Router, Turbopack, static prerender   |
| React        | 19.2    | Server Components by default              |
| TypeScript   | 6.0     | `strict` mode                             |
| Tailwind CSS | 4.3     | CSS-first config, no `tailwind.config.js` |
| ESLint       | 9.39    | Flat config via `eslint-config-next`      |
| Prettier     | 3.9     | With Tailwind class sorting               |
| pnpm         | 10.29   | Package manager                           |

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Scripts

| Script              | What it does                           |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Dev server with Turbopack + hot reload |
| `pnpm build`        | Production build                       |
| `pnpm start`        | Serve the production build             |
| `pnpm lint`         | ESLint                                 |
| `pnpm lint:fix`     | ESLint with autofix                    |
| `pnpm typecheck`    | `tsc --noEmit`                         |
| `pnpm format`       | Prettier write                         |
| `pnpm format:check` | Prettier check (use in CI)             |

## Folder structure

```
src/
├── app/                    # Routes, layouts and metadata
│   ├── layout.tsx          # Fonts, <head> metadata, global shell
│   ├── page.tsx            # Homepage — composes the sections
│   ├── not-found.tsx       # 404
│   ├── robots.ts           # /robots.txt
│   ├── sitemap.ts          # /sitemap.xml
│   └── globals.css         # Tailwind import + design tokens (@theme)
├── components/
│   ├── layout/             # Header and footer (site chrome)
│   ├── sections/           # One file per homepage section
│   └── ui/                 # Reusable primitives (Button, Container, …)
├── data/                   # All site copy and content, typed
├── hooks/                  # Reusable client hooks
├── lib/                    # Helpers (cn)
└── types/                  # Shared TypeScript types
public/
├── images/                 # Portrait and project screenshots
└── farouk-ouledmeriem-cv.pdf
legacy/                     # The original single-file HTML site, kept for reference
```

### Where to change things

Almost all edits are content edits, and content lives in `src/data/`:

- **Add a project** → `src/data/projects.ts`. Drop the screenshot in
  `public/images/`, import it at the top of the file, and add an entry. It is
  typed, so TypeScript tells you if a field is missing.
- **Change a service** → `src/data/services.ts`
- **Change the process steps** → `src/data/process.ts`
- **Add a tool to the stack list** → `src/data/stack.ts`
- **Name, headline, intro, links, stats** → `src/data/site.ts`

Colors, fonts and animations are design tokens in `src/app/globals.css` under
`@theme`. Change a value there and it updates everywhere — Tailwind generates
the utilities (`bg-accent`, `text-muted`, …) from those tokens.

## Deploying to Vercel

The project is a stock Next.js app, so Vercel needs no configuration:

1. Push this repo to GitHub.
2. On [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel detects Next.js and pnpm automatically. Deploy.

`siteUrl` in `src/data/site.ts` falls back to Vercel's
`VERCEL_PROJECT_PRODUCTION_URL` at build time, so canonical URLs, Open Graph
tags and the sitemap resolve correctly without any env vars. Once you have a
custom domain, set `NEXT_PUBLIC_SITE_URL` in the Vercel project settings to
override it.

## Notes

- **TypeScript is pinned to 6.0**, not the newer 7.0. `typescript-eslint` does
  not yet support the TS 7 compiler API and throws on startup, which breaks
  `next lint`. Revisit once typescript-eslint ships TS 7 support.
- **ESLint is pinned to 9.x**, not 10. `eslint-plugin-react` (a dependency of
  `eslint-config-next`) uses an API removed in ESLint 10.
