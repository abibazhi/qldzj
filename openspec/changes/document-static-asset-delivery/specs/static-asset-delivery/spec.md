# Spec Delta

## Purpose

规定站点静态资源（页面、脚本、数据切片、图片映射）在交付给浏览器时的响应头契约：用统一声明的字符集避免中文乱码，按资源用途分层缓存以保证新鲜度，并以可重复的方式验证发布结果。

## ADDED Requirements

### Requirement: 字符集声明

所有可能包含中文的 JS 与 JSON 响应 SHALL 由仓库根目录的 `_headers` 声明 `charset=utf-8`。字符集 MUST NOT 依赖文件 BOM，也 MUST NOT 要求访客调整浏览器设置或系统 locale。

#### Scenario: 直接访问手维护的数据真源

- **WHEN** 访客在浏览器地址栏直接打开 `/data/sutra_table.js`
- **THEN** 响应头为 `text/javascript; charset=utf-8`，正文中的中文按 UTF-8 解码显示，不出现乱码

#### Scenario: 新增含中文的脚本或数据文件

- **WHEN** 维护者新增一个位于 `/js/`、`/data/` 或 `/erratum/` 下的 JS/JSON 文件并部署
- **THEN** 该文件落在已有 `charset=utf-8` 规则范围内，无需逐个文件单独声明

### Requirement: 手维护真源不缓存

`/data/*.js` SHALL 返回 `Cache-Control: public, max-age=0, must-revalidate`，使修改真源后访客无需清理本地缓存即可看到新内容。

#### Scenario: 修改真源并部署

- **WHEN** 维护者修改 `data/sutra_table.js` 并完成部署，访客再次访问该地址
- **THEN** 响应按 `max-age=0` 校验，返回 200 与新内容，或返回 304 后由浏览器更新缓存

#### Scenario: 重复访问未变更的文件

- **WHEN** 访客携带 `If-None-Match` 再次请求该文件
- **THEN** 服务端返回 304，不重传约 900 KB 的正文

### Requirement: 缓存期按用途分层

运行时由页面 fetch 的资源 SHALL 允许比手维护真源更长的缓存期；内容稳定的图片映射 MAY 使用 `stale-while-revalidate` 在过期后先返回旧副本、后台刷新。

#### Scenario: 三类资源并存

- **WHEN** 维护者用响应头检查 `/data/*.js`、`/data/cache/*.json` 与 `/data/mapping/*.json`
- **THEN** 三者分别呈现 `max-age=0`、`max-age=3600`、`max-age=86400` 且带 `stale-while-revalidate`，互不覆盖

### Requirement: 发布后验证

变更 `_headers` 后，维护者 SHALL 以 HTTP 响应头验证结果，MUST NOT 仅凭浏览器中的显示效果判断是否生效。

#### Scenario: 部署完成后的验证

- **WHEN** 提交 `_headers` 并在 Cloudflare 完成部署
- **THEN** `curl -sI` 该 URL 时 `content-type` 与 `cache-control` 与预期一致

#### Scenario: 边缘仍返回旧响应头

- **WHEN** 部署完成后边缘缓存仍返回旧的 `content-type`
- **THEN** 对该 URL 执行 Purge 后重新验证，直至响应头更新

### Requirement: 部署环境边界

站点 SHALL 以仓库根目录作为 Cloudflare Workers 静态资源根，`_headers` 随提交自动部署；GitHub Pages 镜像 MUST NOT 被视为该文件生效的环境。

#### Scenario: 提交后自动生效

- **WHEN** 维护者提交并推送 `_headers` 的修改
- **THEN** Cloudflare 完成部署后，新响应头对后续请求生效

#### Scenario: 访问 GitHub Pages 镜像

- **WHEN** 访客访问 `abibazhi.github.io/qldzj/` 下的同一文件
- **THEN** 该环境忽略 `_headers`，但自身对 `.js` 返回 `charset=utf-8`，不出现乱码
