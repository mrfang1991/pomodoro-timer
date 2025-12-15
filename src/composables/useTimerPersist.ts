/**
 * 计时器持久化 Composable
 * 负责保存和恢复计时器状态,处理后台时间补偿
 */

import { watch } from 'vue';
import type { TimerSession } from '@/models/timer';
import { STORAGE_KEY_TIMER_STATE } from '@/constants/storage-keys';
import storage from '@/services/storage';
import { logger } from '@/services/logger';
import { validateTimerSession } from '@/utils/validate';

export function useTimerPersist() {
  /**
   * 保存计时器状态
   * @param session 计时器会话数据
   */
  const saveState = (session: TimerSession): void => {
    try {
      const success = storage.set(STORAGE_KEY_TIMER_STATE, session);
      if (!success) {
        logger.error('storage', 'Failed to save timer state');
      }
    } catch (error) {
      logger.error('storage', 'Error saving timer state', error as Error, { session });
    }
  };

  /**
   * 恢复计时器状态
   * @returns 恢复的会话数据,如果没有则返回 null
   */
  const restoreState = (): TimerSession | null => {
    try {
      const saved = storage.get<TimerSession>(STORAGE_KEY_TIMER_STATE);
      if (!saved) return null;

      // 验证数据完整性
      if (!validateTimerSession(saved)) {
        logger.warn('storage', 'Invalid timer session data in storage');
        clearState();
        return null;
      }

      return saved;
    } catch (error) {
      logger.error('storage', 'Error restoring timer state', error as Error);
      return null;
    }
  };

  /**
   * 清除保存的状态
   */
  const clearState = (): void => {
    try {
      storage.remove(STORAGE_KEY_TIMER_STATE);
    } catch (error) {
      logger.error('storage', 'Error clearing timer state', error as Error);
    }
  };

  /**
   * 自动持久化（监听会话变化）
   * @param session 计时器会话的响应式引用
   * @param enabled 是否启用自动持久化
   */
  const enableAutoPersist = (
    session: { value: TimerSession | null },
    enabled: { value: boolean },
  ): void => {
    watch(
      () => session.value,
      (newSession) => {
        if (enabled.value && newSession) {
          saveState(newSession);
        }
      },
      { deep: true },
    );
  };

  /**
   * 计算后台时间补偿
   * @param session 计时器会话
   * @returns 补偿后的会话
   */
  const compensateBackgroundTime = (session: TimerSession): TimerSession => {
    if (!session.backgroundTime) return session;

    const now = Date.now();
    const backgroundDuration = now - session.backgroundTime;

    // 更新已经过时间和剩余时间
    const newElapsed = session.elapsed + backgroundDuration;
    const newRemaining = Math.max(0, session.duration - newElapsed);

    return {
      ...session,
      elapsed: newElapsed,
      remaining: newRemaining,
      backgroundTime: undefined, // 清除后台时间标记
    };
  };

  return {
    saveState,
    restoreState,
    clearState,
    enableAutoPersist,
    compensateBackgroundTime,
  };
}

