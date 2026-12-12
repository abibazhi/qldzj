# Proposal

## Why

现在的“关于”页渲染的是《乾隆大藏经版本考据》，不是“关于本站”。读者点进来，看到的是版本研究长文：既不知道这个站提供什么，也找不到该从哪读起。

关于页应该是全站入口，回答六件事：项目是什么、提供什么、影印版从哪来、部数口径怎么定、背景材料在哪、资料来自何处。这些内容目前散在 `about.md`、`版权声明.html`、`版本考据.md`、`出版背景.md` 里，没有一个统一入口。

这一页要回答的，归根到底是项目为什么存在：服务于大藏经的传承，使有缘学人迅速祛疑生信。

## What Changes

把 `docs/about/` 重做成一个简单的静态页：

- 新增 `docs/about/index.html`，六个部分：项目说明、数据成果、来源与版权、部数与页码口径、背景材料、资料来源。每部分一段摘要，深入处链接到已发布文档。
- 部数与页码口径写清楚：索引按影印版出版方的结果，**1669 部，一模一样**；页码采用“**完全一致**”，因为索引页码与影印图片上的印刷页码并不对应。
- 同时指出：影印版自带的《大清三藏圣教目录》比出版方索引更权威，两者并不一致；1669/1670 作为学术问题另文整理，本站只陈述口径与差异。
- 页脚“关于”改指 `docs/about/index.html`；删除 `about.md` 与原来的 md 渲染壳。
- 静态页：不依赖运行时 CDN，不依赖 JavaScript 才能显示内容。

## Capabilities

### New Capabilities

- `about-page`: 关于页的定位、内容范围与依赖约束。

### Modified Capabilities

（无。）

## Impact

- 新增：`docs/about/index.html`
- 删除：`docs/about/about.html`（md 渲染壳）、`docs/about/about.md`
- 修改：`index.html`（生成）、`idx.html`、`back/tools/gen_index.mjs`（页脚链接改 `index.html`）、`version.md`
- 不改：`docs/about/版权声明.html`、`docs/乾隆大藏经版本考/*`、`research/*`
- 对外影响：`/docs/about/about.html` 旧地址失效
