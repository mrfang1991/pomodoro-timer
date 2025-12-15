# Technical Research: 番茄钟时间管理系统

**Date**: 2025-12-14  
**Feature**: 001-pomodoro-timer  
**Purpose**: 解决技术选型疑问,为实施计划提供决策依据

## Research Tasks

### 1. 计时器精度方案(±100ms 要求)

**Question**: 如何在跨平台环境(H5、小程序、App)确保计时器精度达到 ±100ms?

**Research**:
- **setInterval 问题**: JavaScript 的 `setInterval` 受主线程阻塞影响,长时间运行会累积误差(可达秒级)
- **performance.now() 方案**: 使用 `performance.now()` 获取高精度时间戳(微秒级),每次 tick 计算实际经过时间
- **requestAnimationFrame**: 适合 UI 更新,但帧率波动影响计时精度
- **单调时钟 (Monotonic Clock)**: 不受系统时间更改影响,使用 `performance.now()` 实现

**Decision**: 使用 **performance.now() + setInterval 混合方案**

**Implementation**:
```typescript
// services/timer-engine.ts
class TimerEngine {
  private startTime: number = 0;
  private elapsed: number = 0;
  private intervalId: number | null = null;

  start(duration: number) {
    this.startTime = performance.now();
    this.elapsed = 0;
    
    this.intervalId = setInterval(() => {
      const now = performance.now();
      this.elapsed = now - this.startTime;
      const remaining = duration - this.elapsed;
      
      if (remaining <= 0) {
        this.onComplete();
      } else {
        this.onTick(remaining);
      }
    }, 100); // 每 100ms 更新一次(UI 需求)
  }
}
```

**Rationale**:
- `performance.now()` 提供微秒级精度,误差 <1ms
- 每次 tick 重新计算,避免误差累积
- 100ms 更新频率平衡精度和性能(CPU 占用)
- 跨平台支持:UniApp 在所有平台均支持 `performance.now()`

**Alternatives Considered**:
- ❌ Web Workers: 小程序不支持 Worker API
- ❌ 原生计时器: 需要为每个平台编写原生代码,复杂度高
- ✅ performance.now() + setInterval: 跨平台一致,精度满足要求

---

### 2. 后台计时策略

**Question**: 应用切换到后台时,如何保证计时器继续运行?各平台能力差异如何处理?

**Research**:

**平台能力对比**:

| 平台 | 后台 JS 执行 | 后台定时器 | 系统通知 | 振动 API |
|------|-------------|-----------|---------|---------|
| **H5 (浏览器)** | ✅ 支持 | ✅ 支持(标签页活跃时) | ✅ Notification API(需授权) | ❌ 不支持 |
| **微信小程序** | ⚠️ 限制(5分钟) | ⚠️ 限制(5分钟) | ✅ 模板消息 | ✅ uni.vibrateShort |
| **App (iOS/Android)** | ✅ 支持(需权限) | ✅ 支持 | ✅ 本地通知 | ✅ uni.vibrate |

**H5 策略**:
- 使用 Page Visibility API 检测标签页状态
- 后台时定时器继续运行(浏览器限制 setTimeout 最小 1000ms)
- 前台恢复时同步状态:`const elapsed = performance.now() - startTime`

**微信小程序策略**:
- 后台 5 分钟内定时器正常运行
- 超过 5 分钟后,记录进入后台时间,恢复时补齐时间
- 使用 `uni.onAppShow/onAppHide` 监听生命周期

**App 策略**:
- 申请后台运行权限(manifest.json 配置)
- 使用本地通知 API 在计时结束时通知用户

**Decision**: **状态持久化 + 时间补偿方案**

**Implementation**:
```typescript
// composables/useTimerPersist.ts
export function useTimerPersist() {
  const saveState = () => {
    const state = {
      startTime: performance.now(),
      duration: currentDuration,
      status: 'running',
      backgroundTime: Date.now() // 系统时间戳
    };
    uni.setStorageSync('timer-state', JSON.stringify(state));
  };

  const restoreState = () => {
    const saved = JSON.parse(uni.getStorageSync('timer-state') || '{}');
    if (saved.status === 'running') {
      const backgroundDuration = Date.now() - saved.backgroundTime;
      const newElapsed = saved.elapsed + backgroundDuration;
      // 继续计时或标记完成
    }
  };

  // 监听生命周期
  onAppHide(saveState);
  onAppShow(restoreState);
}
```

**Rationale**:
- 状态持久化确保应用被杀死后也能恢复
- 时间补偿方案处理后台限制(小程序 5 分钟)
- 跨平台一致性:所有平台使用相同的恢复逻辑

---

### 3. 本地存储方案(uni.storage vs IndexedDB)

**Question**: 历史记录可能达到 10000 条,uni.storage 是否足够?何时需要 IndexedDB?

**Research**:

**uni.storage 限制**:
- **容量**: 
  - H5: LocalStorage ~5MB
  - 小程序: ~10MB (微信官方限制)
  - App: 无明确限制,但建议 <100MB
- **性能**: 同步 API,大数据量读写会阻塞主线程
- **数据结构**: 键值对,不支持查询/索引

**数据量估算**:
```typescript
// 单条 TaskRecord 大小
interface TaskRecord {
  id: string;           // 36 bytes (UUID)
  startTime: number;    // 8 bytes
  endTime: number;      // 8 bytes
  duration: number;     // 8 bytes
  actualDuration: number; // 8 bytes
  status: string;       // ~10 bytes
  tagId?: string;       // 36 bytes (optional)
}
// 总计: ~114 bytes/record

// 10000 条记录 = 1.14 MB
// 加上 JSON 序列化开销 ~20% = 1.37 MB
```

**Decision**: **uni.storage 为主 + 分页加载优化**

**Rationale**:
- 10000 条记录 ~1.4 MB,在 uni.storage 容量范围内
- 小程序 10MB 限制足够(历史记录 + 设置 + 日志 <5MB)
- 分页加载避免一次性读取全部数据(性能优化)
- 避免 IndexedDB 增加复杂度(H5 支持但小程序不支持)

**Implementation**:
```typescript
// services/storage.ts
export const HistoryStorage = {
  // 批量保存(追加)
  async appendRecords(records: TaskRecord[]) {
    const existing = await this.getAllRecords();
    const merged = [...existing, ...records];
    // 限制 10000 条
    if (merged.length > 10000) {
      merged.splice(0, merged.length - 10000);
    }
    uni.setStorageSync('task-history', JSON.stringify(merged));
  },

  // 分页读取
  async getRecords(page: number, pageSize: number = 50) {
    const all = JSON.parse(uni.getStorageSync('task-history') || '[]');
    const start = page * pageSize;
    return all.slice(start, start + pageSize);
  }
};
```

**Alternatives Considered**:
- ❌ IndexedDB: 小程序不支持,跨平台一致性差
- ❌ 云存储: 增加网络依赖,违反离线优先原则
- ✅ uni.storage + 分页: 简单、跨平台一致、满足容量需求

---

### 4. UnoCSS 集成与 rpx 单位转换

**Question**: 如何在 UniApp 中集成 UnoCSS,并支持 rpx 响应式单位?

**Research**:

**UniApp rpx 机制**:
- rpx (responsive pixel): 自适应单位,屏幕宽度固定为 750rpx
- 1rpx = 屏幕宽度 / 750
- 示例: iPhone 6 (375px 宽) → 1rpx = 0.5px

**UnoCSS 集成方案**:
1. 安装依赖: `pnpm add -D unocss @unocss/preset-uno @unocss/preset-attributify`
2. 配置 Vite 插件
3. 自定义 rpx 单位规则

**Decision**: **UnoCSS + 自定义 rpx 规则**

**Implementation**:
```typescript
// uno.config.ts
import { defineConfig, presetUno, presetAttributify } from 'unocss';

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify()
  ],
  
  // 自定义 rpx 单位规则
  rules: [
    // 宽度: w-100rpx → width: 100rpx
    [/^w-(\d+)rpx$/, ([, d]) => ({ width: `${d}rpx` })],
    // 高度: h-100rpx → height: 100rpx
    [/^h-(\d+)rpx$/, ([, d]) => ({ height: `${d}rpx` })],
    // 内边距: p-20rpx → padding: 20rpx
    [/^p-(\d+)rpx$/, ([, d]) => ({ padding: `${d}rpx` })],
    // 外边距: m-20rpx → margin: 20rpx
    [/^m-(\d+)rpx$/, ([, d]) => ({ margin: `${d}rpx` })],
    // 字体大小: text-28rpx → font-size: 28rpx
    [/^text-(\d+)rpx$/, ([, d]) => ({ 'font-size': `${d}rpx` })],
  ],
  
  // 快捷方式
  shortcuts: {
    'btn-primary': 'bg-blue-500 text-white p-24rpx rounded-16rpx',
    'card': 'bg-white p-32rpx rounded-16rpx shadow-sm',
  }
});
```

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';
import UnoCSS from 'unocss/vite';

export default defineConfig({
  plugins: [
    uni(),
    UnoCSS()
  ]
});
```

**Usage Example**:
```vue
<template>
  <!-- 使用 UnoCSS 原子类 + rpx 单位 -->
  <view class="w-750rpx h-200rpx flex items-center justify-center">
    <text class="text-32rpx font-bold">番茄钟</text>
  </view>
  
  <!-- 使用快捷方式 -->
  <button class="btn-primary">开始</button>
</template>
```

**Rationale**:
- UnoCSS 按需生成,减少 CSS 体积(小程序主包优化)
- 原子化类名提高开发效率,减少样式冲突
- 自定义 rpx 规则保持 UniApp 响应式特性
- 预设快捷方式保证跨组件样式一致性

---

### 5. Pinia 状态管理最佳实践

**Question**: Pinia 在 UniApp 中如何配置?状态如何持久化?

**Research**:

**Pinia + UniApp 集成**:
```typescript
// store/index.ts
import { createPinia } from 'pinia';

export const pinia = createPinia();

// main.ts
import { createSSRApp } from 'vue';
import { pinia } from './store';

export function createApp() {
  const app = createSSRApp(App);
  app.use(pinia);
  return { app };
}
```

**状态持久化插件**:
```typescript
// store/plugins/persist.ts
import type { PiniaPluginContext } from 'pinia';

export function piniaPluginPersist({ store }: PiniaPluginContext) {
  // 初始化时从 storage 恢复
  const saved = uni.getStorageSync(`pinia-${store.$id}`);
  if (saved) {
    store.$patch(JSON.parse(saved));
  }

  // 监听状态变化自动保存
  store.$subscribe(() => {
    uni.setStorageSync(`pinia-${store.$id}`, JSON.stringify(store.$state));
  });
}

// store/index.ts
pinia.use(piniaPluginPersist);
```

**Decision**: **Pinia + 自定义持久化插件**

**Store 划分**:
- **timer** (store/timer.ts): 计时器运行时状态(不持久化)
- **history** (store/history.ts): 历史记录(持久化)
- **settings** (store/settings.ts): 用户设置(持久化)
- **tags** (store/tags.ts): 标签数据(持久化,P4)

**Example Store**:
```typescript
// store/timer.ts
import { defineStore } from 'pinia';

export const useTimerStore = defineStore('timer', () => {
  const state = ref<TimerState>('idle');
  const remaining = ref(0);
  const duration = ref(25 * 60 * 1000); // 默认 25 分钟

  const start = () => {
    state.value = 'running';
    // 调用 timer-engine
  };

  const pause = () => {
    state.value = 'paused';
  };

  return { state, remaining, duration, start, pause };
});
```

**Rationale**:
- Setup Store 语法清晰,支持 Composition API
- 插件机制实现自动持久化,减少重复代码
- 按功能划分 Store,便于代码组织和按需加载
- 计时器运行时状态不持久化(避免状态不一致)

---

### 6. 崩溃恢复实现方案

**Question**: 如何检测应用崩溃?如何实现智能恢复(<5分钟提示继续,≥5分钟标记中断)?

**Research**:

**崩溃检测机制**:
- 应用启动时检查 `timer-state` 存储
- 如果存在 `status: 'running'` 或 `status: 'paused'`,判定为未正常关闭
- 计算中断时长:`Date.now() - backgroundTime`

**Decision**: **启动时检测 + 时间判断 + 用户选择**

**Implementation**:
```typescript
// composables/useCrashRecovery.ts
export function useCrashRecovery() {
  const checkCrashRecovery = () => {
    const savedState = uni.getStorageSync('timer-state');
    if (!savedState) return null;

    const state = JSON.parse(savedState);
    if (state.status !== 'running' && state.status !== 'paused') {
      return null; // 正常退出,无需恢复
    }

    const interruptDuration = Date.now() - state.backgroundTime;
    const remaining = state.remaining;

    return {
      remaining,
      interruptDuration,
      shouldPrompt: interruptDuration < 5 * 60 * 1000, // <5分钟
      state
    };
  };

  const handleRecovery = (recovery: RecoveryInfo) => {
    if (recovery.shouldPrompt) {
      // 显示模态框:"是否继续之前的任务(剩余 XX:XX)?"
      uni.showModal({
        title: '检测到未完成的任务',
        content: `剩余时间 ${formatTime(recovery.remaining)},是否继续?`,
        success: (res) => {
          if (res.confirm) {
            // 继续任务
            resumeTimer(recovery.state);
          } else {
            // 标记为中断
            saveInterruptedTask(recovery.state);
          }
        }
      });
    } else {
      // 自动标记为中断
      saveInterruptedTask(recovery.state);
      uni.showToast({
        title: '之前的任务已自动保存为"中断"',
        icon: 'none'
      });
    }
  };

  return { checkCrashRecovery, handleRecovery };
}
```

**App.vue 集成**:
```vue
<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app';
import { useCrashRecovery } from '@/composables/useCrashRecovery';

onLaunch(() => {
  const { checkCrashRecovery, handleRecovery } = useCrashRecovery();
  const recovery = checkCrashRecovery();
  if (recovery) {
    handleRecovery(recovery);
  }
});
</script>
```

**Rationale**:
- 启动时检测确保及时发现崩溃
- 5 分钟阈值符合用户预期(短时间崩溃 vs 长时间遗忘)
- 用户选择权保证体验灵活性
- 中断任务保存到历史,保证数据完整性

---

### 7. 错误日志实现方案

**Question**: 如何记录关键错误?日志格式和导出方案?

**Research**:

**需要记录的错误类型**:
- 计时器启动失败
- 数据保存失败(uni.setStorageSync 异常)
- 数据加载损坏(JSON.parse 异常)
- 音频播放失败
- 通知发送失败

**Decision**: **结构化日志 + 循环队列(100条)**

**Implementation**:
```typescript
// services/logger.ts
interface ErrorLog {
  id: string;
  timestamp: number;
  level: 'error' | 'warn';
  category: 'timer' | 'storage' | 'audio' | 'notification';
  message: string;
  stack?: string;
  context?: Record<string, any>;
}

class Logger {
  private maxLogs = 100;

  error(category: string, message: string, error?: Error, context?: any) {
    const log: ErrorLog = {
      id: this.generateId(),
      timestamp: Date.now(),
      level: 'error',
      category,
      message,
      stack: error?.stack,
      context
    };

    this.saveLogs(log);
  }

  private saveLogs(newLog: ErrorLog) {
    const logs = this.getLogs();
    logs.push(newLog);

    // 保持最新 100 条
    if (logs.length > this.maxLogs) {
      logs.shift();
    }

    uni.setStorageSync('error-logs', JSON.stringify(logs));
  }

  exportLogs(): string {
    const logs = this.getLogs();
    return logs.map(log => 
      `[${new Date(log.timestamp).toISOString()}] [${log.level}] [${log.category}] ${log.message}\n${log.stack || ''}\nContext: ${JSON.stringify(log.context)}\n\n`
    ).join('');
  }
}

export const logger = new Logger();
```

**导出功能**:
```vue
<!-- pages/settings/index.vue -->
<template>
  <button @click="exportLogs">导出错误日志</button>
</template>

<script setup>
import { logger } from '@/services/logger';

const exportLogs = () => {
  const content = logger.exportLogs();
  // 调用系统分享
  uni.share({
    provider: 'system',
    type: 0, // 文本
    summary: content,
    success: () => {
      uni.showToast({ title: '日志已导出' });
    }
  });
};
</script>
```

**Rationale**:
- 结构化日志便于解析和分析
- 100 条限制避免占用过多存储空间
- 分类(category)便于定位问题模块
- 导出功能支持用户反馈问题

---

## Summary

所有技术调研已完成,关键决策总结:

| 技术领域 | 决策 | 理由 |
|---------|------|------|
| **计时精度** | performance.now() + setInterval | 微秒级精度,避免误差累积 |
| **后台计时** | 状态持久化 + 时间补偿 | 跨平台一致,处理平台限制 |
| **本地存储** | uni.storage + 分页加载 | 容量足够,跨平台一致 |
| **样式方案** | UnoCSS + 自定义 rpx 规则 | 按需生成,原子化,减少体积 |
| **状态管理** | Pinia + 自定义持久化插件 | Setup Store 清晰,自动持久化 |
| **崩溃恢复** | 启动检测 + 5分钟阈值 | 智能判断,用户选择权 |
| **错误日志** | 结构化日志 + 循环队列 | 便于分析,控制存储占用 |

**技术栈最终确认**:
- **框架**: UniApp 3.x (Vite + Vue 3 Composition API)
- **语言**: TypeScript 5.x (strict mode)
- **状态**: Pinia 2.x (Setup Store)
- **样式**: UnoCSS (preset-uno + 自定义 rpx 规则)
- **测试**: Vitest + @vue/test-utils + @dcloudio/uni-automator
- **存储**: uni.storage (键值对) + JSON 序列化

**无未解决问题** - 所有技术方案已确定,可进入 Phase 1 设计阶段。

