# Proposal

## Why

仓库已有稳定的数据真源、生成脚本和页面结构，但这些约定只散落在 README、`data/README.md`、代码注释与 commit 里。没有一份“系统当前应该怎样”的可校验描述，任何改动都只能靠人回忆上下文，也无法判断一次改动是否破坏了既有约定。本次改动为现有系统建立基线 specs，不做任何功能变更。

## What Changes

- 新增 3 个能力基线 spec，描述系统当前已实现的行为（不是新增行为）：
  - `build-pipeline`：真源 `data/sutra_table.js` 与各生成物之间的唯一来源关系、生成器职责、产物禁止手改
  - `image-loading`：`js/mapping.json` 的结构、按册取图与多源回退、阅读页加载方式
  - `index-page`：首页目录的两种形态（静态生成 `index.html` / 脚本渲染 `idx.html`）、链接入口、音频行为
- 不修改任何项目代码、数据或页面产物。
- 把 README 中的一致性优先级与边界编号（第 0 部经、第 169 册）作为 spec 的约束性上下文记录。

## Capabilities

### New Capabilities

- `build-pipeline`: 唯一真源、生成器与生成物之间的责任边界，以及“产物禁止手改”的约定
- `image-loading`: 阅读页图片映射数据的结构与加载/回退规则
- `index-page`: 首页目录页的组成、导航入口与音频交互

### Modified Capabilities

（无。本次只建立基线，不改变任何现有需求。）

## Impact

- 仅新增 `openspec/specs/` 下的描述性文件，以及本 change 的规划文档。
- 不影响 `index.html`、`public/`、`data/`、`js/` 等任何运行时代码或数据。
- 后续功能改动将以这些基线为参照，通过 change 的 spec delta 修改。
