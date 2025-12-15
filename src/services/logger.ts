/**
 * 错误日志服务
 * 提供错误记录、导出功能,循环队列保持最新 100 条
 */

import type { ErrorLog, LogLevel, LogCategory } from '@/models/error-log';
import { STORAGE_KEY_ERROR_LOGS, MAX_ERROR_LOG_COUNT } from '@/constants/storage-keys';
import { generateUUID } from '@/utils/validate';

class Logger {
  private maxLogs = MAX_ERROR_LOG_COUNT;

  /**
   * 记录错误日志
   * @param category 错误分类
   * @param message 错误消息
   * @param error 错误对象(可选)
   * @param context 上下文信息(可选)
   */
  error(category: LogCategory, message: string, error?: Error, context?: Record<string, unknown>): void {
    this.log('error', category, message, error, context);
  }

  /**
   * 记录警告日志
   * @param category 错误分类
   * @param message 警告消息
   * @param context 上下文信息(可选)
   */
  warn(category: LogCategory, message: string, context?: Record<string, unknown>): void {
    this.log('warn', category, message, undefined, context);
  }

  /**
   * 记录日志(内部方法)
   */
  private log(
    level: LogLevel,
    category: LogCategory,
    message: string,
    error?: Error,
    context?: Record<string, unknown>,
  ): void {
    try {
      const log: ErrorLog = {
        id: generateUUID(),
        timestamp: Date.now(),
        level,
        category,
        message,
        stack: error?.stack,
        context,
      };

      this.saveLogs(log);

      // 开发环境下也输出到控制台
      if (process.env.NODE_ENV === 'development') {
        const logFn = level === 'error' ? console.error : console.warn;
        logFn(`[${category}] ${message}`, error || '', context || '');
      }
    } catch (e) {
      // 日志记录失败,输出到控制台
      console.error('Failed to log error:', e);
    }
  }

  /**
   * 保存日志到存储
   */
  private saveLogs(newLog: ErrorLog): void {
    try {
      const logs = this.getLogs();
      logs.push(newLog);

      // 保持最新 N 条
      if (logs.length > this.maxLogs) {
        logs.shift(); // 移除最旧的一条
      }

      uni.setStorageSync(STORAGE_KEY_ERROR_LOGS, JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to save logs:', e);
    }
  }

  /**
   * 获取所有日志
   */
  getLogs(): ErrorLog[] {
    try {
      const logsStr = uni.getStorageSync(STORAGE_KEY_ERROR_LOGS);
      if (!logsStr) return [];

      return JSON.parse(logsStr) as ErrorLog[];
    } catch (e) {
      console.error('Failed to get logs:', e);
      return [];
    }
  }

  /**
   * 导出日志为文本格式
   */
  exportLogs(): string {
    const logs = this.getLogs();

    return logs
      .map((log) => {
        const timestamp = new Date(log.timestamp).toISOString();
        let output = `[${timestamp}] [${log.level.toUpperCase()}] [${log.category}] ${log.message}\n`;

        if (log.stack) {
          output += `Stack: ${log.stack}\n`;
        }

        if (log.context && Object.keys(log.context).length > 0) {
          output += `Context: ${JSON.stringify(log.context, null, 2)}\n`;
        }

        output += '\n---\n\n';

        return output;
      })
      .join('');
  }

  /**
   * 清空所有日志
   */
  clearLogs(): void {
    try {
      uni.removeStorageSync(STORAGE_KEY_ERROR_LOGS);
    } catch (e) {
      console.error('Failed to clear logs:', e);
    }
  }
}

export const logger = new Logger();
export default logger;

