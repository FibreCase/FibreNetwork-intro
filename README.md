# FibreNetwork — intro site

A small, static website documenting **FibreNetwork** — a self-hosted network and the
services it runs — built with [Astro](https://astro.build).

Bilingual, and minimal by design: whitespace, a clear type scale, one accent color,
optional dark mode, and **zero JavaScript by default** (static HTML, no framework
runtime).

- **English** (`en`) is the reference language and is served at the **root** (`/`).
- **Chinese** (`zh`) lives under **`/zh/`**.

Deployed to **GitHub Pages** at <https://FibreCase.github.io/FibreNetwork-intro/> via
GitHub Actions.

## Site structure

| Route | Page |
| :-- | :-- |
| `/`, `/zh/` | Homepage |
| `/network`, `/zh/network` | Network overview — a concise map of the whole network |
| `/docs/<slug>`, `/zh/docs/<slug>` | Detailed docs: network structure, naming, open services |

The three docs are the same content in both languages; each locale declares its own
sidebar order. On a docs page, the sidebar also lists that page's `##` headings nested
under the active doc.

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` (watch + HMR) |
| `npm run build` | Static build to `./dist/` (also surfaces content/type errors) |
| `npm run preview` | Serve the production build locally |
| `npx astro check` | Type-check the whole project |
| `npx astro sync` | Regenerate content-collection types (runs on dev/build) |

There is no test framework or linter; verify with `npm run build` and by opening routes.

## Project layout

```text
src/
├── astro (see astro.config.mjs — i18n block + site/base)
├── components/          Header, Footer, LanguageSwitcher, presentational pieces
├── content.config.ts    the docs content collection (glob loader + Zod schema)
├── content/docs/
│   ├── <locale>/*.md    the docs, one folder per locale
│   └── <locale>/index.json   sidebar order (array of slugs)
├── i18n/                UI string dictionaries (en/zh) + t() / tFor() / toSitePath()
├── layouts/             BaseLayout (shell/head) + DocsLayout (sidebar + pager)
├── lib/docs.ts          sidebar nav + prev/next helpers
├── pages/               routes — locale folders mirrored explicitly
│   ├── index.astro                 # en home (/)
│   ├── network.astro               # en overview (/network)
│   ├── docs/[...slug].astro        # en docs
│   └── zh/…                        # zh mirrors (/zh/…)
└── styles/global.css    design tokens + global styles (dark mode via prefers-color-scheme)
```

## Conventions & gotchas

- **i18n via explicit folders, not a `[...locale]` catchall.** `en` has no URL prefix,
  so **never hardcode a locale into a link** — use the `astro:i18n` helpers
  (`getRelativeLocaleUrl`, `getAbsoluteLocaleUrl`) or the `toSitePath` helper.
- **UI copy lives in `src/i18n/`**, not inline. `en.ts` defines the `Strings` type and
  `zh.ts` is typed against it, so a missing key in one language is a compile error.
  Docs prose is localized in the Markdown itself, not this dictionary.
- **Adding a doc** = drop `src/content/docs/<locale>/<slug>.md` and add `<slug>` to that
  locale's `index.json`. Skipping the nav entry means the page builds but won't appear
  in the sidebar.
- **GitHub Pages is a *project* site** (served under `/FibreNetwork-intro/`).
  `base` in `astro.config.mjs` supplies that sub-path; `site` is the origin only
  (`https://FibreCase.github.io`), because the absolute-URL helpers append `base`
  themselves. Astro 7 exposes the base via `import.meta.env.BASE_URL`, not `Astro.base`.
- **No JS by default.** Add a framework + an island deliberately and locally; don't
  sprinkle `client:*` across static pages.

## Deployment

`.github/workflows/deploy.yml` builds on every push to `main` and deploys via
`actions/deploy-pages`. GitHub Pages must be set to **Source: GitHub Actions** (Settings
→ Pages). The `github-pages` environment must allow the `main` branch.

> `CLAUDE.md` holds the detailed developer guidance for working in this repo.
