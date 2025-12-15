/**
 * 错误日志相关类型定义
 */

// 日志级别
export type LogLevel = 'error' | 'warn';

// 日志分类
export type LogCategory = 'timer' | 'storage' | 'audio' | 'notification';

// 错误日志接口
export interface ErrorLog {
  id: string; // 日志唯一标识(UUID v4)
  timestamp: number; // 错误发生时间(Date.now())
  level: LogLevel; // 日志级别
  category: LogCategory; // 错误分类
  message: string; // 错误消息
  stack?: string; // 堆栈跟踪
  context?: Record<string, unknown>; // 上下文信息(JSON)
}

