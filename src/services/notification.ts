/**
 * 通知服务 - 跨平台通知和振动
 */

import { logger } from './logger';
import { isSupportVibrate } from '@/utils/platform';

class NotificationService {
  /**
   * 发送通知并振动
   * @param title 通知标题
   * @param options 配置选项
   */
  async notify(
    title: string,
    options: {
      content?: string;
      vibrate?: boolean;
      duration?: 'short' | 'long';
    } = {},
  ): Promise<boolean> {
    try {
      const { content = '', vibrate = true, duration = 'short' } = options;

      // 显示提示
      uni.showToast({
        title,
        icon: 'none',
        duration: 2000,
      });

      // 振动(如果平台支持)
      if (vibrate && isSupportVibrate()) {
        this.vibrate(duration);
      }

      return true;
    } catch (error) {
      logger.error('notification', 'Failed to send notification', error as Error, { title });
      return false;
    }
  }

  /**
   * 振动
   * @param duration 振动时长类型
   */
  vibrate(duration: 'short' | 'long' = 'short'): void {
    try {
      if (!isSupportVibrate()) {
        logger.warn('notification', 'Vibrate not supported on this platform');
        return;
      }

      // #ifdef MP-WEIXIN || APP-PLUS
      if (duration === 'short') {
        uni.vibrateShort({
          success: () => {
            // Vibrate success
          },
          fail: (error) => {
            logger.error('notification', 'Vibrate short failed', new Error(JSON.stringify(error)));
          },
        });
      } else {
        uni.vibrateLong({
          success: () => {
            // Vibrate success
          },
          fail: (error) => {
            logger.error('notification', 'Vibrate long failed', new Error(JSON.stringify(error)));
          },
        });
      }
      // #endif
    } catch (error) {
      logger.error('notification', 'Failed to vibrate', error as Error, { duration });
    }
  }

  /**
   * 显示提示消息
   * @param message 消息内容
   * @param type 消息类型
   */
  showToast(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    const iconMap = {
      success: 'success' as const,
      error: 'error' as const,
      info: 'none' as const,
    };

    uni.showToast({
      title: message,
      icon: iconMap[type],
      duration: 2000,
    });
  }

  /**
   * 显示确认对话框
   * @param title 标题
   * @param content 内容
   */
  async showConfirm(title: string, content: string): Promise<boolean> {
    return new Promise((resolve) => {
      uni.showModal({
        title,
        content,
        success: (res) => {
          resolve(res.confirm);
        },
        fail: () => {
          resolve(false);
        },
      });
    });
  }
}

export const notificationService = new NotificationService();
export default notificationService;

