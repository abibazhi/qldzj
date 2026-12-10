# Spec Delta

## ADDED Requirements

### Requirement: 映射拆分生成
`data/mapping/{卷号}.json` 与 `data/mapping/catalog.json` SHALL 由 `back/tools/gen_mapping_split.mjs` 从唯一真源 `js/mapping.json` 生成，MUST NOT 被手工编辑。生成器 SHALL 校验卷号齐全、每册 `pages` 长度与 `data/cache/page_counts.json` 一致，并支持 `--dry`；`--dry` 发现生成结果与现有文件不一致时 SHALL 以非零退出码结束。

#### Scenario: 修改映射后重新生成
- **WHEN** 维护者修改 `js/mapping.json` 并运行生成器
- **THEN** `data/mapping/` 下对应册文件更新，且 `--dry` 显示一致

#### Scenario: 忘记重新生成
- **WHEN** `js/mapping.json` 已变更但 `data/mapping/` 未更新
- **THEN** `gen_mapping_split.mjs --dry` 报告差异并以非零退出码结束

#### Scenario: 直接手改生成物
- **WHEN** 有人手工修改 `data/mapping/001.json` 后运行 `--dry`
- **THEN** 生成器报告差异并以非零退出码结束
