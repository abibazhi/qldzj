# Spec Delta

## MODIFIED Requirements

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
