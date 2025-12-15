# 静态资源说明

## 音频文件 (src/static/audio/)

需要添加以下提醒音文件:

1. **bell-1.mp3** - 清脆的铃声(默认)
2. **bell-2.mp3** - 柔和的提示音
3. **bell-3.mp3** - 舒缓的音乐

### 音频要求
- 格式: MP3
- 时长: 2-5 秒
- 大小: < 100KB
- 音质: 清晰、不刺耳

### 音频资源推荐来源
- [Freesound](https://freesound.org/) - 免费音效库
- [Pixabay Music](https://pixabay.com/music/) - 免费音乐素材
- [Zapsplat](https://www.zapsplat.com/) - 免费音效

## TabBar 图标 (src/static/icons/)

需要添加以下图标文件:

### 计时器图标
- **timer.png** - 未选中状态 (64x64px)
- **timer-active.png** - 选中状态 (64x64px)

### 历史记录图标
- **history.png** - 未选中状态 (64x64px)
- **history-active.png** - 选中状态 (64x64px)

### 统计图标
- **stats.png** - 未选中状态 (64x64px)
- **stats-active.png** - 选中状态 (64x64px)

### 设置图标
- **settings.png** - 未选中状态 (64x64px)
- **settings-active.png** - 选中状态 (64x64px)

### 图标要求
- 格式: PNG (透明背景)
- 尺寸: 64x64px (或 128x128px @2x)
- 风格: 简约、现代、一致
- 颜色: 
  - 未选中: #7A7E83
  - 选中: #3B82F6

### 图标资源推荐
- [Iconify](https://icon-sets.iconify.design/) - 开源图标库
- [Font Awesome](https://fontawesome.com/icons) - 免费图标
- [Feather Icons](https://feathericons.com/) - 简约风格图标
- [Heroicons](https://heroicons.com/) - Tailwind 官方图标

## 临时解决方案

在正式图标和音频添加前,应用会使用:
- **文字 TabBar**: 无图标,仅显示文字
- **默认系统提示音**: 使用 uni.showToast 提示

## 添加步骤

1. 下载或设计资源文件
2. 将文件放入对应目录
3. 确保文件名与配置文件中的路径一致
4. 重新编译项目

---

**注意**: 请确保所有资源符合版权要求,推荐使用 CC0 或免费商用的资源。

