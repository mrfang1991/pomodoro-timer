/**
 * 计时器状态机 Composable
 * 管理计时器状态转换逻辑
 */

import { ref, computed } from 'vue';
import { TimerState } from '@/models/timer';

export function useTimerState() {
  const state = ref<TimerState>(TimerState.IDLE);

  // 计算属性：各种状态判断
  const isIdle = computed(() => state.value === TimerState.IDLE);
  const isRunning = computed(() => state.value === TimerState.RUNNING);
  const isPaused = computed(() => state.value === TimerState.PAUSED);
  const isCompleted = computed(() => state.value === TimerState.COMPLETED);
  const isCancelled = computed(() => state.value === TimerState.CANCELLED);
  const isTerminal = computed(() => isCompleted.value || isCancelled.value);

  /**
   * 开始计时器
   */
  const start = (): void => {
    if (isIdle.value || isTerminal.value) {
      state.value = TimerState.RUNNING;
    }
  };

  /**
   * 暂停计时器
   */
  const pause = (): void => {
    if (isRunning.value) {
      state.value = TimerState.PAUSED;
    }
  };

  /**
   * 继续计时器
   */
  const resume = (): void => {
    if (isPaused.value) {
      state.value = TimerState.RUNNING;
    }
  };

  /**
   * 完成计时器
   */
  const complete = (): void => {
    if (isRunning.value || isPaused.value) {
      state.value = TimerState.COMPLETED;
    }
  };

  /**
   * 取消计时器
   */
  const cancel = (): void => {
    if (isRunning.value || isPaused.value) {
      state.value = TimerState.CANCELLED;
    }
  };

  /**
   * 重置状态
   */
  const reset = (): void => {
    state.value = TimerState.IDLE;
  };

  /**
   * 设置状态（用于恢复）
   */
  const setState = (newState: TimerState): void => {
    state.value = newState;
  };

  return {
    // 状态
    state,

    // 计算属性
    isIdle,
    isRunning,
    isPaused,
    isCompleted,
    isCancelled,
    isTerminal,

    // 方法
    start,
    pause,
    resume,
    complete,
    cancel,
    reset,
    setState,
  };
}

