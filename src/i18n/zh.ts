import type { Strings } from "./en";

const zh: Strings = {
	site: {
		name: "FibreNetwork",
	},
	nav: {
		home: "首页",
		overview: "网络总览",
		docs: "文档",
	},
	a11y: {
		skipToContent: "跳到主要内容",
	},
	lang: {
		name: "简体中文",
	},
	home: {
		title: "FibreNetwork",
		subtitle: "我的自建网络 —— 三张子网络、两条叠加隧道，以及其上开放的服务，都挂在同一个域名下。",
		overviewCta: "网络总览",
		docsCta: "阅读文档",
		networksHeading: "这张网",
		networks: [
			{
				title: "三张子网络",
				body: "K / U / R —— 各对应一台 FibreRouter 与独立网段。",
			},
			{
				title: "两条隧道",
				body: "Tailscale（子网路由）与 WireGuard（私有 mesh）把它们互联起来。",
			},
			{
				title: "开放服务",
				body: "FibreNAS、ncepu-pi 与北京中心节点 —— 经公网、校园网与内网可达。",
			},
		],
	},
	overview: {
		title: "网络总览",
		lead: "一张自建的网：三张子网络、两条叠加隧道，以及其上开放的服务。",
		subnets: "子网络",
		overviewDocsCta: "阅读详细的网络结构",
	},
	docs: {
		title: "文档",
		prev: "上一篇",
		next: "下一篇",
		onThisPage: "本页目录",
	},
	notFound: {
		title: "页面未找到",
		body: "你要找的页面不存在，或已被移动。",
		cta: "返回首页",
	},
	footer: {
		built: "使用 Astro 构建",
	},
};

export default zh;
