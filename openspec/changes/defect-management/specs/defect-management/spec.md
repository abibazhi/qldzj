# Spec Delta

## Purpose

规定项目内已知缺陷的登记与跟踪方式，并以「声明的计数与数据一致」约束文档、注释与页面中的数字，使问题可发现、可查询、可在合适的时间修复。

## ADDED Requirements

### Requirement: 缺陷登记

项目 SHALL 在 `openspec/defects.md` 维护已知缺陷清单。发现缺陷时 SHALL 追加一条记录；每条 SHALL 包含编号、发现日期、位置、现象、影响、状态与处理方式。状态 SHALL 限于 `open`（待修）、`fixed`（已修）、`wontfix`（不修）三种。

#### Scenario: 发现新缺陷

- **WHEN** 维护者或 agent 发现文档、数据、页面与应然不符
- **THEN** 在 `openspec/defects.md` 追加一条 `D-###` 记录，状态为 `open`，写明位置与影响，不在当次顺手修改也可以

#### Scenario: 修复缺陷

- **WHEN** 某条缺陷被修复
- **THEN** 状态改为 `fixed` 并注明修复提交；决定不修时改为 `wontfix` 并写明理由

#### Scenario: 查当前待修项

- **WHEN** 维护者想安排修复时间
- **THEN** 按状态筛选 `openspec/defects.md` 即可得到全部 `open` 项

### Requirement: 声明的计数与数据一致

文档、代码注释与页面中给出的条目数（如「共 N 条」「N 部」）SHALL 与对应数据文件的实际条数一致。数据变更时 SHALL 同步更新这些计数，或改为不写具体数字而指向数据文件。可自动校验的计数 SHALL 优先加入 `back/tools/verify_special_cases.mjs` 的断言。

#### Scenario: 注释与实际条数不符

- **WHEN** 某数据文件的头注释写「共 N 条」，而数组实际长度不是 N
- **THEN** 该差异按缺陷登记；修复时把注释改为实际条数，或删去具体数字
