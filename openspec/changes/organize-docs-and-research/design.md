# Design

## Context

- `docs/` 目前 44 个文件、34 MB，研究正文、xlsx 素材和 PDF 混在一起，全部随站点发布。
- Cloudflare 按 `.assetsignore` 上传（`assets.directory` 为 `.`）；GitHub Pages 按分支原样发布，不读该文件。
- `about.html` 用 marked.js 在浏览器里抓 md 渲染；`版权声明.html` 放在 `public/`。
- 动机见 `proposal.md - Why`。

## Goals / Non-Goals

**Goals:** 研究文档进 `research/`，关于相关文件进 `docs/about/`，仍然可用的站内链接跟着改到新位置。

**Non-Goals:** 不重写关于页、不统一两个首页页脚、不修已经坏掉的链接、不写研究结论。

## Decisions

### 1. `research/` 放仓库根目录
`.assetsignore` 一次排除即可；GitHub Pages 仍能访问 `research/`，接受，不加入导航。

### 2. `docs/about/` 只做归拢
`about.html`、`about.md`、`版权声明.html` 原样移入，不改成静态页。
移动后两处相对路径必须跟着改，否则页面打不开：
- `about.html` 抓取文章改为 `../乾隆大藏经版本考/乾隆大藏经版本考据.md`。
- `版权声明.html` 的 `../index.css`、`../index.html` 改为 `../../`。

### 3. 只改活链接
`index.html` 与 `gen_index.mjs` 里的 `about.html` 改指 `docs/about/about.html`；`idx.html` 的 `public/版权声明.html` 改指 `docs/about/版权声明.html`。
`README.md` 里旧的 `docs/参考资料-出版背景.md` 与两个页脚的差异保持原样，不在本次处理。

### 4. 缘起整链归档
页面、`data/cache/yuanqi.json`、`back/tools/gen_yuanqi.mjs` 移入 `research/archive/缘起/`，不删除。

## Risks / Trade-offs

- 旧 URL 404（`docs/pdf/*`、`docs/乾隆大藏经缘起`、`/about.html`）→ 在 `version.md` 记一笔。
- `docs/about/about.html` 仍依赖 CDN 与 JavaScript，关掉脚本不显示 → 接受，本次不改。
- 两个首页页脚仍不一致 → 故意不动，留给以后。
- 仓库里 `docs/` 下的 `.swp` 与 `.~lock...xlsx#` 可能是正在编辑的文件 → 不动。

## Migration Plan

1. 建 `research/` 目录结构，`git mv` 研究文档、xlsx、PDF。
2. `git mv` 缘起三个文件到 `research/archive/缘起/`。
3. `git mv` 三个 about 相关文件；改两处相对路径。
4. 改页脚链接并重跑 `gen_index.mjs`；在 `.assetsignore` 加 `research/`。
5. 全仓 grep 检查活链接，提交。

## Open Questions

无。
