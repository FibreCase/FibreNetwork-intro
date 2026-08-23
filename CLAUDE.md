# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A modern, minimal **bilingual (English + Chinese) website** built on **Astro**: a homepage plus a docs section. English (`en`) is the default locale and is served at the **root** (no `/en/` prefix); Chinese (`zh`) lives under `/zh/`. The design goal is clean and restrained — whitespace, a clear type scale, one accent color, optional dark mode.

Astro is content-first and ships **zero JS by default**. Keep it that way: reach for an island (React/Svelte/Vue component) only where a piece genuinely needs interactivity (search, language switcher, etc.).

## Commands

There is no test framework or linter configured. Verify work with the build and by opening routes.

```bash
npm run dev        # astro dev — local dev server (watch + HMR)
npm run build      # astro build — static build; also surfaces content/type errors
npm run preview    # astro preview — serve the production build locally
npx astro check   # type-check the whole project (needs @astrojs/check + typescript)
npx astro sync    # regenerate content-collection types (runs automatically on dev/build)
npm run add -- <page|component|middleware>   # scaffold a new file (maps to `astro add`)
```

To check a single change: start `npm run dev` and open the affected route, or run `npm run build` to catch content-schema/type errors across the site. There is no "run one test" command — don't invent one.

## Architecture

Everything under `src/`. The big picture, and why things sit where they do:

- **`astro.config.mjs`** — holds the `i18n` block (single source of truth for locales):
  ```js
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh"],
    routing: { prefixDefaultLocale: false },  // en at root, zh under /zh/
  }
  ```
- **`src/content.config.ts`** — defines the **content collections** (the docs), validated with Zod schemas. Uses the `glob` loader; import from `astro:content` (`defineCollection`, `getCollection`, `getEntry`), `astro/loaders` (`glob`), and `astro/zod` (`z`). This is the one place that knows the shape of the docs data — change the schema here, not inline.
- **`src/content/docs/<locale>/*.md`** — the actual docs, one folder per locale (`en/`, `zh/`), plus a `index.json` per locale that lists slugs in **navigation order**. Because the glob base is `./src/content/docs`, an entry's id is `<locale>/<slug>` (e.g. `en/getting-started`).

- **`src/layouts/BaseLayout.astro`** — the single shell: sets `<html lang="...">`, renders `<head>` (title, meta/SEO, OG tags), the shared `Header`/`Footer`, and slots in page content. Every page imports this. `lang` must match the page's locale (`en` / `zh`).
- **`src/components/`** — `Header.astro`, `Footer.astro`, `LanguageSwitcher.astro`, and small presentational pieces.
- **`src/i18n/`** — the UI string dictionary (nav labels, buttons, 404 copy) as per-locale modules plus a `t(locale, key)` helper. **User-facing UI text comes from here, not from inline strings**, so both languages stay in sync. Docs prose is localized in the Markdown itself, not this dictionary.
- **`src/pages/`** — Astro maps file paths to routes. Mirror the locale folders explicitly (Astro i18n does **not** use a `[...locale]` catchall):
  ```
  src/pages/
    index.astro                 # en homepage (root)
    docs/[...slug].astro        # en docs → getEntry("docs", `en/${slug}`)
    zh/index.astro              # zh homepage
    zh/docs/[...slug].astro     # zh docs → getEntry("docs", `zh/${slug}`)
    404.astro
  ```
  The docs page reads its entry by locale-prefixed id, renders the Markdown to HTML, and wraps it in a docs layout with sidebar/nav driven by that locale's `index.json`.
- **`src/styles/global.css`** — global styles + **design tokens as CSS custom properties** (colors, spacing, type scale, radii). Dark mode via `prefers-color-scheme` on the same tokens. Keep visual decisions here so components stay semantic.
- **`public/`** — static assets served as-is (favicon, og-image, fonts, robots.txt).

## Conventions & gotchas

- **Never hardcode a locale into links or paths.** The default locale has no URL prefix, so a literal `/docs/foo` is right for `en` but wrong for `zh` (which is `/zh/docs/foo`). Build locale-aware URLs with the `astro:i18n` helpers (`getRelativeLocaleUrl`, etc.).
- **`<html lang>` is per-locale.** Both homepages and every docs page must set the correct `lang` via `BaseLayout`.
- **Adding a doc** = drop the Markdown into `src/content/docs/<locale>/` and add its slug to that locale's `index.json` (in order). Missing a nav entry → the page renders but won't appear in the sidebar.
- **Generated types**: content-collection types are generated, not hand-edited. If types look stale, run `npx astro sync`.
- **Keep the default locale canonical**: `en` is the reference language. When a string or doc exists in `en`, mirror it in `zh` (and vice-versa) so the site doesn't fall out of parity.
- **`astro check` needs `@types/node`**: `src/lib/docs.ts` (and any frontmatter/lib that uses `node:fs`, `node:path`, or `process`) is type-checked, so `@types/node` is a devDependency. If you add Node builtins elsewhere, keep it installed.
- **`getStaticPaths` cannot see frontmatter `const`s.** Astro compiles `getStaticPaths` to module scope (it's an export) but moves the other top-level frontmatter declarations into the component factory. So a `const locale = "en"` declared alongside `getStaticPaths` is a "not defined" error *inside* `getStaticPaths` — re-declare it as a local `const` inside the function, and keep a separate frontmatter const for the template. See the docs pages.
- **`astro:i18n` absolute helpers take a locale-*free* path.** `getAbsoluteLocaleUrl(locale, path)` re-applies the locale prefix to `path`. Pass it a prefix-free site path, not `Astro.url.pathname` (which already carries `/zh` for Chinese pages) — that double-prefixes to `/zh/zh/...`. Use the `toSitePath(pathname, locale)` helper in `src/i18n`. (Relative helpers like `getRelativeLocaleUrl` are fine for building internal nav links and stay correct in local preview.)
- **No JS by default.** Add a framework + island deliberately and locally; don't sprinkle `client:*` across static pages.

