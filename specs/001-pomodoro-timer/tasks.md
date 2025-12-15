---
description: "番茄钟时间管理系统 - 任务分解清单"
---

# Tasks: 番茄钟时间管理系统

**Input**: 设计文档来自 `/specs/001-pomodoro-timer/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**测试要求**: 根据项目宪章,测试是**强制性**的 - 必须遵循 TDD 流程:先写测试 → 确认失败 → 实现功能 → 确认通过。测试任务必须排在实现任务之前。

**组织方式**: 任务按用户故事分组,以实现独立实现和测试每个故事。

## 格式规范: `- [ ] [ID] [P?] [Story?] Description`

- **- [ ]**: 必须的 Markdown 复选框
- **[ID]**: 任务序号 (T001, T002, T003...)
- **[P]**: 可并行执行(不同文件,无依赖)
- **[Story]**: 用户故事标签(US1, US2, US3, US4)
- **Description**: 包含具体文件路径的明确描述

## 路径约定

项目采用 UniApp 移动应用结构:
- **源码**: `src/`
- **测试**: `tests/`
- **配置**: 项目根目录

---

## Phase 1: 项目设置(共享基础设施)

**目的**: 项目初始化和基础结构搭建

- [X] T001 按照 plan.md 创建完整项目目录结构(pages/components/composables/services/utils/constants/store/models)
- [X] T002 初始化 TypeScript + Vue 3 + UniApp 项目并安装核心依赖(vue@3.4+, pinia@2.x, @dcloudio/uni-app)
- [X] T003 [P] 配置 UnoCSS 集成,创建 uno.config.ts 并添加自定义 rpx 单位规则
- [X] T004 [P] 配置 TypeScript 严格模式,更新 tsconfig.json(strict: true, noImplicitAny: true)
- [X] T005 [P] 配置 ESLint + Prettier(使用 @vue/eslint-config-typescript + @unocss),强制 0 警告策略
- [X] T006 [P] 设置测试框架 Vitest,配置 vite.config.ts 添加 test 配置
- [X] T007 [P] 安装 @vue/test-utils 用于组件测试,配置测试环境 jsdom
- [X] T008 [P] 配置测试覆盖率报告(coverage-v8),设置目标阈值(核心逻辑85%、Composables90%、工具函数100%)
- [X] T009 [P] 配置 pages.json 定义页面路由和 TabBar(计时器/历史/设置)
- [X] T010 [P] 配置 manifest.json 设置应用权限(振动、通知、后台运行)
- [X] T011 [P] 创建全局样式文件 src/styles/variables.css(CSS变量定义)
- [X] T012 [P] 创建深色模式样式 src/styles/dark-mode.css

---

## Phase 2: 基础设施(阻塞性先决条件)

**目的**: 必须在任何用户故事之前完成的核心基础设施

**⚠️ 关键**: 在此阶段完成前,不能开始任何用户故事工作

- [X] T013 [P] 创建 TypeScript 类型定义 src/models/timer.ts(TimerSession, TimerState 枚举)
- [X] T014 [P] 创建 TypeScript 类型定义 src/models/task.ts(TaskRecord, TaskStatus 枚举)
- [X] T015 [P] 创建 TypeScript 类型定义 src/models/settings.ts(UserSettings 接口)
- [X] T016 [P] 创建 TypeScript 类型定义 src/models/error-log.ts(ErrorLog 接口)
- [X] T017 [P] 创建常量定义 src/constants/timer.ts(默认时长、状态常量)
- [X] T018 [P] 创建常量定义 src/constants/storage-keys.ts(存储键名常量)
- [X] T019 [P] 创建常量定义 src/constants/audio-files.ts(音频文件路径常量)
- [X] T020 [P] 实现时间格式化工具 src/utils/time.ts(formatTime, parseTime 函数)
- [X] T021 [P] 为时间工具编写单元测试 tests/unit/utils/time.spec.ts
- [X] T022 [P] 实现日期处理工具 src/utils/date.ts(isToday, isThisWeek, isThisMonth 函数)
- [X] T023 [P] 为日期工具编写单元测试 tests/unit/utils/date.spec.ts
- [X] T024 [P] 实现数据验证工具 src/utils/validate.ts(validateTimerSession, validateTaskRecord 函数)
- [ ] T025 [P] 为验证工具编写单元测试 tests/unit/utils/validate.spec.ts
- [X] T026 [P] 实现平台检测工具 src/utils/platform.ts(isH5, isMpWeixin, isApp 函数)
- [ ] T027 [P] 为平台工具编写单元测试 tests/unit/utils/platform.spec.ts
- [X] T028 [P] 实现防抖/节流工具 src/utils/debounce.ts(debounce, throttle 函数)
- [ ] T029 [P] 为防抖工具编写单元测试 tests/unit/utils/debounce.spec.ts
- [X] T030 [P] 实现本地存储封装 src/services/storage.ts(get, set, remove, clear 方法,错误处理)
- [ ] T031 [P] 为存储服务编写单元测试 tests/unit/services/storage.spec.ts
- [X] T032 [P] 实现错误日志服务 src/services/logger.ts(error, warn, exportLogs 方法,循环队列100条)
- [ ] T033 [P] 为日志服务编写单元测试 tests/unit/services/logger.spec.ts
- [X] T034 [P] 创建通用按钮组件 src/components/common/Button.vue
- [X] T035 [P] 创建加载指示器组件 src/components/common/Loading.vue
- [X] T036 [P] 创建空状态提示组件 src/components/common/Empty.vue
- [X] T037 [P] 创建模态对话框组件 src/components/common/Modal.vue
- [X] T038 初始化 Pinia Store,创建 src/store/index.ts 并实现持久化插件
- [ ] T039 运行所有基础设施测试,确认 100% 通过

**检查点**: 基础设施就绪 - 现在可以开始并行实现用户故事

---

## Phase 3: User Story 1 - 基础计时器操作 (Priority: P1) 🎯 MVP

**目标**: 实现核心番茄钟计时功能,包括开始/暂停/继续/取消/完成操作,倒计时显示,时间结束提醒(声音+振动),崩溃智能恢复

**独立测试**: 启动计时器 → 等待倒计时 → 暂停/继续 → 接收结束通知 → 完成任务。可模拟崩溃并验证恢复逻辑。

### 测试 - User Story 1 (强制性 - 根据宪章原则 II) ✅

> **关键: 必须先写这些测试,确认它们失败后再开始实现**
> 测试覆盖率要求: 核心逻辑 ≥85%、Composables ≥90%、工具函数 100%

- [ ] T040 [P] [US1] 为计时器引擎编写单元测试 tests/unit/services/timer-engine.spec.ts(精度±100ms验证)
- [ ] T041 [P] [US1] 为计时器状态机编写单元测试 tests/unit/composables/useTimerState.spec.ts(状态转换验证)
- [ ] T042 [P] [US1] 为计时器核心逻辑编写单元测试 tests/unit/composables/useTimer.spec.ts(开始/暂停/继续/取消)
- [ ] T043 [P] [US1] 为计时器持久化编写单元测试 tests/unit/composables/useTimerPersist.spec.ts(状态保存/恢复)
- [ ] T044 [P] [US1] 为崩溃恢复编写单元测试 tests/unit/composables/useCrashRecovery.spec.ts(5分钟阈值判断)
- [ ] T045 [P] [US1] 为音频播放编写单元测试 tests/unit/composables/useAudio.spec.ts(跨平台适配)
- [ ] T046 [P] [US1] 为通知提醒编写单元测试 tests/unit/composables/useNotification.spec.ts(跨平台适配)
- [ ] T047 [P] [US1] 为时间显示组件编写组件测试 tests/component/TimeDisplay.spec.ts
- [ ] T048 [P] [US1] 为圆形进度条组件编写组件测试 tests/component/CircleProgress.spec.ts
- [ ] T049 [P] [US1] 为操作按钮组件编写组件测试 tests/component/ActionButtons.spec.ts

### 实现 - User Story 1

- [ ] T050 [P] [US1] 实现计时器引擎 src/services/timer-engine.ts(基于 performance.now(),精度±100ms)
- [ ] T051 [P] [US1] 实现音频播放服务 src/services/audio-player.ts(跨平台音频播放,错误处理)
- [ ] T052 [P] [US1] 实现通知服务 src/services/notification.ts(跨平台通知/振动,条件编译)
- [ ] T053 [US1] 实现计时器状态机 Composable src/composables/useTimerState.ts(状态转换逻辑)
- [ ] T054 [US1] 实现计时器持久化 Composable src/composables/useTimerPersist.ts(保存/恢复状态,后台时间补偿)
- [ ] T055 [US1] 实现崩溃恢复 Composable src/composables/useCrashRecovery.ts(启动检测,5分钟阈值判断)
- [ ] T056 [US1] 实现音频播放 Composable src/composables/useAudio.ts(封装音频播放服务,提醒音类型切换)
- [ ] T057 [US1] 实现通知提醒 Composable src/composables/useNotification.ts(封装通知服务,振动+声音)
- [ ] T058 [US1] 实现计时器核心逻辑 Composable src/composables/useTimer.ts(整合引擎+状态机+持久化)
- [ ] T059 [US1] 创建计时器 Pinia Store src/store/timer.ts(全局状态管理,不持久化)
- [ ] T060 [P] [US1] 创建时间显示组件 src/components/timer/TimeDisplay.vue(格式化显示剩余时间)
- [ ] T061 [P] [US1] 创建圆形进度条组件 src/components/timer/CircleProgress.vue(动画进度显示,60 FPS)
- [ ] T062 [P] [US1] 创建操作按钮组件 src/components/timer/ActionButtons.vue(开始/暂停/继续/取消按钮,状态适配)
- [ ] T063 [US1] 实现计时器主页面 src/pages/index/index.vue(整合所有计时器组件,完整交互流程)
- [ ] T064 [US1] 在 App.vue 中集成崩溃恢复逻辑(onLaunch 时检测并处理)
- [ ] T065 [US1] 添加提醒音文件 src/static/audio/(bell-1.mp3, bell-2.mp3, bell-3.mp3)
- [ ] T066 [US1] 添加交互反馈(<100ms 响应,防抖处理,视觉反馈)
- [ ] T067 [US1] 添加资源清理逻辑(onUnmounted 清理定时器和监听器)
- [ ] T068 [US1] 验证 TypeScript 严格模式合规性(0 个 any 类型)
- [ ] T069 [US1] 验证 ESLint/Prettier 合规性(0 警告)
- [ ] T070 [US1] 运行测试覆盖率报告,确认达到要求(核心逻辑≥85%, Composables≥90%)
- [ ] T071 [US1] 在 H5、微信小程序、App 三个平台手动测试完整计时流程
- [ ] T072 [US1] 验证计时精度(运行2小时计时,误差≤±200ms)
- [ ] T073 [US1] 验证后台计时和崩溃恢复逻辑(<5分钟提示继续,≥5分钟标记中断)

**检查点**: 此时 User Story 1 应该完全可用并可独立测试。这是 MVP - 可以部署并交付价值!

---

## Phase 4: User Story 2 - 任务管理与历史记录 (Priority: P2)

**目标**: 实现历史记录查看、任务详情、统计分析(今日/本周/本月),帮助用户了解时间管理效果

**独立测试**: 完成几次计时任务(或使用模拟数据),访问历史页面查看记录和统计,验证数据计算准确性,测试删除和筛选功能

### 测试 - User Story 2 (强制性 - 根据宪章原则 II) ✅

- [ ] T074 [P] [US2] 为历史记录管理编写单元测试 tests/unit/composables/useTaskHistory.spec.ts(CRUD操作,分页加载)
- [ ] T075 [P] [US2] 为统计计算编写单元测试 tests/unit/composables/useStatistics.spec.ts(今日/本周/本月统计,平均时长)
- [ ] T076 [P] [US2] 为历史列表组件编写组件测试 tests/component/HistoryList.spec.ts
- [ ] T077 [P] [US2] 为统计卡片组件编写组件测试 tests/component/StatCard.spec.ts
- [ ] T078 [P] [US2] 编写历史记录集成测试 tests/e2e/history-flow.spec.ts(完成任务→查看历史→查看统计→删除记录)

### 实现 - User Story 2

- [ ] T079 [P] [US2] 实现历史记录管理 Composable src/composables/useTaskHistory.ts(增删查,分页加载,10000条限制)
- [ ] T080 [P] [US2] 实现统计计算 Composable src/composables/useStatistics.ts(时间范围过滤,聚合计算)
- [ ] T081 [US2] 创建历史记录 Pinia Store src/store/history.ts(状态管理,持久化)
- [ ] T082 [US2] 在 useTimer 中集成任务记录保存(完成/取消/中断时自动保存到历史)
- [ ] T083 [P] [US2] 创建历史列表项组件 src/components/history/HistoryItem.vue(显示单条记录)
- [ ] T084 [P] [US2] 创建统计卡片组件 src/components/history/StatCard.vue(显示统计数据)
- [ ] T085 [US2] 实现历史记录列表页面 src/pages/history/index.vue(虚拟列表,分页加载,下拉刷新)
- [ ] T086 [US2] 实现历史记录详情页面 src/pages/history/detail.vue(显示单条记录详情,支持删除)
- [ ] T087 [US2] 实现统计分析页面 src/pages/stats/index.vue(今日/本周/本月切换,图表展示)
- [ ] T088 [US2] 实现数据导出功能(导出 JSON 格式历史数据)
- [ ] T089 [US2] 实现数据导入功能(导入并验证 JSON 格式数据,去重处理)
- [ ] T090 [US2] 添加空状态提示(无历史记录时显示引导)
- [ ] T091 [US2] 优化列表性能(虚拟滚动,≤500ms 加载时间)
- [ ] T092 [US2] 验证 TypeScript 严格模式合规性(0 个 any 类型)
- [ ] T093 [US2] 验证 ESLint/Prettier 合规性(0 警告)
- [ ] T094 [US2] 运行测试覆盖率报告,确认达到要求
- [ ] T095 [US2] 在 H5、微信小程序、App 三个平台手动测试历史记录功能
- [ ] T096 [US2] 验证大数据量性能(1000条记录,加载时间≤500ms)

**检查点**: 此时 User Stories 1 和 2 都应该独立工作。可以部署增量更新!

---

## Phase 5: User Story 3 - 自定义设置与个性化 (Priority: P3)

**目标**: 实现用户自定义工作时长、休息时长、提醒方式、主题等设置,提升长期使用体验

**独立测试**: 修改各项设置(时长、提醒音、振动、主题),启动计时器验证设置生效,测试恢复默认设置功能

### 测试 - User Story 3 (强制性 - 根据宪章原则 II) ✅

- [ ] T097 [P] [US3] 为设置管理编写单元测试 tests/unit/composables/useSettings.spec.ts(加载/保存/验证/重置)
- [ ] T098 [P] [US3] 为设置表单组件编写组件测试 tests/component/SettingsForm.spec.ts
- [ ] T099 [P] [US3] 编写设置功能集成测试 tests/e2e/settings-flow.spec.ts(修改设置→启动计时→验证生效)

### 实现 - User Story 3

- [ ] T100 [P] [US3] 实现设置管理 Composable src/composables/useSettings.ts(加载/保存/验证/重置默认值)
- [ ] T101 [US3] 创建设置 Pinia Store src/store/settings.ts(状态管理,持久化,版本迁移)
- [ ] T102 [US3] 在 useTimer 中集成设置数据(从 Store 读取工作时长/休息时长)
- [ ] T103 [US3] 在 useNotification 中集成设置数据(读取提醒音类型、振动开关)
- [ ] T104 [P] [US3] 创建时长设置组件 src/components/settings/DurationPicker.vue(滑动选择器,1-180分钟)
- [ ] T105 [P] [US3] 创建提醒设置组件 src/components/settings/NotificationSettings.vue(开关+类型选择)
- [ ] T106 [P] [US3] 创建主题设置组件 src/components/settings/ThemeSettings.vue(auto/light/dark切换)
- [ ] T107 [US3] 实现设置页面 src/pages/settings/index.vue(整合所有设置组件)
- [ ] T108 [US3] 实现主题切换功能(动态加载 dark-mode.css)
- [ ] T109 [US3] 实现设置验证逻辑(时长范围检查,无效值回退)
- [ ] T110 [US3] 实现恢复默认设置功能(二次确认对话框)
- [ ] T111 [US3] 实现错误日志导出功能(在设置页面添加入口)
- [ ] T112 [US3] 验证平台差异处理(H5 平台振动选项自动禁用)
- [ ] T113 [US3] 验证 TypeScript 严格模式合规性(0 个 any 类型)
- [ ] T114 [US3] 验证 ESLint/Prettier 合规性(0 警告)
- [ ] T115 [US3] 运行测试覆盖率报告,确认达到要求
- [ ] T116 [US3] 在 H5、微信小程序、App 三个平台手动测试所有设置功能
- [ ] T117 [US3] 验证设置持久化(修改设置→关闭应用→重新打开→设置保持)

**检查点**: 此时 User Stories 1、2 和 3 都应该独立工作。

---

## Phase 6: User Story 4 - 任务标签与分类 (Priority: P4)

**目标**: 实现任务标签功能,支持创建/编辑/删除标签,计时时选择标签,按标签筛选历史,标签统计分析

**独立测试**: 创建多个标签 → 计时时选择标签 → 在历史记录中按标签筛选 → 查看标签统计。需要 P1(计时)和 P2(历史)支持。

**注意**: 此功能作为独立分包,优化小程序主包体积

### 测试 - User Story 4 (强制性 - 根据宪章原则 II) ✅

- [ ] T118 [P] [US4] 创建标签类型定义 src/models/tag.ts(Tag 接口)
- [ ] T119 [P] [US4] 为标签管理编写单元测试 tests/unit/composables/useTags.spec.ts(CRUD操作,唯一性验证)
- [ ] T120 [P] [US4] 为标签选择器组件编写组件测试 tests/component/TagPicker.spec.ts
- [ ] T121 [P] [US4] 为标签编辑器组件编写组件测试 tests/component/TagEditor.spec.ts
- [ ] T122 [P] [US4] 编写标签功能集成测试 tests/e2e/tags-flow.spec.ts(创建标签→选择标签计时→按标签筛选)

### 实现 - User Story 4

- [ ] T123 [P] [US4] 实现标签管理 Composable src/composables/useTags.ts(CRUD,唯一性验证,软删除)
- [ ] T124 [US4] 创建标签 Pinia Store src/store/tags.ts(状态管理,持久化,50个标签限制)
- [ ] T125 [US4] 在 useTimer 中添加标签关联(计时时保存 tagId)
- [ ] T126 [US4] 在 useTaskHistory 中添加标签筛选功能
- [ ] T127 [US4] 在 useStatistics 中添加标签统计功能
- [ ] T128 [P] [US4] 创建标签选择器组件 src/components/tags/TagPicker.vue(下拉选择,快速创建)
- [ ] T129 [P] [US4] 创建标签编辑器组件 src/components/tags/TagEditor.vue(名称/颜色/图标编辑)
- [ ] T130 [P] [US4] 创建标签卡片组件 src/components/tags/TagCard.vue(显示标签及使用统计)
- [ ] T131 [US4] 在计时器页面添加标签选择功能(开始计时前选择)
- [ ] T132 [US4] 在历史记录页面添加标签筛选功能(筛选器UI)
- [ ] T133 [US4] 实现标签管理页面 src/pages/tags/index.vue(标签列表,排序,删除)
- [ ] T134 [US4] 实现标签编辑页面 src/pages/tags/edit.vue(创建/编辑标签)
- [ ] T135 [US4] 在统计页面添加标签统计视图(饼图/柱状图)
- [ ] T136 [US4] 配置分包策略(pages.json 配置标签功能为独立分包)
- [ ] T137 [US4] 验证分包体积(主包≤2MB,标签分包独立)
- [ ] T138 [US4] 验证 TypeScript 严格模式合规性(0 个 any 类型)
- [ ] T139 [US4] 验证 ESLint/Prettier 合规性(0 警告)
- [ ] T140 [US4] 运行测试覆盖率报告,确认达到要求
- [ ] T141 [US4] 在 H5、微信小程序、App 三个平台手动测试标签功能
- [ ] T142 [US4] 验证标签软删除逻辑(删除标签后历史记录保留 tagId)

**检查点**: 所有用户故事现在都应该独立工作。

---

## Phase 7: 打磨与跨领域关注点

**目的**: 影响多个用户故事的改进,以及最终宪章合规性验证

- [ ] T143 [P] 性能优化 - 优化计时器精度监控(添加性能埋点)
- [ ] T144 [P] 性能优化 - 优化历史记录列表渲染性能(虚拟滚动优化)
- [ ] T145 [P] 性能优化 - 优化图片资源(压缩 PNG,使用 SVG)
- [ ] T146 [P] 性能基准测试 - H5 首屏渲染时间(目标<1s)
- [ ] T147 [P] 性能基准测试 - 小程序冷启动时间(目标<2s)
- [ ] T148 [P] 性能基准测试 - App 冷启动时间(目标<3s)
- [ ] T149 [P] 性能基准测试 - 计时器运行2小时精度验证(误差≤±200ms)
- [ ] T150 [P] 性能基准测试 - 历史记录页面加载时间(1000条记录,目标<500ms)
- [ ] T151 [P] 性能基准测试 - 内存占用监控(目标≤50MB/页面)
- [ ] T152 [P] 无障碍优化 - 添加 aria-label 到所有交互按钮
- [ ] T153 [P] 无障碍优化 - 验证深色模式对比度(WCAG AA 标准)
- [ ] T154 [P] 无障碍优化 - 验证字体大小(最小 24rpx)
- [ ] T155 [P] 错误处理增强 - 添加全局错误边界(捕获未处理异常)
- [ ] T156 [P] 错误处理增强 - 完善错误日志上下文信息
- [ ] T157 [P] 用户体验优化 - 添加操作确认对话框(取消任务、删除记录、清空历史)
- [ ] T158 [P] 用户体验优化 - 添加操作成功提示(Toast 反馈)
- [ ] T159 [P] 用户体验优化 - 优化加载状态显示(骨架屏)
- [ ] T160 代码清理 - 移除未使用的导入和变量
- [ ] T161 代码清理 - 统一代码格式(运行 prettier --write)
- [ ] T162 代码清理 - 检查并修复所有 ESLint 警告
- [ ] T163 文档更新 - 更新 README.md(项目介绍、快速开始、开发指南)
- [ ] T164 文档更新 - 创建 CHANGELOG.md(记录版本变更)
- [ ] T165 运行 quickstart.md 验证(确保新开发者可按指南完成设置)
- [ ] T166 最终宪章合规性检查:
  - [ ] 所有代码通过 TypeScript 严格模式(0 错误)
  - [ ] 所有代码通过 ESLint/Prettier(0 警告)
  - [ ] 测试覆盖率达到目标(核心逻辑≥85%、Composables≥90%、工具函数100%)
  - [ ] 性能基准测试达到目标(启动时间、FPS、精度、内存)
  - [ ] 跨平台用户体验一致性验证:
    - [ ] 核心功能在 H5、小程序、App 上测试通过
    - [ ] 功能一致性验证(相同入口、相同步骤)
    - [ ] 交互反馈一致性(<100ms响应时间)
    - [ ] 视觉一致性验证(布局、颜色、图标)
    - [ ] 数据持久化跨平台验证(导出/导入测试)
    - [ ] 平台差异已文档化(振动、通知、后台计时)
  - [ ] 跨平台一致性清单完成(checklists/cross-platform.md)
  - [ ] 资源清理验证(无内存泄漏,onUnmounted 正确调用)
  - [ ] 组件代码行数检查(≤200行/组件)

---

## 依赖关系与执行顺序

### 阶段依赖关系

- **设置 (Phase 1)**: 无依赖 - 可立即开始
- **基础设施 (Phase 2)**: 依赖设置完成 - 阻塞所有用户故事
- **用户故事 (Phase 3-6)**: 都依赖基础设施阶段完成
  - 用户故事之间可以并行(如果人力充足)
  - 或按优先级顺序执行(P1 → P2 → P3 → P4)
- **打磨 (Phase 7)**: 依赖所有期望的用户故事完成

### 用户故事依赖关系

- **User Story 1 (P1)**: 基础设施完成后即可开始 - 无其他故事依赖
- **User Story 2 (P2)**: 基础设施完成后即可开始 - 集成 US1 但应独立可测
- **User Story 3 (P3)**: 基础设施完成后即可开始 - 集成 US1 但应独立可测
- **User Story 4 (P4)**: 基础设施完成后即可开始 - 需要 US1 和 US2 支持

### 单个用户故事内部

- 测试必须先写并失败,然后再实现
- Models → Composables → Services → Components → Pages
- 核心实现 → 集成 → 验证
- 故事完成后再进入下一个优先级

### 并行机会

- 所有标记 [P] 的设置任务可以并行
- 所有标记 [P] 的基础设施任务可以并行(在 Phase 2 内)
- 基础设施阶段完成后,所有用户故事可以并行开始(如果团队容量允许)
- 一个用户故事内所有标记 [P] 的测试可以并行
- 一个用户故事内所有标记 [P] 的模型可以并行
- 不同用户故事可以由不同团队成员并行开发

---

## 并行示例: User Story 1

```bash
# 同时启动 User Story 1 的所有测试任务:
T040: "为计时器引擎编写单元测试 tests/unit/services/timer-engine.spec.ts"
T041: "为计时器状态机编写单元测试 tests/unit/composables/useTimerState.spec.ts"
T042: "为计时器核心逻辑编写单元测试 tests/unit/composables/useTimer.spec.ts"
T043: "为计时器持久化编写单元测试 tests/unit/composables/useTimerPersist.spec.ts"
T044: "为崩溃恢复编写单元测试 tests/unit/composables/useCrashRecovery.spec.ts"
T045: "为音频播放编写单元测试 tests/unit/composables/useAudio.spec.ts"
T046: "为通知提醒编写单元测试 tests/unit/composables/useNotification.spec.ts"

# 同时启动 User Story 1 的所有服务实现:
T050: "实现计时器引擎 src/services/timer-engine.ts"
T051: "实现音频播放服务 src/services/audio-player.ts"
T052: "实现通知服务 src/services/notification.ts"

# 同时启动 User Story 1 的所有组件:
T060: "创建时间显示组件 src/components/timer/TimeDisplay.vue"
T061: "创建圆形进度条组件 src/components/timer/CircleProgress.vue"
T062: "创建操作按钮组件 src/components/timer/ActionButtons.vue"
```

---

## 实施策略

### MVP 优先 (仅 User Story 1)

1. 完成 Phase 1: 设置
2. 完成 Phase 2: 基础设施(关键 - 阻塞所有故事)
3. 完成 Phase 3: User Story 1
4. **停止并验证**: 独立测试 User Story 1
5. 如果就绪则部署/演示 (这就是 MVP!)

### 增量交付

1. 完成设置 + 基础设施 → 基础就绪
2. 添加 User Story 1 → 独立测试 → 部署/演示(MVP!)
3. 添加 User Story 2 → 独立测试 → 部署/演示
4. 添加 User Story 3 → 独立测试 → 部署/演示
5. 添加 User Story 4 → 独立测试 → 部署/演示
6. 每个故事在不破坏之前故事的情况下添加价值

### 并行团队策略

如果有多个开发人员:

1. 团队一起完成设置 + 基础设施
2. 基础设施完成后:
   - 开发者 A: User Story 1 (P1 - MVP)
   - 开发者 B: User Story 2 (P2)
   - 开发者 C: User Story 3 (P3)
3. 故事独立完成和集成

---

## 注意事项

- [P] 标记 = 不同文件,无依赖,可并行
- [Story] 标签将任务映射到特定用户故事,便于追溯
- 每个用户故事应该独立可完成和可测试
- 实现前验证测试失败
- 每个任务或逻辑组完成后提交
- 在任何检查点停止以独立验证故事
- 避免: 模糊任务、相同文件冲突、破坏独立性的跨故事依赖

---

## 任务统计

- **总任务数**: 166 个
- **Phase 1 (设置)**: 12 个任务
- **Phase 2 (基础设施)**: 27 个任务
- **Phase 3 (US1 - MVP)**: 34 个任务(10 个测试 + 24 个实现)
- **Phase 4 (US2)**: 23 个任务(5 个测试 + 18 个实现)
- **Phase 5 (US3)**: 21 个任务(3 个测试 + 18 个实现)
- **Phase 6 (US4)**: 25 个任务(5 个测试 + 20 个实现)
- **Phase 7 (打磨)**: 24 个任务

**并行机会**: 
- Phase 1: 10 个并行任务
- Phase 2: 25 个并行任务
- Phase 3-6: 每个用户故事内有多个并行任务
- 基础设施完成后,4 个用户故事可以完全并行

**建议 MVP 范围**: Phase 1 + Phase 2 + Phase 3 (User Story 1) = 73 个任务

**独立测试标准**:
- **US1**: 启动计时器、等待倒计时、暂停/继续、接收通知、崩溃恢复
- **US2**: 完成计时任务、查看历史、查看统计、删除记录、导出数据
- **US3**: 修改设置、启动计时器、验证设置生效、恢复默认
- **US4**: 创建标签、选择标签计时、按标签筛选、查看标签统计

