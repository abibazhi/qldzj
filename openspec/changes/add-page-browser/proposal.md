# Proposal

## Why

「龙藏影印版全部图片」目前只给出一张示例图和 GitHub 下载入口，读者无法按影印版的实际分册顺序连续浏览全部页面。项目已有每册页数与按册图片映射，新增一个按册、按页浏览的页面可以把这些数据直接变成可点击的阅读路径。

## What Changes

- 新增 `pages.idx.html`：按影印版物理分册列出 169 个入口（第 1–168 册与第 169 册勘误表）。
- 点击册号后展示该册全部页号；第 1 册以第 0 页封面《大清三藏圣教目录》起头。
- 点击页号后在页内灯箱中显示扫描图，支持上一页/下一页、键盘方向键与关闭。
- 首屏只加载 `data/cache/page_counts.json`；进入某册页列表时不请求图片；打开图片时才通过 `js/imageLoader.js` 加载该册映射并沿用现有图源回退顺序。
- 关于页「龙藏影印版全部图片」一行新增「按册浏览全部页面」入口。
- 关于页「本站提供什么」拆为「影印版」「本站」两组上下表格，移除下载栏；图片托管与按册下载说明移到 `pages.idx.html`。
- 本轮按桌面视口设计，不包含手机端适配。

## Capabilities

### New Capabilities

- `page-browser`：影印版全部页面的按册浏览、页列表、页内灯箱与按需加载行为。

### Modified Capabilities

- `about-page`：在「龙藏影印版全部图片」一行增加按册浏览入口的要求。

## Impact

- 新增 `pages.idx.html`：静态壳页与页面浏览脚本。
- `docs/about/index.html`：第一行入口增加浏览页链接。
- `openspec/specs/page-browser/spec.md`：由本变更的 delta 归档生成。
- `openspec/specs/about-page/spec.md`：由本变更的 delta 归档更新。
- 不改数据真源、生成器、阅读页与图片映射文件。
