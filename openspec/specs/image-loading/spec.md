# image-loading Specification

## Purpose

规定阅读页如何按“册-页”定位并加载图片：图片映射的唯一数据来源、按册取图的索引规则、页码边界，以及多个图源之间的回退顺序与最近成功源复用。

## Requirements

### Requirement: 映射入口唯一
全站图片解析 SHALL 通过 `js/imageLoader.js` 完成。阅读页映射数据 SHALL 来自按册生成的 `data/mapping/{卷号}.json`；这些文件由唯一真源 `js/mapping.json` 生成，字段含义保持 `{卷: {pages, catalog, page0}}`，卷号为三位补零字符串。

#### Scenario: 按册页取图
- **WHEN** 阅读页请求第 38 册第 532 页的图片
- **THEN** 系统从 `data/mapping/038.json` 的 `pages[531]` 取该页的 ImgBB 标识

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

### Requirement: 页码边界
第 0 页（封面）SHALL 由映射的 `page0` 字段提供，且仅 `"001"` 卷存在该字段。第 169 册 SHALL 作为勘误表提供 62 页映射。

#### Scenario: 打开第 0 部经封面
- **WHEN** 用户请求第 1 册第 0 页
- **THEN** 系统使用 `"001".page0` 作为图片来源

### Requirement: 图源回退
系统 SHALL 按运行环境选择图源优先级：Cloudflare 环境为 R2、ImgBB、GitHub；本地环境为相对路径 GitHub、ImgBB、R2。某个源失败时 SHALL 依次尝试下一个候选源。

#### Scenario: 主源失败
- **WHEN** 当前候选源加载超时或出错
- **THEN** 系统记录失败并尝试下一个候选源

### Requirement: 最近成功源复用
系统 SHALL 记住最近一次成功的自有源（R2 或 GitHub）并优先复用。复用失败时 SHALL 回退到常规候选顺序。

#### Scenario: 翻到下一页
- **WHEN** 上一页通过 R2 成功加载
- **THEN** 下一页先尝试 R2，超时后再尝试其他候选源
