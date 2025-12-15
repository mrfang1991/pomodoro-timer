import { describe, it, expect, beforeEach, vi } from 'vitest';
import { logger } from '@/services/logger';

describe('services/logger', () => {
  beforeEach(() => {
    // 清空日志
    logger.clearLogs();
    vi.clearAllMocks();
  });

  describe('error', () => {
    it('应该记录错误日志', () => {
      logger.error('timer', 'Test error message');

      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0].level).toBe('error');
      expect(logs[0].category).toBe('timer');
      expect(logs[0].message).toBe('Test error message');
    });

    it('应该记录错误对象的堆栈', () => {
      const error = new Error('Test error');
      logger.error('storage', 'Storage failed', error);

      const logs = logger.getLogs();
      expect(logs[0].stack).toBeDefined();
      expect(logs[0].stack).toContain('Error: Test error');
    });

    it('应该记录上下文信息', () => {
      const context = { key: 'test-key', value: 123 };
      logger.error('storage', 'Failed to save', undefined, context);

      const logs = logger.getLogs();
      expect(logs[0].context).toEqual(context);
    });
  });

  describe('warn', () => {
    it('应该记录警告日志', () => {
      logger.warn('audio', 'Audio playback warning');

      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0].level).toBe('warn');
      expect(logs[0].category).toBe('audio');
      expect(logs[0].message).toBe('Audio playback warning');
    });
  });

  describe('循环队列', () => {
    it('应该保持最新 100 条日志', () => {
      // 记录 120 条日志
      for (let i = 0; i < 120; i++) {
        logger.error('timer', `Error ${i}`);
      }

      const logs = logger.getLogs();
      expect(logs).toHaveLength(100);
      // 应该保留最新的日志(20-119)
      expect(logs[0].message).toBe('Error 20');
      expect(logs[99].message).toBe('Error 119');
    });
  });

  describe('exportLogs', () => {
    it('应该导出文本格式的日志', () => {
      logger.error('timer', 'Error 1');
      logger.warn('audio', 'Warning 1');

      const exported = logger.exportLogs();
      expect(exported).toContain('Error 1');
      expect(exported).toContain('Warning 1');
      expect(exported).toContain('[ERROR]');
      expect(exported).toContain('[WARN]');
      expect(exported).toContain('[timer]');
      expect(exported).toContain('[audio]');
    });

    it('导出的日志应该包含时间戳', () => {
      logger.error('timer', 'Test error');

      const exported = logger.exportLogs();
      // 检查是否包含 ISO 时间戳格式
      expect(exported).toMatch(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
    });

    it('导出的日志应该包含堆栈信息', () => {
      const error = new Error('Test error');
      logger.error('timer', 'Error with stack', error);

      const exported = logger.exportLogs();
      expect(exported).toContain('Stack:');
      expect(exported).toContain('Error: Test error');
    });

    it('导出的日志应该包含上下文信息', () => {
      logger.error('storage', 'Storage error', undefined, { key: 'test' });

      const exported = logger.exportLogs();
      expect(exported).toContain('Context:');
      expect(exported).toContain('"key": "test"');
    });
  });

  describe('clearLogs', () => {
    it('应该清空所有日志', () => {
      logger.error('timer', 'Error 1');
      logger.error('timer', 'Error 2');

      expect(logger.getLogs()).toHaveLength(2);

      logger.clearLogs();
      expect(logger.getLogs()).toHaveLength(0);
    });
  });
});

