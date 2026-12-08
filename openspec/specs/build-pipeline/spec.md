# build-pipeline Specification

## Purpose

规定唯一真源、生成器与生成物之间的责任边界：经目与卷表只在 data/sutra_table.js 维护，页面与缓存切片均由脚本从真源生成，使数据可追溯、产物可随时重建。

## Requirements

### Requirement: 唯一真源
系统 SHALL 以 `data/sutra_table.js` 作为经目与卷表的唯一手维护数据源。浏览器 SHALL NOT 直接加载该文件，而是读取由它生成的产物。

#### Scenario: 修改经目
- **WHEN** 维护者需要修改某部经的页码或经名
- **THEN** 修改只发生在 `data/sutra_table.js`，并通过生成器刷新产物

### Requirement: 生成物的来源
首页、卷索引壳页、缓存切片与站点地图 SHALL 分别由 `back/tools/gen_index.mjs`、`gen_sutra_idx.mjs`、`gen_cache.mjs`、`gen_sitemap.mjs` 从真源生成。这些产物 MUST NOT 被手工编辑。

#### Scenario: 直接修改产物
- **WHEN** 有人手工编辑 `index.html` 后再次运行 `gen_index.mjs`
- **THEN** 手工修改被真源内容覆盖

### Requirement: 缓存切片
目录页使用的 `data/cache/sutras.json`、`category_map.json`、`page_counts.json`、`multi_vol.json` SHALL 由 `gen_cache.mjs` 从真源生成，并在真源变更后重新生成。

#### Scenario: 真源新增一部经
- **WHEN** 真源新增经目并运行 `gen_cache.mjs`
- **THEN** `data/cache/sutras.json` 包含该经目

### Requirement: 数据自检
`back/tools/verify_special_cases.mjs` SHALL 校验图片映射与册页数的一致性、边界编号与特例，并在发现违规时以非零退出码结束。

#### Scenario: 页数不一致
- **WHEN** `js/mapping.json` 中某册的 `pages` 长度与 `VOLUME_PAGE_COUNTS` 不等
- **THEN** 自检脚本报告该项失败并以非零退出码结束
