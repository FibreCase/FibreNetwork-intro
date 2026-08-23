// Reference (default) locale. Its shape defines the `Strings` type that every
// other locale is checked against, so a missing or extra key in zh.ts is a
// compile error — this is what keeps the two languages in parity.

const en = {
	site: {
		name: "FibreNetwork",
	},
	nav: {
		home: "Home",
		overview: "Network overview",
		docs: "Docs",
	},
	a11y: {
		skipToContent: "Skip to content",
	},
	lang: {
		name: "English",
	},
	home: {
		title: "FibreNetwork",
		subtitle:
			"My self-hosted network — three subnets, two overlay tunnels, and the services they host, all under one domain.",
		overviewCta: "Network overview",
		docsCta: "Read the docs",
		networksHeading: "The network",
		networks: [
			{
				title: "Three subnets",
				body: "K / U / R — each on its own FibreRouter and IP range.",
			},
			{
				title: "Two tunnels",
				body: "Tailscale (subnet routing) and WireGuard (a private mesh) interconnect them.",
			},
			{
				title: "Open services",
				body: "FibreNAS, ncepu-pi and a Beijing hub — reachable over the public, campus and intranet.",
			},
		],
	},
	overview: {
		title: "Network overview",
		lead: "A self-hosted network: three subnets, two overlay tunnels, and the services on top.",
		subnets: "Subnets",
		overviewDocsCta: "Read the detailed structure",
	},
	docs: {
		title: "Documentation",
		prev: "Previous",
		next: "Next",
		onThisPage: "On this page",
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
