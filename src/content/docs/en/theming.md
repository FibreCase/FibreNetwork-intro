---
title: "Theming"
description: "Design tokens and dark mode."
---

# Theming

All visual decisions live as CSS custom properties (tokens) in
`src/styles/global.css`. Components use the tokens; they never hardcode
colors.

## Tokens

Colors, the type scale, spacing, and radii are defined in `:root` and
overridden in a `prefers-color-scheme: dark` block — so dark mode is a
palette swap, not a rewrite.

## One accent

The design leans on a single accent color (see `--color-accent`). Change it in
one place to re-theme the whole site.
