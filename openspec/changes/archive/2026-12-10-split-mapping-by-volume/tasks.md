# Tasks

## 1. 映射生成器与生成物

- [x] 1.1 新增 `back/tools/gen_mapping_split.mjs`：从 `js/mapping.json` 生成每册文件与 `catalog.json`，校验 169 卷、页数与 `data/cache/page_counts.json` 一致、`page0` 仅 001 存在；验证 `--dry` 在未生成时返回非 0，生成后返回 0
- [x] 1.2 运行生成器写入 `data/mapping/001.json` … `169.json` 与 `catalog.json`；验证共 170 个 JSON、每册 `pages.length` 与 `page_counts` 一致
- [x] 1.3 新增 `data/mapping/README.md`，说明真源、生成命令、禁止手改；验证文件中的命令可原样执行
- [x] 1.4 更新 `js/mapping.notes.md`，补充“真源 → 生成器 → 生成物”流程与 `--dry` 用法；验证文档路径与命令与实际一致

## 2. 运行时按册加载

- [x] 2.1 重构 `js/imageLoader.js`：新增按册缓存与并发去重，`loadMapping(vol)` 只请求 `data/mapping/{卷号}.json`；验证连续请求同一册只产生一次 fetch
- [x] 2.2 新增 `loadCatalog()` 并让 `resolveImage` / `initImageFallback` / `vols.idx.html` 使用 `data/mapping/catalog.json`；`getCandidates` 对 C 图只确保 catalog，对正文页兜底时只加载该页所在册。验证勘误表/卷目录打开时只请求 catalog，勘误表正文页降级时才请求 `169.json`
- [x] 2.3 保留 `mappingData`、`getImgBBId`、`buildSources` 的现有调用契约；验证阅读页第 0 页、普通页、C 图三种取图路径均能取到映射

## 3. 首页与缓存

- [x] 3.1 删除 `back/tools/gen_index.mjs` 与 `idx.html` 中的 `preloadMapping` 脚本并重新生成 `index.html`；验证两个首页都不再出现 `fetch('./js/mapping.json')`
- [x] 3.2 在 `_headers` 增加 `/data/mapping/*.json` 的 JSON 类型与 `max-age=86400, stale-while-revalidate=604800`；收窄通用 `data` 规则，验证线上响应只有一条 `Cache-Control` 与一条 `Content-Type`

## 4. 集成验证

- [x] 4.1 运行 `node back/tools/gen_mapping_split.mjs --dry`、`node back/tools/verify_special_cases.mjs`、`node back/tools/verify_home_perf.mjs`；验证全部退出码为 0
- [x] 4.2 运行 `openspec validate --all --strict`；验证无警告与错误
- [x] 4.3 用无头浏览器打开阅读页第 38 册：只请求 `data/mapping/038.json`；再打开第 39 册只请求 `039.json`；同册连续加载不重复请求
- [x] 4.4 用无头浏览器打开首页：验证不请求 `js/mapping.json` 或 `data/mapping/*`；打开勘误表与卷目录：验证只请求 `catalog.json`

## 5. 发布验证

- [x] 5.1 提交并推送 `main`；验证 GitHub Pages 与自定义域名两个地址均返回新生成的 `data/mapping/038.json`
- [x] 5.2 线上复验阅读页只请求当前册、首页不预取映射、勘误表/卷目录只请求 catalog；新文件 200 且部署成功，确认未因 `Asset too large` 失败

## Workflow follow-up

- 归档 `split-mapping-by-volume`，并把 delta 合并进 `image-loading`、`build-pipeline`、`index-page` 主 specs。
- 归档后运行 `openspec validate --all --strict` 确认主 specs 一致。
