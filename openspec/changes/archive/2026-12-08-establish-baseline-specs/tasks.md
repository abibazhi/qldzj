# Tasks

## 1. 基线核对

- [x] 1.1 对照 `README.md`、`data/README.md` 与 `docs/索引异常情况汇总.md`，确认三份基线 spec 与现有约定一致
- [x] 1.2 确认三份 spec 只描述当前已有行为，没有引入新需求

## 2. 校验与归档

- [x] 2.1 运行 `openspec validate --all`，确认基线与 change 均通过校验
- [x] 2.2 归档本 change，使 `openspec/specs/` 生成正式基线
