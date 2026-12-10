# Spec Delta

## ADDED Requirements

### Requirement: 首页不预取完整映射
首页 SHALL NOT 在加载后或空闲时主动请求 `js/mapping.json` 或任何 `data/mapping/*` 文件；阅读页所需的映射 SHALL 只在进入阅读页后按册加载。

#### Scenario: 首次打开首页
- **WHEN** 用户首次打开首页且未进入阅读页
- **THEN** 页面不发起任何映射请求

#### Scenario: 从首页进入阅读页
- **WHEN** 用户点击某部经进入阅读页
- **THEN** 阅读页只请求当前册的映射文件
