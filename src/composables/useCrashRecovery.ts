/**
 * 崩溃恢复 Composable
 * 检测应用崩溃并提供智能恢复
 */

import type { TimerSession } from '@/models/timer';
import { TimerState } from '@/models/timer';
import { CRASH_RECOVERY_THRESHOLD } from '@/constants/timer';
import { useTimerPersist } from './useTimerPersist';
import { logger } from '@/services/logger';

export interface RecoveryInfo {
  session: TimerSession;
  interruptDuration: number; // 中断时长(毫秒)
  shouldPrompt: boolean; // 是否需要提示用户
}

export function useCrashRecovery() {
  const { restoreState, clearState } = useTimerPersist();

  /**
   * 检查是否需要崩溃恢复
   * @returns 恢复信息,如果不需要恢复则返回 null
   */
  const checkCrashRecovery = (): RecoveryInfo | null => {
    try {
      const savedSession = restoreState();
      if (!savedSession) return null;

      // 只有运行中或暂停状态才需要恢复
      if (
        savedSession.state !== TimerState.RUNNING &&
        savedSession.state !== TimerState.PAUSED
      ) {
        clearState();
        return null;
      }

      // 计算中断时长
      const backgroundTime = savedSession.backgroundTime || Date.now();
      const interruptDuration = Date.now() - backgroundTime;

      // 判断是否需要提示用户
      const shouldPrompt = interruptDuration < CRASH_RECOVERY_THRESHOLD;

      logger.warn('timer', 'Crash detected, attempting recovery', {
        interruptDuration,
        shouldPrompt,
        remaining: savedSession.remaining,
      });

      return {
        session: savedSession,
        interruptDuration,
        shouldPrompt,
      };
    } catch (error) {
      logger.error('timer', 'Error checking crash recovery', error as Error);
      return null;
    }
  };

  /**
   * 处理崩溃恢复
   * @param recovery 恢复信息
   * @param onResume 用户选择继续时的回调
   * @param onDiscard 用户选择放弃时的回调
   */
  const handleCrashRecovery = (
    recovery: RecoveryInfo,
    onResume: (session: TimerSession) => void,
    onDiscard: () => void,
  ): void => {
    const { session, interruptDuration, shouldPrompt } = recovery;

    if (shouldPrompt) {
      // 中断时间 < 5分钟,提示用户是否继续
      const minutes = Math.floor(interruptDuration / 60000);
      const seconds = Math.floor((interruptDuration % 60000) / 1000);
      const interruptText = minutes > 0 ? `${minutes} 分钟` : `${seconds} 秒`;

      uni.showModal({
        title: '检测到未完成的任务',
        content: `上次中断了 ${interruptText},是否继续?`,
        confirmText: '继续',
        cancelText: '放弃',
        success: (res) => {
          if (res.confirm) {
            onResume(session);
          } else {
            clearState();
            onDiscard();
          }
        },
      });
    } else {
      // 中断时间 >= 5分钟,自动标记为中断
      clearState();
      onDiscard();

      uni.showToast({
        title: '之前的任务已自动保存为"中断"',
        icon: 'none',
        duration: 2000,
      });
    }
  };

  return {
    checkCrashRecovery,
    handleCrashRecovery,
  };
}

