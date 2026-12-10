# Design

## Context

当前 `js/mapping.json` 是唯一映射真源，结构为 `{卷: {pages, catalog, page0}}`，由 `js/imageLoader.js` 一次性加载后供阅读页、勘误表、卷目录共同使用。阅读页入口 `getBestImageUrl` 在取第一张图前会 `await loadMapping(vol)`，而 `loadMapping` 内部先 `loadMappingAll()`。

站点由 Cloudflare Workers 静态资源与 GitHub Pages 双通道发布，均直接读取仓库文件，没有构建步骤；`_headers` 控制 Cloudflare 侧缓存。项目已有“真源 → 生成器 → 提交生成物”的惯例（`gen_index.mjs` 等），本设计沿用该模式。

## Goals / Non-Goals

**Goals:**

- 阅读页首图只承担当前册约 8.6 KB 的映射流量，而不是整份 1.45 MB。
- 映射的缓存粒度与修改粒度一致：改一册只影响一册。
- 保持真源单一：维护者仍只改 `js/mapping.json`。
- 生成物可重建、可校验，忘记重新生成时能被 `--dry` 发现。
- 不改变任何对外页面 URL，不改变 `册-页` 定位语义。

**Non-Goals:**

- 不把映射搬到 R2 或其他独立存储。
- 不改变图片图源优先级、超时、回退逻辑。
- 不调整“正在加载初始化数据”的 300 毫秒阈值。
- 不重构 `data/sutra_table.js` 或 `data/cache/*.json` 的生成链。
- 不引入构建框架、包管理器或 CI 平台。

## Decisions

### 1. 目录布局：`data/mapping/` 放生成物，`js/mapping.json` 继续当真源

```
js/mapping.json                 真源（手改）
data/mapping/001.json … 169.json  每册自包含生成物
data/mapping/catalog.json       全部册的 C 图 + page0 汇总
```

每册文件内容：

```json
{
  "vol": "001",
  "pages": ["ImgBB ID", "..."],
  "catalog": ["C1 图 ID"],
  "page0": "封面 ID"
}
```

`catalog.json` 只保留多册目录页需要的字段：

```json
{
  "001": { "catalog": ["C1 图 ID"], "page0": "封面 ID" },
  "002": { "catalog": [] }
}
```

**理由**：阅读页只需当前册，自带 `catalog`/`page0` 可避免再次请求；勘误表与卷目录一次拿 8.3 KB 的 `catalog.json` 即可，不必逐册请求。

**备选**：只生成 `pages` 数组、目录页按册懒加载。会被勘误表的多册展示放大成多次请求，因此不采用。

### 2. 生成器：`gen_mapping_split.mjs`，确定性输出 + `--dry`

- 输入固定为 `js/mapping.json`；输出固定为上述文件。
- 卷号按数字排序，JSON 紧凑序列化，不写时间戳、不写生成时间，保证相同输入产生逐字节相同输出。
- 校验：
  - JSON 可解析，顶层为 169 个三位卷号（`001`–`169`）
  - 每册 `pages.length` 与 `data/cache/page_counts.json` 对应项一致
  - `catalog` 为数组；`page0` 仅允许出现在 `001`
  - 所有映射 ID 为非空字符串
- `--dry`：生成到 `back/tools/.gen_tmp_mapping/`，与现有 `data/mapping/` 逐文件比较；缺文件、多文件、内容不同都算失败，打印差异清单并以退出码 1 结束。
- 正常模式直接写入；写入前先完成全部校验，避免只写一半。

**理由**：`--dry` 把“真源与生成物是否同步”变成可执行检查，不依赖记忆；确定性输出让检查结果稳定。

**备选**：在 Cloudflare 构建命令里现场生成。会让 GitHub Pages 与本地预览仍依赖已提交文件，双通道不同步，因此不采用。

### 3. 运行时：按册缓存，目录页单独加载

`imageLoader.js` 内部状态改为：

- `mappingByVol: Map<vol3, entry>`：已加载的册
- `mappingPromises: Map<vol3, Promise>`：同一册并发请求去重
- `catalogData` / `catalogPromise`：目录页汇总，只加载一次
- `mappingData`：继续导出为“当前册 pages 数组”，保持现有页面兼容

`loadMapping(vol)`：

1. 若该册已在 `mappingByVol`，直接返回
2. 若已有该册 Promise，复用
3. 否则请求 `data/mapping/{vol3}.json`，成功后存入缓存；失败删除 Promise，允许重试

`getImgBBId(vol3, name)` 先查 `mappingByVol`，再回落到 `catalogData`；`getBestImageUrl` 已在调用前 `await loadMapping(vol)`，时序不变。

`loadCatalog()`：

- 请求 `data/mapping/catalog.json`，供 `resolveImage` / `initImageFallback` 与 C 图兜底使用
- `initImageFallback` 只预热这 8.3 KB，不再预热整份映射；`vols.idx.html` 也改为 `loadCatalog()`，不再直接请求整份映射
- `getCandidates` 按目标页类型分流：C 图只确保 `catalog.json`；正文页（如勘误表引用的 `169/1.png`）只在图片确实失败需要 ImgBB 兜底时加载该页所在册，避免打开勘误表就拉整册

`loadMappingAll()` 不再被阅读页使用；保留为内部兼容函数或删除，按实现时引用检查决定。

**理由**：调用方时序已经天然是“先确保当前册，再取图”，改动集中在加载层，页面逻辑无需重写。

### 4. 缓存策略：稳定路径 + 1 天 SWR

`_headers` 新增：

```
/data/mapping/*.json
  Content-Type: application/json; charset=utf-8
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
```

**理由**：映射很少变，8.6 KB 的校验成本低；SWR 让缓存过期后立即返回旧值、后台更新，用户无感。不采用内容哈希文件名，因为 169 个文件的构建与清理复杂度不值得，且主图源 R2 不依赖映射，旧映射最多影响 ImgBB 兜底。

### 5. 兼容旧缓存页面

继续原样提供 `js/mapping.json`，不加入 `.assetsignore`。HTML/JS 缓存最长 1 小时，旧页面在缓存期内仍会请求旧路径；保留文件即可平滑过渡。后续如需缩减部署体积，可在确认缓存过期后再排除。

## Risks / Trade-offs

- **某册文件缺失导致该册无 ImgBB 兜底** → 生成器校验 169 卷齐全；`loadMapping` 失败时允许重试，主图源 R2 仍可用。
- **映射修复最多 1 天后才被已缓存浏览器采用** → 主图源 R2 不依赖映射；如需立即生效，可临时清 Cloudflare 缓存或后续引入版本查询参数。
- **`catalog.json` 与每册 `catalog` 重复** → 两者由同一生成器、同一次运行产出，不会分叉；总量仅约 8.3 KB。
- **旧缓存 JS 仍调用 `loadMappingAll`** → 保留 `js/mapping.json` 与兼容导出；过渡期后再清理。
- **生成物被手改** → `--dry` 会发现差异并返回非 0；`data/mapping/README.md` 与 spec 均标注禁止手改。
- **部署包多 169 个小文件** → 均为静态资源，单文件远低于 Workers 25 MiB 限制；客户端不会主动下载未访问的册。

## Migration Plan

1. 新增生成器并生成 `data/mapping/`，提交真源与生成物。
2. 修改 `imageLoader.js` 为按册加载，保留旧导出兼容。
3. 删除 `index.html` 与 `idx.html` 的首页预取，重新生成 `index.html`。
4. 更新 `_headers` 与 `js/mapping.notes.md`。
5. 本地验证：`--dry`、`verify_special_cases.mjs`、`verify_home_perf.mjs`、无头浏览器网络观测。
6. 提交推送；Cloudflare 自动部署后线上复验首页与阅读页。
7. 回滚策略：回退本次提交即可；`js/mapping.json` 仍在，旧版加载器可恢复全量加载。

## Open Questions

（无。）
