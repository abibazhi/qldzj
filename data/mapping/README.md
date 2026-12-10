# data/mapping —— 按册拆分的图片映射（生成物）

本目录下的 JSON 全部由生成器产出，**禁止手工编辑**。手改会在下一次运行生成器时被覆盖，`--dry` 也会报告差异。

## 真源

唯一真源是 `js/mapping.json`，结构为 `{卷: {pages, catalog, page0?}}`，卷号为三位补零字符串。

## 生成

```bash
node back/tools/gen_mapping_split.mjs
```

输出：

- `data/mapping/001.json` … `169.json`：每册一个自包含文件，含 `vol`、`pages`、`catalog`、`page0`（仅 001）
- `data/mapping/catalog.json`：全部册的 `catalog` 与 `page0` 汇总，供勘误表、卷目录页使用

## 检查真源与生成物是否同步

```bash
node back/tools/gen_mapping_split.mjs --dry
```

一致时退出码为 0；存在缺失、多余或内容不同的文件时，打印差异并以非零退出码结束。

## 修改映射的流程

1. 编辑 `js/mapping.json`
2. 运行 `node back/tools/gen_mapping_split.mjs`
3. 运行 `node back/tools/gen_mapping_split.mjs --dry`，确认一致
4. 提交 `js/mapping.json` 与本目录的生成物

## 消费方

- 阅读页：`js/imageLoader.js` 只请求当前册的 `data/mapping/{卷号}.json`
- 勘误表、卷目录：只请求 `data/mapping/catalog.json`
