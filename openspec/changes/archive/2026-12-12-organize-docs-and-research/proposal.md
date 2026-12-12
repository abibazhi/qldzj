# Proposal

## Why

`docs/` 现在有点乱，具体是这几件事：

- **研究和发布混在一起**：`docs/` 同时放着研究正文、xlsx 素材和 33 份 PDF，整个目录都随站点发布，读者能直接翻到没整理完的材料。
- **“关于”名不副实**：页脚写“关于”，点开是《乾隆大藏经版本考据》；真正讲本站的 `about.md` 反而没有任何页面引用。
- **两个首页页脚不一样**：`index.html` 第三项叫“关于”，`idx.html` 第三项是“版权声明”。
- **上次调整目录后链接没跟上**：`README.md`、`about.html`、`部数与卷册数之辨.md`、`索引异常情况汇总.md` 里还有旧的 `docs/` 路径。
- **多了一个没人用的页面**：`乾隆大藏经缘起.html` 由 xlsx 生成，源表已 153 条、页面还是 112 条，也没有任何入口指向它。

## What Changes

先把文件分成三类，后面的动作都按这个分法走：

- **数据类**：站点运行和索引核对依赖的东西——真源、生成物、特例与裁决总账（`data/`、`js/mapping.json`、`back/tools/`、`docs/索引异常情况汇总.md`）。
- **发布文档**：给读者看的说明页。
- **研究文档**：素材和未定稿。

本次只把“发布文档”和“研究文档”归位；数据类文件暂留原处，另开 change 处理。只搬文件，不改内容，不写结论。

- 新建 `research/`，按 总部数 / 影印版来源 / 版本与刷印史 / 大藏经概览 分四个子目录，把 `docs/` 里的研究正文、xlsx、PDF 挪进去；`research/README.md` 说明每个目录放什么。
- `research/` 加入 `.assetsignore`（Cloudflare 不再上传）；GitHub Pages 仍能访问，但不在站点导航里出现。
- 新建 `docs/about/`，把关于相关文件原样移进去：`about.html`、`about.md`、`public/版权声明.html`。
- 只改仍然可用的链接，让它指向新位置；原本就坏、或本身不一致的链接保持原状（`README.md` 里旧的 `docs/参考资料-出版背景.md`、两个首页页脚的差异都不动）。
- 缘起页面不再维护，但**不删除**：页面、`data/cache/yuanqi.json`、生成器一并移入 `research/archive/缘起/`。

## Capabilities

### New Capabilities

- `doc-organization`: 数据 / 发布 / 研究三类文件的归属规则。

### Modified Capabilities

（无。）

## Impact

- 新增：`research/**`（含 `archive/缘起/`）、`docs/about/**`
- 移动：研究文档、xlsx、PDF；`about.html`、`about.md`、`public/版权声明.html`
- 修改：`index.html`（生成）、`idx.html`、`back/tools/gen_index.mjs`、`docs/about/about.html`、`docs/about/版权声明.html`、`.assetsignore`、`version.md`
- 不动：`docs/索引异常情况汇总.md`、`README.md` 里的旧链接、两个首页页脚的差异
- 对外影响：`docs/pdf/*`、`docs/乾隆大藏经缘起`、`/about.html` 等旧链接部署后会 404
