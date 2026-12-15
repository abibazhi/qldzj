# Design

## Context

发布链路：仓库根目录即 Cloudflare Workers 静态资源根（`wrangler.jsonc` 的 `assets.directory: "."`），`_headers` 由 Cloudflare 解析并作用于静态响应；同一仓库同时以子目录形式发布到 GitHub Pages，该环境不读 `_headers`。

现状约束：

- 站点自身不加载 `data/sutra_table.js`，运行时读的是 `data/cache/*.json` 切片；
- `data/sutra_table.js` 约 900 KB，唯一暴露方式是文档里的「数据」直链；
- 平台默认响应头为 `Cache-Control: public, max-age=0, must-revalidate`，Content-Type 由扩展名推断、不带 charset；
- 无 CI、无构建步骤，`_headers` 直接随提交上传。

## Goals / Non-Goals

**Goals:**

- 中文乱码在任意访客 locale 下都不复现；
- 缓存期与资源用途一致，改真源后访客不会长期看到旧副本；
- 规则可被后来者理解和验证，避免再次被"顺手清理"。

**Non-Goals:**

- 不引入构建期头注入、Service Worker 或指纹化文件名；
- 不改访客侧浏览器/locale 设置；
- 不改任何页面、数据内容或生成器。

## Decisions

### 用 `_headers` 统一声明 charset，不用 BOM

BOM 能跟着文件走、不依赖托管环境，但代价是：它是不可见状态，重写或格式化文件时会静默丢失；对 JSON 更是硬错误（`JSON.parse` 拒绝 BOM），而本项目的 `data/cache/*.json`、`data/mapping/*.json` 同样是中文载体，BOM 方案无法覆盖。`_headers` 是单一配置点，新增文件自动落入既有规则。

### 手维护真源取 `max-age=0`

`max-age` 控制浏览器在多长时间内不再询问。该文件无人自动加载，把 3600 省下的流量远小于"改了真源但访客看旧内容"的代价。ETag 已启用，`max-age=0` 的实际开销只是一个往返（多数情况返回 304）。替代方案（长缓存 + URL 版本号）需要改动文档里的固定链接，收益不足。

### 规则用窄路径 `/data/*.js`

Cloudflare 的 `*` 跨 `/` 贪婪匹配，`/*.js` 会同时命中已声明 Content-Type 的 `/js/*.js` 与 `/erratum/*.js`；重复 header 按官方语义以逗号拼接，会产出 `text/javascript, application/javascript; charset=utf-8` 这类畸形值。窄路径既避免拼接，也把变更面控制在一处。

### 验证以响应头为准

浏览器结果受本地缓存、locale、扩展干扰，不能作为发布依据；`curl -sI` 直接读契约。对边缘残留则配合单 URL Purge。

## Risks / Trade-offs

- [GitHub Pages 与 Cloudflare 两套发布行为不一致] → 在 spec 中记录边界；GH Pages 自身对 `.js` 返回 charset，当前无实际影响，但迁移托管时需重新验证。
- [规则再次被重构误删] → `_headers` 内注释 + 本 spec 的「发布后验证」场景；回归时可用 curl 快速定位。
- [`max-age=0` 增加一次往返] → 仅影响人工点开的直链，站点运行时不请求该文件，可接受。
- [主 spec 与 `_headers` 实际内容漂移] → 归档任务要求以 `curl` 复核，而不是只比文字。

## Migration Plan

本轮已修改 `_headers`；执行阶段归档 delta 生成主 spec、修正 `openspec/config.yaml` 的部署描述，并按 spec 中的场景逐条 curl 验证。回滚方式为删除 `/data/*.js` 规则，但那会同时恢复乱码，因此仅用于排障。

## Open Questions

- 是否把响应头检查固化为 `back/tools/verify_headers.mjs`（需要联网，且项目无 CI）？留待后续按实际频率决定，不影响本 spec 的条款。
