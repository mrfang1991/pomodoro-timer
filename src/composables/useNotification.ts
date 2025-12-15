/**
 * 通知提醒 Composable
 * 封装通知服务,提供振动+声音提醒
 */

import { ref } from 'vue';
import { notificationService } from '@/services/notification';
import { useAudio } from './useAudio';
import type { SoundType } from '@/models/settings';
import { logger } from '@/services/logger';

export function useNotification() {
  const { play: playAudio } = useAudio();
  const isNotifying = ref(false);

  /**
   * 发送完整通知(声音+振动+提示)
   * @param title 通知标题
   * @param options 配置选项
   */
  const notify = async (
    title: string,
    options: {
      content?: string;
      soundEnabled?: boolean;
      soundType?: SoundType;
      vibrationEnabled?: boolean;
    } = {},
  ): Promise<void> => {
    try {
      isNotifying.value = true;

      const {
        content = '',
        soundEnabled = true,
        soundType = 'bell-1',
        vibrationEnabled = true,
      } = options;

      // 显示通知和振动
      await notificationService.notify(title, {
        content,
        vibrate: vibrationEnabled,
        duration: 'short',
      });

      // 播放提醒音
      if (soundEnabled) {
        await playAudio(soundType);
      }
    } catch (error) {
      logger.error('notification', 'Error sending notification', error as Error, { title });
    } finally {
      isNotifying.value = false;
    }
  };

  /**
   * 仅振动
   * @param duration 振动时长
   */
  const vibrate = (duration: 'short' | 'long' = 'short'): void => {
    try {
      notificationService.vibrate(duration);
    } catch (error) {
      logger.error('notification', 'Error vibrating', error as Error, { duration });
    }
  };

  /**
   * 显示提示消息
   * @param message 消息内容
   * @param type 消息类型
   */
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info'): void => {
    try {
      notificationService.showToast(message, type);
    } catch (error) {
      logger.error('notification', 'Error showing toast', error as Error, { message });
    }
  };

  /**
   * 显示确认对话框
   * @param title 标题
   * @param content 内容
   */
  const showConfirm = async (title: string, content: string): Promise<boolean> => {
    try {
      return await notificationService.showConfirm(title, content);
    } catch (error) {
      logger.error('notification', 'Error showing confirm', error as Error, { title });
      return false;
    }
  };

  return {
    isNotifying,
    notify,
    vibrate,
    showToast,
    showConfirm,
  };
}

