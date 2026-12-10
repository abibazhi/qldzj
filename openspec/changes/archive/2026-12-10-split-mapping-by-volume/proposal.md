# Proposal

## Why

阅读页在显示第一张图片前必须加载完整的 `js/mapping.json`。该文件原始大小 1.45 MB（gzip 868 KB、brotli 793 KB），包含 169 卷、131,536 条页面映射。冷缓存时仅这一项就经常超过 300 毫秒，触发“正在加载初始化数据”提示；同时 `_headers` 只缓存 1 小时，过期后还要回源校验。

实际阅读一册只需要该册约 8.6 KB 的映射。把全量映射按册拆开，可以让首图等待从“整份 1.45 MB”降到“当前册一个小文件”，并让缓存粒度与数据变更粒度一致。

## What Changes

- 新增生成器 `back/tools/gen_mapping_split.mjs`，从唯一真源 `js/mapping.json` 生成：
  - `data/mapping/001.json` … `data/mapping/169.json`，每册一个自包含文件（`pages`、`catalog`、`page0`）
  - `data/mapping/catalog.json`，汇总全部册的 C 图与 `page0`，供勘误表和卷目录页一次加载
  - 支持 `--dry`：生成结果与现有文件不一致时以非零退出码结束
- `js/imageLoader.js` 改为按册加载：阅读页只请求当前册文件，已加载的册在页面会话内复用；勘误表与卷目录只加载 `catalog.json`。
- 删除首页空闲时预取 `js/mapping.json` 的逻辑（`gen_index.mjs` 生成的 `index.html` 与手写页 `idx.html`）。
- 卷目录页 `vols.idx.html` 改用 `loadCatalog()`，不再直接请求整份 `js/mapping.json`。
- `_headers` 为 `data/mapping/*.json` 增加长缓存：`max-age=86400, stale-while-revalidate=604800`。
- `data/mapping/*.json` 与 `catalog.json` 作为生成物提交进 git，禁止手改；`js/mapping.json` 继续作为真源保留，并继续提供以兼容旧缓存页面。
- 提示阈值保持 300 毫秒不变：按册加载后正常网络下不会再触发该提示。

## Capabilities

### New Capabilities

（无。）

### Modified Capabilities

- `image-loading`: “全量映射加载”改为“按册加载映射”；勘误表与卷目录改为读取 `catalog.json`；保持 300 毫秒提示阈值与失败重试行为。
- `build-pipeline`: 新增“映射拆分生成”要求：`data/mapping/*` 由 `gen_mapping_split.mjs` 从 `js/mapping.json` 生成，禁止手改，`--dry` 不一致必须返回非零退出码。
- `index-page`: 删除首页对 `js/mapping.json` 的空闲预取，首访不再为阅读页预下载整份映射。

## Impact

- 修改：`js/imageLoader.js`、`back/tools/gen_index.mjs`、`index.html`（生成）、`idx.html`、`vols.idx.html`、`_headers`、`js/mapping.notes.md`
- 新增：`back/tools/gen_mapping_split.mjs`、`data/mapping/*.json`（生成）
- 不改：`js/mapping.json` 的结构与位置、`data/sutra_table.js`、R2 图片分发
- 阅读页首图映射流量从约 793 KB（brotli）降到约 8.6 KB；首页首访不再预取映射
- 旧缓存页面在 `js/mapping.json` 保留期间仍可工作；按册文件使用稳定路径，不改变对外 URL 结构
