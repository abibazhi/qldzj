# Tasks

## 1. 修改音频加载行为

- [x] 1.1 `back/tools/gen_index.mjs`：`<audio>` 改为 `preload="none"`，删除 `window.load` 中的静音 `play()` 调用
- [x] 1.2 运行 `node back/tools/gen_index.mjs --dry`，确认 diff 仅涉及音频相关行
- [x] 1.3 运行 `node back/tools/gen_index.mjs` 重新生成 `index.html`
- [x] 1.4 `idx.html` 做同样的两处修改（`preload="none"`、移除加载时自动播放）

## 2. 增加回归检查

- [x] 2.1 新增 `back/tools/verify_home_perf.mjs`：扫描 `index.html` 与 `idx.html`，断言无 `preload="auto"`、无加载时自动播放，失败时退出码非零

## 3. 验证

- [x] 3.1 运行 `node back/tools/verify_home_perf.mjs`，输出通过
- [x] 3.2 浏览器验证：首访首页 Network 无 MP3 请求；点击音乐按钮可播放，再次点击静音
- [x] 3.3 运行 `openspec validate --all` 通过
