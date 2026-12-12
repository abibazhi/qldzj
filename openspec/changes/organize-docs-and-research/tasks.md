# Tasks

## 1. 建立 research/

- [x] 1.1 新建 `research/` 及 `总部数`、`影印版来源`、`版本与刷印史`、`大藏经概览`、`sources`、`archive` 六个子目录，写 `research/README.md` 说明每个目录放什么；验证 `research/README.md` 列出的目录全部存在
- [x] 1.2 `git mv` `docs/乾隆大藏经总部数研究/` 下的三份 md 与 xlsx 到 `research/总部数/`；验证 `docs/` 下不再有该目录，`git status` 显示为重命名
- [x] 1.3 `git mv` `docs/乾隆大藏经版本考/pdf/` 到 `research/版本与刷印史/pdf/`；验证移动前后都是 33 个 PDF/CAJ
- [x] 1.4 `git mv` 缘起页面、`data/cache/yuanqi.json`、`back/tools/gen_yuanqi.mjs` 到 `research/archive/缘起/`；验证三份文件都在，`docs/` 下不再有缘起 HTML

## 2. 归拢 docs/about/

- [x] 2.1 `git mv` `about.html`、`about.md`、`public/版权声明.html` 到 `docs/about/`；验证三个文件都在新目录
- [x] 2.2 把 `docs/about/about.html` 抓取文章的地址改为 `../乾隆大藏经版本考/乾隆大藏经版本考据.md`；验证本地起静态服务后打开该页能显示正文
- [x] 2.3 把 `docs/about/版权声明.html` 的 `../index.css`、`../index.html` 改为 `../../`；验证“返回目录”与样式可用

## 3. 活链接

- [x] 3.1 把 `back/tools/gen_index.mjs` 页脚里的 `about.html` 改为 `docs/about/about.html`，重跑 `node back/tools/gen_index.mjs`；验证生成的 `index.html` 中链接指向新位置
- [x] 3.2 把 `idx.html` 里的 `public/版权声明.html` 改为 `docs/about/版权声明.html`；验证文件中不再出现旧路径
- [x] 3.3 在 `.assetsignore` 加入 `research/`；验证文件中有该条目
- [x] 3.4 全仓 grep `about.html`、`public/版权声明.html`、`docs/pdf`、`docs/用大藏经自带总目录校对`；验证剩下的都是 3.3 之前有意保留的文档引用

## 4. 收尾

- [x] 4.1 在 `version.md` 记录失效的旧 URL（`docs/pdf/*`、`docs/乾隆大藏经缘起`、`/about.html`）；验证条目存在
- [x] 4.2 运行 `openspec validate --all --strict`；验证无错误

## Workflow follow-up

- 归档本 change 后，再开一个 change 处理数据类文件（`docs/索引异常情况汇总.md`）。
