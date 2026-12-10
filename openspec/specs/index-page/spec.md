# index-page Specification

## Purpose

规定首页目录页的内容组织与导航入口：两种首页形态、经目双入口、部类快速跳转与背景音乐开关，使用户可以从经目进入阅读页或卷索引页。

## Requirements

### Requirement: 两种首页形态
首页 SHALL 同时提供 `index.html` 与 `idx.html` 两种形态：前者内联全量经目静态输出，后者在浏览器中加载缓存切片后渲染。两者 SHALL 展示同一套经目数据。

#### Scenario: 打开脚本渲染版
- **WHEN** 用户打开 `idx.html`
- **THEN** 页面从 `data/cache/sutras.json` 等切片渲染经目表格

### Requirement: 经目入口
每个经目行 SHALL 提供两个入口：经名链接进入阅读页 `public/sutra.html?start=&end=&sutra=`，`☰` 链接进入卷索引页 `public/sutra{N}.idx.html`。

#### Scenario: 进入卷索引
- **WHEN** 用户点击某部经的 `☰` 链接
- **THEN** 系统打开该经对应的卷索引页

#### Scenario: 第 0 部经
- **WHEN** 用户查看第 0 部经所在行
- **THEN** 经号列为空，但经名与卷索引入口仍可用

### Requirement: 部类快速跳转
首页 SHALL 按部类提供快速跳转锚点，点击后定位到该部类的首行。

#### Scenario: 跳转到部类
- **WHEN** 用户点击“大乘般若部”
- **THEN** 页面滚动到该部类的锚点行

### Requirement: 背景音乐
首页 SHALL 提供背景音乐开关。页面加载后 SHALL NOT 下载或播放音频；用户点击按钮 SHALL 才开始加载并播放，再次点击 SHALL 静音。

#### Scenario: 首次打开首页
- **WHEN** 用户首次打开首页且尚未点击音乐按钮
- **THEN** 页面不发起音频请求，也不开始播放

#### Scenario: 点击播放
- **WHEN** 用户点击音乐按钮
- **THEN** 页面开始加载音频并播放

#### Scenario: 切换声音
- **WHEN** 音频正在播放且用户再次点击音乐按钮
- **THEN** 音频切换为静音并继续播放

### Requirement: 首页不预取完整映射
首页 SHALL NOT 在加载后或空闲时主动请求 `js/mapping.json` 或任何 `data/mapping/*` 文件；阅读页所需的映射 SHALL 只在进入阅读页后按册加载。

#### Scenario: 首次打开首页
- **WHEN** 用户首次打开首页且未进入阅读页
- **THEN** 页面不发起任何映射请求

#### Scenario: 从首页进入阅读页
- **WHEN** 用户点击某部经进入阅读页
- **THEN** 阅读页只请求当前册的映射文件
