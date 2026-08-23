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

// Convert `Astro.url.pathname` (which, for a non-default locale, already
// carries that locale's prefix, e.g. /zh/docs/foo) into the locale-free "site
// path" that the astro:i18n helpers expect as their path argument (e.g.
// /docs/foo). For the default locale the pathname is already prefix-free.
export function toSitePath(pathname: string, locale: Locale): string {
	if (locale === defaultLocale) return pathname;
	const stripped = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
	return stripped || "/";
}
