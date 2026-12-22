# Spec Delta

## Purpose

规定影印版全部页面的按册浏览方式：以物理分册为一级入口，按册展开全部页号，并在页内灯箱中查看扫描图，使读者能沿影印版原有册页顺序查找图片。

## ADDED Requirements

### Requirement: 按册入口

页面 SHALL 以影印版物理分册为一级导航，列出第 1–168 册与第 169 册勘误表，共 169 个入口；每个入口 SHALL 标明册号，第 169 册 SHALL 标明为勘误表。

#### Scenario: 打开全部页面浏览页

- **WHEN** 读者从关于页进入全部页面浏览页
- **THEN** 页面显示第 1 至第 169 册共 169 个入口

#### Scenario: 选择勘误表

- **WHEN** 读者选择第 169 册入口
- **THEN** 页面进入勘误表的页列表，而不是正文册列表

### Requirement: 册内页列表

选择某册后，页面 SHALL 列出该册全部页号：第 1 册以第 0 页《大清三藏圣教目录》封面起头，随后为第 1 页至该册总页数；其余正文册从第 1 页至该册总页数；第 169 册列出第 1 至 62 页。

#### Scenario: 查看第 1 册

- **WHEN** 读者选择第 1 册
- **THEN** 页列表首先显示第 0 页封面，随后显示第 1 页至第 660 页

#### Scenario: 查看最大册

- **WHEN** 读者选择第 162 册
- **THEN** 页列表显示第 1 页至第 1085 页

#### Scenario: 查看勘误表

- **WHEN** 读者选择第 169 册
- **THEN** 页列表显示第 1 页至第 62 页

### Requirement: 按需加载

首屏 SHALL 只加载册页数数据；选择册 SHALL NOT 请求图片或该册映射；打开某一页时 SHALL 才加载该页所在册的映射。

#### Scenario: 首次打开

- **WHEN** 读者首次打开全部页面浏览页
- **THEN** 页面不请求 `js/mapping.json`、`data/mapping/*` 或任何扫描图

#### Scenario: 展开某册

- **WHEN** 读者选择第 38 册
- **THEN** 页面显示第 1 至 768 页的页号，但不请求第 38 册映射或图片

#### Scenario: 打开某一页

- **WHEN** 读者点击第 38 册第 237 页
- **THEN** 页面只加载 `data/mapping/038.json`，并显示该页扫描图

### Requirement: 页内灯箱

点击页号 SHALL 在页内灯箱中显示该页扫描图，并标明册号与页号；灯箱 SHALL 提供上一页、下一页与关闭操作，支持左右方向键与 Escape；翻页 SHALL 限于当前册。

#### Scenario: 打开一页

- **WHEN** 读者点击第 2 册第 460 页
- **THEN** 页面在灯箱中显示第 2 册第 460 页扫描图

#### Scenario: 在灯箱内翻页

- **WHEN** 读者在灯箱中按右方向键或点击下一页
- **THEN** 页面显示当前册的下一页；到该册末页时不再前进

#### Scenario: 关闭灯箱

- **WHEN** 读者按 Escape 或点击关闭
- **THEN** 灯箱关闭并回到当前册的页列表

### Requirement: 图源回退

图片 SHALL 通过 `js/imageLoader.js` 解析，并沿用 R2、ImgBB、GitHub 的现有回退顺序；全部图源失败时 SHALL 显示失败提示，MUST NOT 留下空白画面。

#### Scenario: 主图源失败

- **WHEN** 当前页的 R2 图片加载失败
- **THEN** 页面依次尝试 ImgBB 与 GitHub

#### Scenario: 全部图源失败

- **WHEN** 当前页的所有图源都不可用
- **THEN** 灯箱显示该页暂不可用的提示

### Requirement: 深链定位

页面 SHALL 接受 `vol` 与 `page` 查询参数：提供 `vol` 时 SHALL 直接进入对应册的页列表；同时提供 `page` 时 SHALL 打开对应页的灯箱。

#### Scenario: 深链到某册

- **WHEN** 读者打开 `pages.idx.html?vol=038`
- **THEN** 页面直接显示第 38 册的页列表

#### Scenario: 深链到某页

- **WHEN** 读者打开 `pages.idx.html?vol=038&page=237`
- **THEN** 页面直接打开第 38 册第 237 页的灯箱

### Requirement: 托管说明与下载入口

页面 SHALL 在页列表区域说明图片托管于 Cloudflare R2，并 SHALL 为当前选中的册提供「GitHub 下载本册」链接，指向按三位册号命名的 GitHub 仓库；未选册时 SHALL NOT 显示当前册下载链接。

#### Scenario: 选中某册

- **WHEN** 读者选择第 38 册
- **THEN** 页面显示托管说明与指向 `https://github.com/abibazhi/038` 的「GitHub 下载本册」链接

#### Scenario: 首次打开

- **WHEN** 读者首次打开全部页面浏览页
- **THEN** 托管说明可见，但当前册下载链接不显示

### Requirement: 桌面布局

页面 SHALL 按桌面视口排版，册入口与页号网格在 1024px 及以上视口完整显示，页面不出现横向滚动。

#### Scenario: 在桌面查看

- **WHEN** 视口宽度为 1280px 或 1024px
- **THEN** 169 个册入口与当前册页号完整显示，页面不出现横向滚动
