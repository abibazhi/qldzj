# Proposal

## Why

直接访问 `/data/sutra_table.js` 时会出现中文乱码：该 URL 的响应头只有 `text/javascript`，没有 `charset=utf-8`，浏览器于是按兜底编码解码（`C.UTF-8` 环境下是 windows-1252，中文 locale 下是 GBK，两者都错）。

这条规则并非从未配置过：`/data/*.js` 的 charset 声明在 2026-12-10 的缓存头重构（`595d109`）中被误删，直到用户反馈才被发现。同一时期还形成了按用途分层的缓存策略，但分层理由、边界与验证方式都只存在于维护者的记忆里，缺少可 review、可验证的文字依据。

## What Changes

- 新增能力 `static-asset-delivery`，把站点静态资源的响应头契约写成可验证的 SHALL 条款：字符集声明、缓存分层、发布后验证。
- 固化字符集原则：所有可能含中文的 JS/JSON 由 `_headers` 统一声明 `charset=utf-8`，**不依赖文件 BOM**，也不要求访客调整 locale。
- 固化缓存分层：手维护真源 `max-age=0`；运行时切片可短缓存；内容稳定的映射用长缓存 + `stale-while-revalidate`。
- 记录发布事实与验证方式：以 `curl -I` 的响应头为准，不以浏览器观感判断；`_headers` 只在 Cloudflare 生效，GitHub Pages 镜像不读它。
- 修正 `openspec/config.yaml` 中「Cloudflare Pages 部署、无 CI」这一与现状不符的描述。

本轮已手动修正 `_headers`（新增 `/data/*.js` 的 charset 与 `max-age=0`），本变更负责把该行为变成规范并补上验证依据，不改变已生效的行为。

## Capabilities

### New Capabilities

- `static-asset-delivery`: 站点静态资源的响应头契约，包括字符集声明、缓存分层与发布后验证方式。

### Modified Capabilities

（无。`build-pipeline` 只约束数据来源与生成物，不涉及响应头，本次不改其需求。）

## Impact

- `_headers`：已新增 `/data/*.js` 规则（charset + `max-age=0`），本变更执行阶段只做核对，不再改动其他规则。
- `openspec/config.yaml`：部署描述需由 Pages 修正为 Workers 静态资源。
- `openspec/specs/static-asset-delivery/spec.md`：新增主 spec（由本变更的 delta 归档生成）。
- 不涉及页面、数据真源内容、生成器脚本或前端代码。
