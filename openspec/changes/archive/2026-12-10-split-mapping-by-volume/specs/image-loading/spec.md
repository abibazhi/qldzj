# Spec Delta

## MODIFIED Requirements

### Requirement: 映射入口唯一
全站图片解析 SHALL 通过 `js/imageLoader.js` 完成。阅读页映射数据 SHALL 来自按册生成的 `data/mapping/{卷号}.json`；这些文件由唯一真源 `js/mapping.json` 生成，字段含义保持 `{卷: {pages, catalog, page0}}`，卷号为三位补零字符串。

#### Scenario: 按册页取图
- **WHEN** 阅读页请求第 38 册第 532 页的图片
- **THEN** 系统从 `data/mapping/038.json` 的 `pages[531]` 取该页的 ImgBB 标识

## REMOVED Requirements

### Requirement: 全量映射加载
**Reason**: 全量加载 1.45 MB 是首图等待的主要来源，已改为按册加载。
**Migration**: 阅读页改用 `data/mapping/{卷号}.json`；目录页改用 `data/mapping/catalog.json`。旧页面在缓存期内仍可使用保留的 `js/mapping.json`。

## ADDED Requirements

### Requirement: 按册加载映射
阅读页 SHALL 在首次需要某册图片时只加载该册的 `data/mapping/{卷号}.json`，SHALL NOT 因加载某一册而请求其他册的映射。同一页面会话内每册 SHALL 只请求一次；加载失败时 SHALL 允许重试。

#### Scenario: 首次翻页
- **WHEN** 用户打开第 38 册阅读页并请求第一张图片
- **THEN** 系统只请求 `data/mapping/038.json`，并在其完成前不显示图片

#### Scenario: 切换到另一册
- **WHEN** 用户从第 38 册翻到第 39 册
- **THEN** 系统只请求 `data/mapping/039.json`，已加载的 038 保持可用

#### Scenario: 加载较慢
- **WHEN** 当前册映射加载超过 300 毫秒仍未完成
- **THEN** 页面显示“正在加载初始化数据”提示

#### Scenario: 加载失败后重试
- **WHEN** 当前册映射请求失败
- **THEN** 系统 SHALL 允许同一页面会话再次请求该册

### Requirement: 目录页映射
勘误表与卷目录页 SHALL 在打开时通过 `data/mapping/catalog.json` 获取多册 C 图与 `page0` 映射，SHALL NOT 在打开时加载整册正文映射。若正文页图片加载失败需要 ImgBB 兜底，SHALL 只加载该页所在册。

#### Scenario: 打开卷目录
- **WHEN** 用户打开卷目录并解析某册 C1 图
- **THEN** 系统从 `data/mapping/catalog.json` 读取该册 `catalog`，不请求该册正文 `pages`

#### Scenario: 打开勘误表
- **WHEN** 用户打开勘误表页面
- **THEN** 系统只加载 `data/mapping/catalog.json`

#### Scenario: 勘误表正文页兜底
- **WHEN** 勘误表页面中某张正文页图片加载失败并触发降级
- **THEN** 系统只加载该页所在册，例如 `data/mapping/169.json`，并保留 ImgBB 候选
