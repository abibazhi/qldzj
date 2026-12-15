# Proposal

## Why

站上的问题目前靠记忆和临时沟通处理：发现一处注释与实际条数不符、某个链接指向过期地址，往往要等改到那一块才想起来。工作区里有生成器、自检脚本与 OpenSpec，但没有一个地方集中记录「已经发现、尚未修复」的问题，也没有约定发现之后该写在哪。

维护者希望把缺陷当资产来管理：发现一条记一条，按状态跟踪，有时间再修。与此同时，这类问题的常见来源是「文档里写死的数字与数据脱节」——例如 `erratum/data/erratum.add.json.js` 头注释写「共 99 条记录」，数组实际 100 条。

## What Changes

- 新增能力 `defect-management`，规定缺陷登记的位置、字段与状态流转：`openspec/defects.md` 为唯一清单，状态限 `open`、`fixed`、`wontfix`。
- 新增 `openspec/defects.md` 并在其中登记第一条缺陷（D-001：增补勘误条数注释 99 与实际 100 不符）。
- 规定「声明的计数与数据一致」：文档、代码注释与页面中写出的条目数必须与数据文件的实际条数一致，无法保证时改为不写具体数字；可自动校验的计数优先加入 `back/tools/verify_special_cases.mjs`。

本变更只建立记录与约定，不修复 D-001；修复按清单状态单独推进。

## Capabilities

### New Capabilities

- `defect-management`：缺陷清单的位置、字段、状态流转，以及声明计数与数据一致的要求。

### Modified Capabilities

（无。）

## Impact

- 新增 `openspec/defects.md`：缺陷清单本体，首条为 D-001。
- 新增 `openspec/specs/defect-management/spec.md`（由本变更的 delta 归档生成）。
- 不涉及页面、数据真源或生成器；`back/tools/verify_special_cases.mjs` 是否加断言由修复 D-001 时决定。
