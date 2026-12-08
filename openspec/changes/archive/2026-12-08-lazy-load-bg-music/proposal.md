# Proposal

## Why

首页在用户没有任何交互前就会下载背景音乐。`index.html` 与 `idx.html` 中的 `<audio>` 使用 `preload="auto"`，并在 `window.load` 时以静音方式调用 `play()`；该 MP3 实测为 12.4 MB，是首次访问最重的一笔流量，用户不点音乐按钮也照样付出成本。

## What Changes

- `back/tools/gen_index.mjs` 的音频模板由 `preload="auto"` 改为 `preload="none"`，并移除页面加载时的自动 `play()`。
- 重新生成 `index.html`，使其与生成器一致。
- 手写页 `idx.html` 做同样的两处修改（该页没有生成器）。
- 保留现有交互：点击音乐按钮开始加载并播放；再次点击静音。
- 新增 `back/tools/verify_home_perf.mjs`，静态扫描两个首页产物，断言音频不回退到自动预加载/自动播放。

## Capabilities

### New Capabilities

（无。）

### Modified Capabilities

- `index-page`: “背景音乐”需求由“加载后静音自动播放”改为“默认不下载不播放，用户点击后才加载并播放”。

## Impact

- 修改：`back/tools/gen_index.mjs`、`index.html`（生成）、`idx.html`
- 新增：`back/tools/verify_home_perf.mjs`
- 不影响：`js/mapping.json`、`data/`、阅读页与卷索引页
- 首访首页减少约 12.4 MB 的可选音频流量；音乐按钮行为对用户保持可用
