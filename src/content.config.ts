import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The docs. Files live at src/content/docs/<locale>/<slug>.md (en/, zh/).
// With base "./src/content/docs", each entry's id is "<locale>/<slug>"
// (e.g. "en/getting-started"), so pages fetch a specific locale by that id.
//
// Navigation *order* is NOT part of the schema — it's declared separately in
// src/content/docs/<locale>/index.json, which lists slugs in display order.
const docs = defineCollection({
	loader: glob({
		base: "./src/content/docs",
		pattern: "**/*.md",
	}),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
	}),
});

export const collections = { docs };
