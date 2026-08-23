// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Canonical base URL. Used to build absolute URLs (canonical, Open Graph)
	// and by the astro:i18n absolute helpers. Set this to the real deploy
	// domain; it does NOT affect local dev/preview paths.
	site: 'https://astra.example.com',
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
