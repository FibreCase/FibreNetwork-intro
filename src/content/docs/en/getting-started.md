---
title: "Getting started"
description: "How to run the site locally and where things live."
---

# Getting started

## Run locally

```bash
npm install
npm run dev
```

Then open the printed URL (usually `http://localhost:4321`).

## Useful scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Static build (also surfaces content errors) |
| `npm run preview` | Serve the production build |
| `npx astro check` | Type-check the project |

## Adding a doc

1. Drop a Markdown file into `src/content/docs/en/` **and**
   `src/content/docs/zh/` (same slug).
2. Add that slug to both `index.json` files, in the order you want.

A slug missing from `index.json` still renders if linked directly, but won't
appear in the sidebar.
