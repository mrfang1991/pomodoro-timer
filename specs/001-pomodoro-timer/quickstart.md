# Quick Start: 番茄钟时间管理系统

**Feature**: 001-pomodoro-timer  
**Last Updated**: 2025-12-14  
**Target Audience**: 开发人员(熟悉 Vue 3 + TypeScript + UniApp)

## 概述

本指南帮助开发者快速搭建开发环境并开始实现番茄钟应用。

**技术栈**:
- UniApp 3.x (Vite + Vue 3 Composition API)
- TypeScript 5.x
- Pinia 2.x (状态管理)
- UnoCSS (原子化 CSS)
- Vitest (单元测试)

---

## 环境准备

### 1. 系统要求

- **Node.js**: ≥18.x (推荐 LTS 版本)
- **包管理器**: pnpm ≥8.x (推荐) 或 npm ≥9.x
- **编辑器**: VS Code + Volar 插件
- **微信开发者工具**: 最新稳定版(测试小程序)

### 2. 安装依赖

```bash
cd path/to/your/project

# 使用 pnpm(推荐)
pnpm install

# 或使用 npm
npm install
```

### 3. 配置开发环境

#### VS Code 推荐插件

创建 `.vscode/extensions.json`:
```json
{
  "recommendations": [
    "vue.volar",
    "vue.vscode-typescript-vue-plugin",
    "antfu.unocss",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode"
  ]
}
```

#### VS Code 设置

创建 `.vscode/settings.json`:
```json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[vue]": {
    "editor.defaultFormatter": "vue.volar"
  }
}
```

---

## 项目初始化

### 1. TypeScript 配置

确认 `tsconfig.json` 启用严格模式:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

### 2. ESLint + Prettier 配置

创建 `.eslintrc.js`:

```javascript
module.exports = {
  extends: [
    'plugin:vue/vue3-recommended',
    '@vue/eslint-config-typescript',
    '@unocss'
  ],
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/max-len': ['error', { code: 200 }],
    'max-lines-per-function': ['error', { max: 200 }]
  }
};
```

### 3. UnoCSS 配置

创建 `uno.config.ts`:

```typescript
import { defineConfig, presetUno, presetAttributify } from 'unocss';

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify()
  ],
  rules: [
    [/^w-(\d+)rpx$/, ([, d]) => ({ width: `${d}rpx` })],
    [/^h-(\d+)rpx$/, ([, d]) => ({ height: `${d}rpx` })],
    [/^p-(\d+)rpx$/, ([, d]) => ({ padding: `${d}rpx` })],
    [/^m-(\d+)rpx$/, ([, d]) => ({ margin: `${d}rpx` })],
    [/^text-(\d+)rpx$/, ([, d]) => ({ 'font-size': `${d}rpx` })],
  ],
  shortcuts: {
    'btn-primary': 'bg-blue-500 text-white p-24rpx rounded-16rpx active:opacity-80',
    'btn-secondary': 'bg-gray-200 text-gray-800 p-24rpx rounded-16rpx active:bg-gray-300',
    'card': 'bg-white p-32rpx rounded-16rpx shadow-sm',
  }
});
```

### 4. Vite 配置

更新 `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';
import UnoCSS from 'unocss/vite';

export default defineConfig({
  plugins: [
    uni(),
    UnoCSS()
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      lines: 85,
      functions: 85,
      branches: 80
    }
  }
});
```

---

## 核心模块开发指南

### P1: 基础计时器(MVP)

#### 1. 创建计时器引擎

`src/services/timer-engine.ts`:

```typescript
/**
 * 计时器引擎 - 基于 performance.now() 的高精度计时
 * 精度: ±100ms (符合宪章原则 IV)
 */
export class TimerEngine {
  private startTime = 0;
  private intervalId: number | null = null;
  private tickCallback?: (remaining: number) => void;
  private completeCallback?: () => void;

  start(duration: number, onTick: (remaining: number) => void, onComplete: () => void) {
    this.startTime = performance.now();
    this.tickCallback = onTick;
    this.completeCallback = onComplete;

    this.intervalId = setInterval(() => {
      const elapsed = performance.now() - this.startTime;
      const remaining = Math.max(0, duration - elapsed);

      if (remaining <= 0) {
        this.stop();
        this.completeCallback?.();
      } else {
        this.tickCallback?.(remaining);
      }
    }, 100);
  }

  stop() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  getElapsed(): number {
    return this.startTime > 0 ? performance.now() - this.startTime : 0;
  }
}
```

#### 2. 创建计时器 Composable

`src/composables/useTimer.ts`:

```typescript
import { ref, computed } from 'vue';
import { TimerEngine } from '@/services/timer-engine';
import type { TimerState, TimerSession } from '@/models/timer';

export function useTimer() {
  const engine = new TimerEngine();
  const state = ref<TimerState>('idle');
  const remaining = ref(0);
  const duration = ref(25 * 60 * 1000); // 默认 25 分钟

  const start = () => {
    state.value = 'running';
    engine.start(
      duration.value,
      (r) => { remaining.value = r; },
      () => { state.value = 'completed'; }
    );
  };

  const pause = () => {
    state.value = 'paused';
    engine.stop();
  };

  const resume = () => {
    state.value = 'running';
    // 重新计算剩余时间...
  };

  const cancel = () => {
    state.value = 'cancelled';
    engine.stop();
    remaining.value = 0;
  };

  return { state, remaining, duration, start, pause, resume, cancel };
}
```

#### 3. 创建计时器页面

`src/pages/index/index.vue`:

```vue
<template>
  <view class="container flex flex-col items-center justify-center h-screen">
    <!-- 圆形进度条 -->
    <view class="timer-display">
      <text class="text-72rpx font-bold">{{ formattedTime }}</text>
    </view>

    <!-- 操作按钮 -->
    <view class="actions flex gap-32rpx mt-80rpx">
      <button v-if="state === 'idle'" @click="start" class="btn-primary">
        开始
      </button>
      <button v-if="state === 'running'" @click="pause" class="btn-secondary">
        暂停
      </button>
      <button v-if="state === 'paused'" @click="resume" class="btn-primary">
        继续
      </button>
      <button v-if="state === 'running' || state === 'paused'" @click="cancel" class="btn-secondary">
        取消
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useTimer } from '@/composables/useTimer';
import { formatTime } from '@/utils/time';

const { state, remaining, start, pause, resume, cancel } = useTimer();

const formattedTime = computed(() => formatTime(remaining.value));
</script>
```

---

## 开发工作流

### 1. TDD 流程(遵循宪章原则 II)

**示例:开发 `useTimer` Composable**

```bash
# 步骤 1: 先写测试
vim tests/unit/composables/useTimer.spec.ts

# 步骤 2: 运行测试(应该失败)
pnpm test useTimer

# 步骤 3: 实现功能
vim src/composables/useTimer.ts

# 步骤 4: 运行测试(应该通过)
pnpm test useTimer

# 步骤 5: 检查覆盖率
pnpm test:coverage
```

**测试示例** (`tests/unit/composables/useTimer.spec.ts`):

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useTimer } from '@/composables/useTimer';

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('应该初始化为 idle 状态', () => {
    const { state } = useTimer();
    expect(state.value).toBe('idle');
  });

  it('调用 start() 后状态应该变为 running', () => {
    const { state, start } = useTimer();
    start();
    expect(state.value).toBe('running');
  });

  it('剩余时间应该随时间减少', () => {
    const { remaining, start } = useTimer();
    start();
    
    vi.advanceTimersByTime(1000); // 前进 1 秒
    expect(remaining.value).toBeLessThan(25 * 60 * 1000);
  });
});
```

### 2. 本地运行测试

```bash
# H5 开发模式
pnpm dev:h5

# 微信小程序开发模式
pnpm dev:mp-weixin

# 运行单元测试
pnpm test

# 运行测试并生成覆盖率报告
pnpm test:coverage

# 类型检查
pnpm type-check
```

### 3. 代码提交规范

```bash
# 1. 确保所有测试通过
pnpm test

# 2. 确保类型检查通过
pnpm type-check

# 3. 确保 Lint 通过
pnpm lint

# 4. 提交代码(使用 Conventional Commits)
git add .
git commit -m "feat: 实现基础计时器功能 (P1)"
```

---

## 平台特定开发

### H5 平台

```bash
# 开发
pnpm dev:h5

# 构建
pnpm build:h5

# 预览
cd dist/build/h5
npx serve
```

**注意事项**:
- 振动 API 不可用(`uni.vibrate` 无效)
- 使用浏览器 Notification API 替代系统通知

### 微信小程序

```bash
# 开发
pnpm dev:mp-weixin

# 使用微信开发者工具打开
# 项目路径: dist/dev/mp-weixin
```

**注意事项**:
- 主包体积限制 2MB(使用分包)
- 后台运行限制 5 分钟
- 需要配置 `manifest.json` 权限

### App (iOS/Android)

```bash
# 开发
pnpm dev:app

# 构建
pnpm build:app
```

**注意事项**:
- 需要申请后台运行权限
- 使用原生通知 API

---

## 调试技巧

### 1. 性能调试

```typescript
// 计时器精度监控
console.time('timer-accuracy');
// ... 计时逻辑
console.timeEnd('timer-accuracy');

// 内存监控(仅 H5)
if (performance.memory) {
  console.log('Memory:', performance.memory.usedJSHeapSize / 1024 / 1024, 'MB');
}
```

### 2. 条件编译调试

```typescript
// #ifdef H5
console.log('Running on H5');
// #endif

// #ifdef MP-WEIXIN
console.log('Running on WeChat Mini Program');
// #endif

// #ifdef APP-PLUS
console.log('Running on App');
// #endif
```

### 3. 崩溃恢复测试

```typescript
// 模拟崩溃
setTimeout(() => {
  throw new Error('Simulated crash');
}, 5000);

// 重启应用后检查恢复逻辑
```

---

## 常见问题

### Q1: 计时器不准确怎么办?

**A**: 检查是否使用 `performance.now()` 而非 `Date.now()`,参考 `research.md` 第 1 节。

### Q2: 小程序提示包体积超限?

**A**: 
1. 检查主包是否 >2MB
2. 将 P4(标签功能)移到独立分包
3. 压缩图片资源,使用 SVG 替代 PNG

### Q3: 后台计时不准确?

**A**: 使用状态持久化 + 时间补偿方案,参考 `research.md` 第 2 节。

### Q4: ESLint 报错 `max-lines-per-function`?

**A**: 
1. 检查组件是否 >200 行(宪章原则 I)
2. 拆分为更小的子组件或 Composable

---

## 下一步

1. ✅ 阅读完快速入门
2. 📖 查看 [data-model.md](./data-model.md) 了解数据结构
3. 📖 查看 [research.md](./research.md) 了解技术决策
4. 🚀 运行 `/speckit.tasks` 生成任务列表
5. 💻 开始实现 P1 功能(基础计时器)

---

## 资源链接

- **UniApp 文档**: https://uniapp.dcloud.net.cn/
- **Vue 3 文档**: https://cn.vuejs.org/
- **Pinia 文档**: https://pinia.vuejs.org/zh/
- **UnoCSS 文档**: https://unocss.dev/
- **Vitest 文档**: https://vitest.dev/

---

**问题反馈**: 如遇到问题,请查看 [错误日志导出功能](./spec.md#错误日志与可观测性) 并联系团队。

