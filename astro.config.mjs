// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Canonical origin. The astro:i18n absolute helpers append `base` to this,
	// so it is the origin *only* — the /FibreNetwork-intro sub-path is supplied
	// by `base` below. (If you bind a custom domain to this Pages site, set this
	// to that domain and drop `base`.)
	site: 'https://FibreCase.github.io',
	// This repo is a *project* GitHub Pages site (not the FibreCase.github.io
	// user site), so it is served under the /FibreNetwork-intro/ sub-path. `base`
	// roots every built asset, relative link, and absolute URL on that sub-path
	// so the site loads correctly on Pages.
	base: '/FibreNetwork-intro',
	i18n: {
		// Reference language. Served at the site root (no /en/ prefix).
		defaultLocale: "en",
		locales: ["en", "zh"],
		routing: {
			// en -> /, zh -> /zh/
			prefixDefaultLocale: false,
		},
	},
});
