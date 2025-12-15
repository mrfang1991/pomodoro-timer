/**
 * 计时器核心逻辑 Composable
 * 整合计时器引擎、状态机、持久化等功能
 */

import { ref, computed, onUnmounted } from 'vue';
import { TimerEngine } from '@/services/timer-engine';
import { useTimerState } from './useTimerState';
import { useTimerPersist } from './useTimerPersist';
import type { TimerSession, TimerConfig } from '@/models/timer';
import { TimerState } from '@/models/timer';
import { DEFAULT_WORK_DURATION } from '@/constants/timer';
import { generateUUID } from '@/utils/validate';
import { logger } from '@/services/logger';

export function useTimer() {
  // 计时器引擎
  const engine = new TimerEngine();

  // 状态管理
  const timerState = useTimerState();
  const { saveState, clearState, compensateBackgroundTime } = useTimerPersist();

  // 计时器会话数据
  const session = ref<TimerSession | null>(null);
  const duration = ref(DEFAULT_WORK_DURATION);
  const remaining = ref(0);
  const elapsed = ref(0);

  // 计算属性
  const progress = computed(() => {
    if (duration.value === 0) return 0;
    return (elapsed.value / duration.value) * 100;
  });

  /**
   * 开始计时器
   * @param config 计时器配置
   */
  const start = (config?: TimerConfig): void => {
    try {
      if (config?.duration) {
        duration.value = config.duration;
      }

      // 创建会话
      session.value = {
        id: generateUUID(),
        startTime: performance.now(),
        duration: duration.value,
        elapsed: 0,
        remaining: duration.value,
        state: TimerState.RUNNING,
        tagId: config?.tagId,
      };

      // 更新状态
      timerState.start();
      elapsed.value = 0;
      remaining.value = duration.value;

      // 启动引擎
      engine.start(
        duration.value,
        (rem) => {
          remaining.value = rem;
          elapsed.value = duration.value - rem;

          // 更新会话
          if (session.value) {
            session.value.remaining = rem;
            session.value.elapsed = duration.value - rem;
            saveState(session.value);
          }
        },
        () => {
          complete();
        },
      );

      logger.warn('timer', 'Timer started', { duration: duration.value });
    } catch (error) {
      logger.error('timer', 'Failed to start timer', error as Error);
    }
  };

  /**
   * 暂停计时器
   */
  const pause = (): void => {
    try {
      engine.stop();
      timerState.pause();

      if (session.value) {
        session.value.state = TimerState.PAUSED;
        saveState(session.value);
      }

      logger.warn('timer', 'Timer paused');
    } catch (error) {
      logger.error('timer', 'Failed to pause timer', error as Error);
    }
  };

  /**
   * 继续计时器
   */
  const resume = (): void => {
    try {
      if (!session.value) return;

      timerState.resume();
      session.value.state = TimerState.RUNNING;

      // 重新启动引擎(使用剩余时间)
      engine.start(
        remaining.value,
        (rem) => {
          remaining.value = rem;
          elapsed.value = duration.value - rem;

          if (session.value) {
            session.value.remaining = rem;
            session.value.elapsed = duration.value - rem;
            saveState(session.value);
          }
        },
        () => {
          complete();
        },
      );

      logger.warn('timer', 'Timer resumed');
    } catch (error) {
      logger.error('timer', 'Failed to resume timer', error as Error);
    }
  };

  /**
   * 取消计时器
   */
  const cancel = (): void => {
    try {
      engine.stop();
      timerState.cancel();

      if (session.value) {
        session.value.state = TimerState.CANCELLED;
      }

      clearState();
      reset();

      logger.warn('timer', 'Timer cancelled');
    } catch (error) {
      logger.error('timer', 'Failed to cancel timer', error as Error);
    }
  };

  /**
   * 完成计时器
   */
  const complete = (): void => {
    try {
      engine.stop();
      timerState.complete();

      if (session.value) {
        session.value.state = TimerState.COMPLETED;
        session.value.remaining = 0;
        session.value.elapsed = duration.value;
      }

      clearState();

      logger.warn('timer', 'Timer completed');
    } catch (error) {
      logger.error('timer', 'Failed to complete timer', error as Error);
    }
  };

  /**
   * 重置计时器
   */
  const reset = (): void => {
    session.value = null;
    remaining.value = 0;
    elapsed.value = 0;
    timerState.reset();
  };

  /**
   * 恢复会话(用于崩溃恢复)
   */
  const restoreSession = (savedSession: TimerSession): void => {
    try {
      // 补偿后台时间
      const compensated = compensateBackgroundTime(savedSession);

      session.value = compensated;
      duration.value = compensated.duration;
      remaining.value = compensated.remaining;
      elapsed.value = compensated.elapsed;

      // 恢复状态
      timerState.setState(compensated.state);

      // 如果是运行状态,自动恢复
      if (compensated.state === TimerState.RUNNING) {
        resume();
      }

      logger.warn('timer', 'Session restored', { remaining: compensated.remaining });
    } catch (error) {
      logger.error('timer', 'Failed to restore session', error as Error);
    }
  };

  // 组件卸载时清理
  onUnmounted(() => {
    engine.stop();
  });

  return {
    // 状态
    session,
    duration,
    remaining,
    elapsed,
    progress,
    ...timerState,

    // 方法
    start,
    pause,
    resume,
    cancel,
    complete,
    reset,
    restoreSession,
  };
}

