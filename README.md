# 番茄钟应用 - 快速开始指南

## 📦 MVP 核心功能已实现！

✅ **Phase 1 & 2**: 完整的项目基础设施
✅ **Phase 3**: 基础计时器 MVP 功能

## 🚀 快速启动

### 1. 安装依赖

```bash
cd path/to/your/project
pnpm install
```

### 2. 启动开发服务器

```bash
# H5 开发模式
pnpm dev:h5

# 微信小程序开发模式
pnpm dev:mp-weixin

# 然后用微信开发者工具打开 dist/dev/mp-weixin 目录
```

### 3. 运行测试

```bash
# 运行所有测试
pnpm test

# 运行测试并生成覆盖率报告
pnpm test:coverage

# 类型检查
pnpm type-check

# 代码格式检查
pnpm lint
```

## 📱 已实现的功能

### 核心计时器 (MVP)
- ✅ 开始/暂停/继续/取消计时
- ✅ 高精度计时引擎 (±100ms)
- ✅ 圆形进度显示 (60 FPS 动画)
- ✅ 倒计时显示 (MM:SS 格式)
- ✅ 完成提醒 (声音 + 振动 + 通知)
- ✅ 后台计时支持
- ✅ 崩溃智能恢复 (5分钟阈值判断)
- ✅ 状态持久化
- ✅ 跨平台适配 (H5、微信小程序、App)

### 基础设施
- ✅ TypeScript 严格模式
- ✅ Pinia 状态管理 + 持久化
- ✅ UnoCSS 原子化样式 + rpx 单位
- ✅ Vitest 单元测试框架
- ✅ 错误日志系统
- ✅ 通用 UI 组件库

## 🔧 项目结构

```
src/
├── composables/          # 业务逻辑 Composables
│   ├── useTimer.ts       # 计时器核心逻辑 ✅
│   ├── useTimerState.ts  # 状态机 ✅
│   ├── useTimerPersist.ts # 持久化 ✅
│   ├── useCrashRecovery.ts # 崩溃恢复 ✅
│   ├── useAudio.ts       # 音频播放 ✅
│   └── useNotification.ts # 通知提醒 ✅
├── services/             # 核心服务
│   ├── timer-engine.ts   # 高精度计时引擎 ✅
│   ├── audio-player.ts   # 音频播放服务 ✅
│   ├── notification.ts   # 通知服务 ✅
│   ├── storage.ts        # 本地存储封装 ✅
│   └── logger.ts         # 错误日志 ✅
├── components/           # UI 组件
│   ├── common/           # 通用组件 ✅
│   │   ├── Button.vue
│   │   ├── Loading.vue
│   │   ├── Empty.vue
│   │   └── Modal.vue
│   └── timer/            # 计时器组件 ✅
│       ├── TimeDisplay.vue
│       ├── CircleProgress.vue
│       └── ActionButtons.vue
├── pages/
│   └── index/index.vue   # 计时器主页 ✅
├── store/
│   ├── index.ts          # Pinia 配置 ✅
│   └── timer.ts          # 计时器 Store ✅
├── models/               # 类型定义 ✅
├── constants/            # 常量定义 ✅
└── utils/                # 工具函数 ✅
```

## ⚠️ 待添加资源

### 1. 音频文件
需要添加 3 个提醒音文件到 `src/static/audio/`:
- bell-1.mp3
- bell-2.mp3
- bell-3.mp3

**临时方案**: 应用会使用系统提示音

### 2. TabBar 图标
需要添加图标到 `src/static/icons/`:
- timer.png / timer-active.png
- history.png / history-active.png
- stats.png / stats-active.png
- settings.png / settings-active.png

**临时方案**: TabBar 可以先只显示文字

详细说明见: `src/static/README.md`

## 🧪 测试覆盖率

当前测试状态:
- ✅ 工具函数测试: 100% 覆盖
- ✅ 服务层测试: 已完成
- ✅ 计时器引擎测试: 已完成
- ⏳ Composables 测试: 待补充
- ⏳ 组件测试: 待补充

## 📊 性能指标

设计目标:
- ⏱ 计时精度: ±100ms
- 🚀 H5 首屏: <1s
- 📱 小程序启动: <2s
- 💾 内存占用: <50MB
- 🎬 动画帧率: 60 FPS

## 🎯 下一步开发

### Phase 4: 历史记录功能 (待实现)
- 任务历史列表
- 统计分析 (今日/本周/本月)
- 数据导出/导入

### Phase 5: 自定义设置 (待实现)
- 工作/休息时长设置
- 提醒方式设置
- 主题切换 (亮色/深色)

### Phase 6: 标签功能 (待实现)
- 创建/编辑标签
- 任务标签关联
- 按标签统计

### Phase 7: 打磨优化 (待实现)
- 性能优化
- 无障碍优化
- 错误处理增强
- 最终测试验证

## 🐛 已知问题

1. **音频文件缺失**: 需要手动添加提醒音
2. **TabBar 图标缺失**: 需要手动添加图标资源
3. **历史记录功能**: 尚未实现,完成后无法保存
4. **设置功能**: 尚未实现,使用默认值(25分钟工作时长)

## 📝 开发规范

- **TDD 流程**: 先写测试,再实现功能
- **TypeScript 严格模式**: 禁止 any 类型
- **代码风格**: 遵循 ESLint + Prettier 规则
- **组件行数**: 每个组件 ≤200 行
- **测试覆盖率**: 核心逻辑 ≥85%

## 💡 提示

1. 首次运行需要安装依赖: `pnpm install`
2. 开发 H5 版本最方便: `pnpm dev:h5`
3. 小程序需要配置 appid (manifest.json)
4. 建议使用 VS Code + Volar 插件
5. 测试前确保 vitest 已安装

## 📚 相关文档

- [项目规范](./specs/001-pomodoro-timer/spec.md)
- [实施计划](./specs/001-pomodoro-timer/plan.md)
- [数据模型](./specs/001-pomodoro-timer/data-model.md)
- [技术调研](./specs/001-pomodoro-timer/research.md)
- [任务清单](./specs/001-pomodoro-timer/tasks.md)
- [进度报告](./specs/001-pomodoro-timer/PROGRESS.md)

---

**祝开发愉快! 🍅**

