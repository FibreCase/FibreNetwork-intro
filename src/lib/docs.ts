import { promises as fs } from "node:fs";
import path from "node:path";
import { getCollection } from "astro:content";
import type { Locale } from "../i18n";

// Docs navigation. Each locale declares its own display order in
// src/content/docs/<locale>/index.json (an array of slugs). Titles come from
// the collection's frontmatter. Keeping order in a JSON file (rather than the
// schema) means reordering the sidebar never touches a single doc file.

const DOCS_DIR = path.join(process.cwd(), "src", "content", "docs");

export interface DocNavItem {
	slug: string;
	title: string;
}

async function readNavOrder(locale: Locale): Promise<string[]> {
	const raw = await fs.readFile(path.join(DOCS_DIR, locale, "index.json"), "utf-8");
	return JSON.parse(raw) as string[];
}

// Ordered sidebar items for a locale. Slugs listed in index.json that have no
// matching <locale>/<slug>.md are skipped (so a stale entry never breaks the build).
export async function getDocsNav(locale: Locale): Promise<DocNavItem[]> {
	const [order, entries] = await Promise.all([
		readNavOrder(locale),
		getCollection("docs"),
	]);
	const byId = new Map(entries.map((e) => [e.id, e]));
	const items: DocNavItem[] = [];
	for (const slug of order) {
		const entry = byId.get(`${locale}/${slug}`);
		if (entry) items.push({ slug, title: entry.data.title });
	}
	return items;
}

// The docs that come before / after `slug` in this locale's order.
export async function getDocsAdjacent(
	locale: Locale,
	slug: string
): Promise<{ prev?: DocNavItem; next?: DocNavItem }> {
	const nav = await getDocsNav(locale);
	const i = nav.findIndex((n) => n.slug === slug);
	return {
		prev: i > 0 ? nav[i - 1] : undefined,
		next: i >= 0 && i < nav.length - 1 ? nav[i + 1] : undefined,
	};
}
