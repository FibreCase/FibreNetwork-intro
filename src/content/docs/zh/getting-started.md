---
title: "快速开始"
description: "如何在本地运行这个网站，以及各部分的位置。"
---

# 快速开始

## 本地运行

```bash
npm install
npm run dev
```

然后打开打印出的地址（通常是 `http://localhost:4321`）。

## 常用脚本

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 静态构建（同时暴露内容错误） |
| `npm run preview` | 本地预览生产构建 |
| `npx astro check` | 类型检查 |

## 添加一篇文档

1. 在 `src/content/docs/en/` **和** `src/content/docs/zh/` 各放一个 Markdown 文件（slug 相同）。
2. 把该 slug 加入两个 `index.json`，按你想要的顺序排列。

如果某个 slug 没有写进 `index.json`，直接访问链接仍能渲染，但不会出现在侧边栏中。
