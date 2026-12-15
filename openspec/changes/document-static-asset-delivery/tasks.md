# Tasks

## 1. 规范落库

- [ ] 1.1 归档本变更的 delta，生成主 spec `openspec/specs/static-asset-delivery/spec.md`；验证：`openspec show static-asset-delivery --type spec` 能列出全部 5 条 requirement 与对应 scenario
- [ ] 1.2 修正 `openspec/config.yaml` 的项目描述：把「Cloudflare Pages 部署、无 CI」改为「Cloudflare Workers 静态资源 + Git 自动部署」；验证：`grep -n "Cloudflare" openspec/config.yaml` 输出与 `wrangler.jsonc` 一致

## 2. 响应头验证

- [ ] 2.1 部署后确认数据真源的头：`curl -sI https://qldzj.daxumi.top/data/sutra_table.js`，`content-type` 含 `charset=utf-8` 且 `cache-control` 为 `public, max-age=0, must-revalidate`
- [ ] 2.2 确认其余规则未被影响：分别检查 `/js/config.js`（charset + 3600）、`/data/cache/sutras.json`（charset + 3600）、`/data/mapping/001.json`（86400 + stale-while-revalidate），三者与变更前的预期一致
- [ ] 2.3 在浏览器无痕窗口直接打开 `/data/sutra_table.js`，确认中文正常显示；验证：页面首行注释为可读中文而非 `ä¹¾éš†` 一类乱码

## 3. 文档补充

- [ ] 3.1 在 `data/README.md` 的真源说明中补一句：该文件通过 `_headers` 以 UTF-8 提供，直接访问依赖 `/data/*.js` 规则，勿删；验证：文档中存在该说明且与 `_headers` 注释一致

## Workflow follow-up

- 变更归档后，检查 `openspec/specs/static-asset-delivery/spec.md` 的 Purpose 是否随归档正确写入。
