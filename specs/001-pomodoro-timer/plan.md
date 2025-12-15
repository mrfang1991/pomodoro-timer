# Implementation Plan: 番茄钟时间管理系统

**Branch**: `001-pomodoro-timer` | **Date**: 2025-12-14 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-pomodoro-timer/spec.md`

## Summary

实现一个跨平台(H5、微信小程序、App)的番茄钟时间管理应用,核心功能包括:
- **P1 (MVP)**: 基础计时器操作(开始/暂停/继续/取消/完成)、倒计时显示、时间结束提醒(声音+振动)
- **P2**: 历史记录与统计(任务列表、今日/本周/本月统计、平均时长分析)
- **P3**: 自定义设置(工作时长、休息时长、提醒音类型、振动开关、自动开始休息)
- **P4**: 任务标签与分类(创建标签、按标签筛选、标签统计)

**技术方案**: 使用 UniApp 跨平台框架(Vite + Vue 3 Composition API) + Pinia 状态管理 + UnoCSS 原子化样式 + uni.storage 本地持久化。采用单调时钟确保计时精度(±100ms),支持后台计时和崩溃智能恢复。

## Technical Context

**Language/Version**: TypeScript 5.x + Vue 3.4+ (Composition API) + UniApp 3.x  
**Primary Dependencies**: 
  - @dcloudio/uni-app (UniApp 核心)
  - vue 3.4+ (视图层)
  - pinia 2.x (状态管理)
  - @unocss/preset-uno (原子化 CSS)
  - vitest (单元测试)
  - @vue/test-utils (组件测试)

**Storage**: uni.storage (轻量级键值存储,≤10MB) + 考虑 IndexedDB (历史记录 >1000 条时)  
**Testing**: Vitest (单元测试 + Composables 测试) + @vue/test-utils (组件测试) + @dcloudio/uni-automator (E2E 跨平台测试)  
**Target Platform**: H5 (浏览器) + 微信小程序 + App (iOS/Android via uni-app-plus)  
**Project Type**: Mobile (cross-platform UniApp)  
**Performance Goals**: 
  - 启动: H5 首屏 <1s, 小程序冷启动 <2s, App 冷启动 <3s
  - 运行: 60 FPS 动画, 计时精度 ±100ms, 按钮响应 <100ms
  - 内存: ≤50MB/页面

**Constraints**: 
  - 小程序主包 ≤2MB (超出需分包)
  - 支持完全离线运行(无网络依赖)
  - 使用 rpx 响应式单位(跨屏幕尺寸适配)
  - 条件编译处理平台差异(#ifdef MP-WEIXIN / H5 / APP-PLUS)

**Scale/Scope**: 
  - 单用户本地应用(无账号系统)
  - 3-4 个核心页面(计时器、历史记录、设置、标签管理)
  - 历史记录上限 10000 条(超出提示导出清理)
  - 错误日志上限 100 条(循环覆盖)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

基于项目宪章 (`.specify/memory/constitution.md`) 的合规性检查:

### 代码质量检查
- [x] TypeScript 严格模式配置已启用 - tsconfig.json 配置 strict: true
- [x] ESLint + Prettier 配置已设置 - 使用 @unocss/eslint-config + @vue/eslint-config-typescript
- [x] 组件代码行数限制(≤200行)已规划 - ESLint 规则 max-lines-per-function: 200
- [x] 业务逻辑与视图分离策略已定义 - 使用 Composables 模式(src/composables/)

### 测试标准检查
- [x] TDD 工作流已纳入任务计划 - 每个 Composable/工具函数先写测试
- [x] 测试覆盖率目标已明确(核心逻辑85%、Composables 90%、工具函数100%) - vitest coverage-v8 配置
- [x] 测试类型已规划(单元/组件/集成) - tests/{unit,component,e2e}
- [x] 测试框架选型已确定(Vitest + @vue/test-utils) - vite.config.ts 配置 vitest 插件

### 跨平台用户体验一致性检查
- [x] 响应式设计(rpx单位)已纳入规范 - UnoCSS 配置 rpx 单位转换
- [x] 交互反馈时间要求(<100ms)已明确 - 使用 CSS transition + 防抖处理
- [x] 核心功能跨平台可用性已确认(H5、小程序、App) - 计时器状态机逻辑统一
- [x] 功能入口位置和操作步骤跨平台一致性已规划 - TabBar 统一配置(pages.json)
- [x] 平台适配策略已规划(条件编译) - #ifdef 处理振动/通知/后台计时差异
- [x] 平台合理差异已文档化(技术限制 vs 设计选择) - research.md 记录平台能力对比
- [x] 跨平台测试策略已定义(自动化 + 手动验证) - uni-automator E2E + 手动测试清单
- [x] 无障碍访问要求已考虑(语义化标签、深色模式) - aria-label + CSS 变量主题切换
- [x] 状态持久化方案已设计(数据结构跨平台一致) - JSON Schema 定义数据格式
- [x] 跨平台一致性审查清单已纳入 QA 流程 - checklist/cross-platform.md

### 性能要求检查
- [x] 启动性能目标已明确(H5≤1s、小程序≤2s、App≤3s) - 按需加载 + 代码分割
- [x] 运行时性能指标已定义(60 FPS、计时精度±100ms) - requestAnimationFrame + performance.now()
- [x] 内存管理策略已规划(≤50MB/页面) - onUnmounted 清理定时器/监听器
- [x] 包体积控制方案已设计(主包≤2MB、分包策略) - 按功能分包(P4 标签功能独立分包)
- [x] 网络优化方案已考虑(重试、缓存、离线) - 完全离线运行,无网络依赖

**违规说明**: 无违规项,所有宪章要求均已满足。

## Project Structure

### Documentation (this feature)

```text
specs/001-pomodoro-timer/
├── spec.md              # 功能规范(已完成)
├── plan.md              # 本文件 - 实施计划
├── research.md          # Phase 0 - 技术调研(待生成)
├── data-model.md        # Phase 1 - 数据模型设计(待生成)
├── quickstart.md        # Phase 1 - 快速入门指南(待生成)
├── contracts/           # Phase 1 - 数据契约定义(待生成)
│   ├── timer-state.schema.json
│   ├── task-record.schema.json
│   ├── user-settings.schema.json
│   └── error-log.schema.json
├── checklists/          # 质量检查清单
│   ├── requirements.md  # 需求质量清单(已完成)
│   └── cross-platform.md # 跨平台一致性清单(待生成)
└── tasks.md             # Phase 2 - 任务分解(由 /speckit.tasks 生成)
```

### Source Code (repository root)

采用 UniApp 移动应用结构(Option 3),具体目录布局:

```text
tomato-clock-v2/
├── src/
│   ├── pages/                    # 页面目录
│   │   ├── index/                # P1: 计时器主页
│   │   │   └── index.vue
│   │   ├── history/              # P2: 历史记录页面
│   │   │   ├── index.vue         # 历史列表
│   │   │   └── detail.vue        # 记录详情
│   │   ├── stats/                # P2: 统计分析页面
│   │   │   └── index.vue
│   │   ├── settings/             # P3: 设置页面
│   │   │   └── index.vue
│   │   └── tags/                 # P4: 标签管理(独立分包)
│   │       ├── index.vue         # 标签列表
│   │       └── edit.vue          # 标签编辑
│   │
│   ├── components/               # 可复用组件
│   │   ├── common/
│   │   │   ├── Button.vue        # 通用按钮组件
│   │   │   ├── Loading.vue       # 加载指示器
│   │   │   ├── Empty.vue         # 空状态提示
│   │   │   └── Modal.vue         # 模态对话框
│   │   └── timer/
│   │       ├── CircleProgress.vue # 圆形进度条
│   │       ├── TimeDisplay.vue    # 时间显示组件
│   │       └── ActionButtons.vue  # 操作按钮组(开始/暂停/继续/取消)
│   │
│   ├── composables/              # 组合式函数(业务逻辑)
│   │   ├── useTimer.ts           # P1: 计时器核心逻辑
│   │   ├── useTimerState.ts      # P1: 计时器状态机
│   │   ├── useTimerPersist.ts    # P1: 计时器状态持久化
│   │   ├── useCrashRecovery.ts   # P1: 崩溃恢复逻辑
│   │   ├── useNotification.ts    # P1: 通知提醒(跨平台适配)
│   │   ├── useAudio.ts           # P1: 音频播放
│   │   ├── useTaskHistory.ts     # P2: 历史记录管理
│   │   ├── useStatistics.ts      # P2: 统计计算
│   │   ├── useSettings.ts        # P3: 设置管理
│   │   ├── useTags.ts            # P4: 标签管理
│   │   └── useErrorLog.ts        # 错误日志记录
│   │
│   ├── store/                    # Pinia 状态管理
│   │   ├── index.ts              # Store 入口
│   │   ├── timer.ts              # 计时器状态 Store
│   │   ├── history.ts            # 历史记录状态 Store
│   │   ├── settings.ts           # 设置状态 Store
│   │   └── tags.ts               # 标签状态 Store (P4)
│   │
│   ├── models/                   # 数据模型/类型定义
│   │   ├── timer.ts              # TimerSession, TimerState 类型
│   │   ├── task.ts               # TaskRecord, TaskStatus 类型
│   │   ├── settings.ts           # UserSettings 类型
│   │   ├── tag.ts                # Tag 类型
│   │   └── error-log.ts          # ErrorLog 类型
│   │
│   ├── services/                 # 服务层/工具函数
│   │   ├── storage.ts            # 本地存储封装(uni.storage)
│   │   ├── timer-engine.ts       # 计时器引擎(单调时钟)
│   │   ├── notification.ts       # 通知服务(跨平台适配)
│   │   ├── audio-player.ts       # 音频播放服务
│   │   ├── data-export.ts        # 数据导出/导入服务
│   │   └── logger.ts             # 错误日志服务
│   │
│   ├── utils/                    # 工具函数
│   │   ├── time.ts               # 时间格式化/计算工具
│   │   ├── date.ts               # 日期处理工具
│   │   ├── validate.ts           # 数据验证工具
│   │   ├── platform.ts           # 平台检测工具
│   │   └── debounce.ts           # 防抖/节流工具
│   │
│   ├── constants/                # 常量定义
│   │   ├── timer.ts              # 计时器相关常量
│   │   ├── storage-keys.ts       # 存储键名常量
│   │   └── audio-files.ts        # 音频文件路径常量
│   │
│   ├── styles/                   # 全局样式
│   │   ├── reset.css             # 样式重置
│   │   ├── variables.css         # CSS 变量(主题色、字体大小)
│   │   └── dark-mode.css         # 深色模式
│   │
│   ├── static/                   # 静态资源
│   │   ├── audio/                # 提醒音文件(MP3/WAV)
│   │   │   ├── bell-1.mp3
│   │   │   ├── bell-2.mp3
│   │   │   └── bell-3.mp3
│   │   ├── icons/                # 图标资源(SVG 优先)
│   │   └── images/               # 图片资源
│   │
│   ├── pages.json                # 页面路由配置
│   ├── manifest.json             # 应用配置(权限、平台特性)
│   ├── App.vue                   # 应用入口
│   ├── main.ts                   # 主入口文件
│   ├── env.d.ts                  # 环境类型声明
│   └── uni.scss                  # UniApp 全局样式变量
│
├── tests/                        # 测试目录
│   ├── unit/                     # 单元测试
│   │   ├── composables/          # Composables 测试
│   │   │   ├── useTimer.spec.ts
│   │   │   ├── useTimerState.spec.ts
│   │   │   ├── useCrashRecovery.spec.ts
│   │   │   └── useStatistics.spec.ts
│   │   ├── services/             # 服务层测试
│   │   │   ├── timer-engine.spec.ts
│   │   │   ├── storage.spec.ts
│   │   │   └── logger.spec.ts
│   │   └── utils/                # 工具函数测试
│   │       ├── time.spec.ts
│   │       ├── date.spec.ts
│   │       └── validate.spec.ts
│   │
│   ├── component/                # 组件测试
│   │   ├── CircleProgress.spec.ts
│   │   ├── TimeDisplay.spec.ts
│   │   └── ActionButtons.spec.ts
│   │
│   └── e2e/                      # 端到端测试
│       ├── timer-flow.spec.ts    # 计时器完整流程测试
│       ├── history.spec.ts       # 历史记录测试
│       └── settings.spec.ts      # 设置测试
│
├── tsconfig.json                 # TypeScript 配置
├── vite.config.ts                # Vite 配置(集成 UnoCSS、Vitest)
├── uno.config.ts                 # UnoCSS 配置
├── .eslintrc.js                  # ESLint 配置
├── .prettierrc.js                # Prettier 配置
└── package.json                  # 项目依赖
```

**Structure Decision**: 采用 UniApp 移动应用结构(Option 3),原因:
1. **平台特性**: 项目目标是跨平台移动应用(H5、小程序、App),UniApp 结构天然支持
2. **业务分离**: Composables 模式将业务逻辑从视图完全分离,符合宪章原则 I
3. **测试友好**: Composables 和 Services 可独立单元测试,不依赖 UI 框架
4. **性能优化**: 按功能分包(P4 标签功能独立),满足小程序主包 ≤2MB 要求
5. **可维护性**: 清晰的目录划分(pages/components/composables/services/utils),便于团队协作

## Complexity Tracking

> **无违规项** - 所有宪章检查项均已通过,无需复杂度豁免。
