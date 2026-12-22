# Tasks

## 1. 浏览页

- [x] 1.1 新增 `pages.idx.html`：静态壳页加载 `data/cache/page_counts.json`，列出第 1–168 册与第 169 册勘误表共 169 个入口；验证：本地打开页面可见 169 个册入口，第 169 册标为勘误表
- [x] 1.2 实现册内页列表：第 1 册从第 0 页《大清三藏圣教目录》封面起头，其余正文册从第 1 页起，第 169 册为第 1–62 页；验证：第 1、162、169 册分别显示 0–660、1–1085、1–62 页
- [x] 1.3 实现页内灯箱：点击页号通过 `js/imageLoader.js` 按需加载当前册映射并显示图片，提供上一页、下一页、关闭、左右方向键与 Escape；验证：打开第 2 册第 460 页可显示图片并在册内翻页
- [x] 1.4 实现 `?vol=` 与 `?page=` 深链：打开 `pages.idx.html?vol=038` 显示第 38 册页列表，追加 `&page=237` 直接打开灯箱；验证：两种地址均按预期定位
- [x] 1.5 为桌面视口设置册入口与页号网格样式；验证：1280px 与 1024px 下页面完整显示且无横向滚动

## 2. 入口与文档

- [x] 2.1 在 `docs/about/index.html` 的「龙藏影印版全部图片」入口列加入「按册浏览全部页面」链接；验证：链接指向 `pages.idx.html` 且可打开
- [x] 2.2 更新 `js/mapping.notes.md` 或 `data/README.md` 中的消费方说明，登记 `pages.idx.html` 使用 `page_counts.json` 与按册映射；验证：文档中出现新页面与数据来源说明
- [x] 2.3 将 `docs/about/index.html` 的「本站提供什么」改为一张四列表格，分上下两组并以空行分隔，移除下载栏；验证：上组三行列入口为按册浏览全部页面、影印版索引、第 169 册影像，下组三行各给出网页与数据链接及原始数据来源
- [x] 2.4 在 `pages.idx.html` 加入 Cloudflare R2 托管说明与随选中册变化的「GitHub 下载本册」链接；验证：未选册时链接隐藏，选中第 38 册时指向 `https://github.com/abibazhi/038`
- [x] 2.5 同步 `about-page` 与 `page-browser` 的 delta 规范；验证：`openspec validate --all --strict` 通过

## 3. 验证

- [x] 3.1 以本地静态服务和无头浏览器验证首屏不请求 `js/mapping.json`、`data/mapping/*` 或扫描图；展开册后仍不请求映射，打开页后才请求当前册映射
- [x] 3.2 运行 `openspec validate --all --strict`；验证：退出码为 0

## Workflow follow-up

- 提交后部署并复查关于页入口与新页面；确认图片回退在线上可用。
