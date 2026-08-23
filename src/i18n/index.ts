import en, { type Strings } from "./en";
import zh from "./zh";

// The two locales, in the same order as astro.config.mjs (en = default).
export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Strings> = { en, zh };

// Look up a UI string by locale + dotted path, e.g. t("zh", "nav.docs").
// Returns the string, or the key itself if it's missing (never throws — a
// missing key should be a visible bug, not a crash, during development).
export function t(locale: Locale, key: string): string {
	const value = key
		.split(".")
		.reduce<unknown>((node, part) =>
			typeof node === "object" && node !== null
				? (node as Record<string, unknown>)[part]
				: undefined
		, dictionaries[locale]);

	return typeof value === "string" ? value : key;
}

// A typed accessor that still preserves autocomplete for the top-level
// grouping, e.g. tFor("en").nav.docs.
export function tFor(locale: Locale): Strings {
	return dictionaries[locale];
}

// Convert `Astro.url.pathname` into the locale-free "site path" that the
// astro:i18n helpers expect as their path argument.
//
// The raw pathname may carry two prefixes, both of which the helpers re-apply
// themselves, so both must be stripped here:
//   1. the site `base` (e.g. /FibreNetwork-intro on a project Pages site) —
//      `Astro.url.pathname` includes it whenever `base` is not "/".
//   2. the locale prefix for non-default locales (e.g. /zh/docs/foo -> /docs/foo).
// Pass the base as `import.meta.env.BASE_URL` (Astro 7 does not expose it on
// `Astro.base`).
export function toSitePath(pathname: string, locale: Locale, base = ""): string {
	// 1. Drop the site base (only when a real sub-path base is set, not "/").
	let path = pathname;
	if (base && base !== "/" && path.startsWith(base)) {
		path = path.slice(base.length) || "/";
	}
	// 2. Drop the locale prefix (non-default locales only).
	if (locale !== defaultLocale) {
		const stripped = path.replace(new RegExp(`^/${locale}(?=/|$)`), "");
		path = stripped || "/";
	}
	return path || "/";
}
