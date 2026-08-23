// Reference (default) locale. Its shape defines the `Strings` type that every
// other locale is checked against, so a missing or extra key in zh.ts is a
// compile error — this is what keeps the two languages in parity.

const en = {
	site: {
		// Placeholder brand — rename in one place.
		name: "Astra",
	},
	nav: {
		home: "Home",
		docs: "Docs",
	},
	a11y: {
		skipToContent: "Skip to content",
	},
	home: {
		title: "A modern, minimal website",
		subtitle:
			"A clean, bilingual starting point built with Astro — a homepage and a docs section, in English and Chinese.",
		ctaDocs: "Read the docs",
	},
	docs: {
		title: "Documentation",
		prev: "Previous",
		next: "Next",
	},
	notFound: {
		title: "Page not found",
		body: "The page you are looking for doesn’t exist or has moved.",
		cta: "Back to home",
	},
	footer: {
		built: "Built with Astro",
	},
};

export type Strings = typeof en;

export default en;
