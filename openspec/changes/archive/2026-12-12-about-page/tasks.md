# Tasks

## 1. 写关于页

- [x] 1.1 新建 `docs/about/index.html`，按六段结构写内容，样式内联；验证文件内无 `<script>`、无第三方 CDN 地址
- [x] 1.2 第 4 段按口径写清：1669 部、页码“完全一致”、索引页码与印刷页码不对应、《大清三藏圣教目录》与出版方索引不一致；验证这四点都在文中
- [x] 1.3 加三处深链：版权声明、版本考据、参考资料-出版背景；验证三个链接目标都存在
- [x] 1.4 用本地静态服务打开 `docs/about/index.html`，再用无头浏览器禁用 JavaScript 打开一次；验证六段内容完整显示
- [x] 1.5 在“本站提供什么”只列索引表与勘误表，各给“页面”与“数据”两个链接；验证 `index.html`、`data/sutra_table.js`、`erratum/erratum.json.html`、`erratum/data/erratum.json.js` 在本地静态服务下均返回 200

## 2. 切换入口

- [x] 2.1 把 `back/tools/gen_index.mjs` 页脚里的 `docs/about/about.html` 改为 `docs/about/index.html`，重跑 `node back/tools/gen_index.mjs`；验证生成的 `index.html` 中链接指向新地址
- [x] 2.2 把 `idx.html` 里的版权链接确认指向 `docs/about/版权声明.html`（不变），并在页脚“关于”若存在则指向 `docs/about/index.html`；验证文件中无 `docs/about/about.html`
- [x] 2.3 删除 `docs/about/about.html` 与 `docs/about/about.md`；验证 `docs/about/` 只剩 `index.html` 与 `版权声明.html`

## 3. 收尾

- [x] 3.1 在 `version.md` 记录 `/docs/about/about.html` 失效；验证条目存在
- [x] 3.2 运行 `openspec validate --all --strict`；验证无错误

## Workflow follow-up

- 推送后验证 `/docs/about/` 与页脚入口可访问。
- 《影印版来源》定稿后，补全关于页第 3 段并另开 change。
