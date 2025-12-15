/**
 * 计时器 Pinia Store
 * 全局状态管理(不持久化,运行时状态)
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { TimerSession } from '@/models/timer';
import { TimerState } from '@/models/timer';

export const useTimerStore = defineStore('timer', () => {
  // 状态
  const session = ref<TimerSession | null>(null);
  const isActive = ref(false); // 是否有活跃的计时器

  // 计算属性
  const currentState = computed(() => session.value?.state || TimerState.IDLE);
  const isIdle = computed(() => currentState.value === TimerState.IDLE);
  const isRunning = computed(() => currentState.value === TimerState.RUNNING);
  const isPaused = computed(() => currentState.value === TimerState.PAUSED);
  const isCompleted = computed(() => currentState.value === TimerState.COMPLETED);
  const isCancelled = computed(() => currentState.value === TimerState.CANCELLED);

  // 方法
  const setSession = (newSession: TimerSession | null): void => {
    session.value = newSession;
    isActive.value = newSession !== null && !isCompleted.value && !isCancelled.value;
  };

  const clearSession = (): void => {
    session.value = null;
    isActive.value = false;
  };

  return {
    // 状态
    session,
    isActive,

    // 计算属性
    currentState,
    isIdle,
    isRunning,
    isPaused,
    isCompleted,
    isCancelled,

    // 方法
    setSession,
    clearSession,
  };
});

