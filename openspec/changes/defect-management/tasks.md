# Tasks

## 1. 清单落地

- [x] 1.1 新增 `openspec/defects.md`，写入清单格式与状态说明；验证：文件首屏可见字段说明与表头
- [x] 1.2 登记 D-001（`erratum/data/erratum.add.json.js` 注释 99 与实际 100 不符），状态 `open`；验证：`grep -n "D-001" openspec/defects.md` 命中

## 2. 规范落库

- [ ] 2.1 归档本变更的 delta，生成 `openspec/specs/defect-management/spec.md`；验证：`openspec show defect-management --type spec` 列出两条 requirement

## 3. 后续修复（可另行安排）

- [ ] 3.1 修复 D-001：注释改为 100，或删去计数只留「数据来源」；验证：`node -e "import('./erratum/data/erratum.add.json.js').then(m=>console.log(m.erratumAddData.items.length))"` 与注释一致
- [ ] 3.2 视情况在 `back/tools/verify_special_cases.mjs` 加入关键计数断言（如增补勘误条数）；验证：改动计数后脚本以非零退出码结束

## Workflow follow-up

- 若后续把「缺陷清单」当作常规流程的一部分，可在 `openspec/config.yaml` 的 `context` 加一行指路（需维护者确认措辞）。
