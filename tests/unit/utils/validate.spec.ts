import { describe, it, expect } from 'vitest';
import {
  validateTimerSession,
  validateTaskRecord,
  validateUserSettings,
  isValidUUID,
  generateUUID,
} from '@/utils/validate';
import { TimerState } from '@/models/timer';
import { TaskStatus } from '@/models/task';

describe('utils/validate', () => {
  describe('validateTimerSession', () => {
    it('应该验证有效的计时器会话', () => {
      const validSession = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 1000,
        duration: 25 * 60 * 1000,
        elapsed: 5 * 60 * 1000,
        remaining: 20 * 60 * 1000,
        state: TimerState.RUNNING,
      };
      expect(validateTimerSession(validSession)).toBe(true);
    });

    it('应该拒绝无效的数据类型', () => {
      expect(validateTimerSession(null)).toBe(false);
      expect(validateTimerSession(undefined)).toBe(false);
      expect(validateTimerSession('invalid')).toBe(false);
      expect(validateTimerSession(123)).toBe(false);
    });

    it('应该拒绝缺少必需字段的会话', () => {
      const invalidSession = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 1000,
        // 缺少 duration, elapsed, remaining, state
      };
      expect(validateTimerSession(invalidSession)).toBe(false);
    });

    it('应该拒绝无效的状态值', () => {
      const invalidSession = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 1000,
        duration: 25 * 60 * 1000,
        elapsed: 0,
        remaining: 25 * 60 * 1000,
        state: 'invalid-state',
      };
      expect(validateTimerSession(invalidSession)).toBe(false);
    });

    it('应该拒绝超出范围的时长', () => {
      const invalidSession = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 1000,
        duration: 30000, // 小于最小值 1 分钟
        elapsed: 0,
        remaining: 30000,
        state: TimerState.RUNNING,
      };
      expect(validateTimerSession(invalidSession)).toBe(false);
    });
  });

  describe('validateTaskRecord', () => {
    it('应该验证有效的任务记录', () => {
      const validRecord = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 1000,
        endTime: 2000,
        duration: 25 * 60 * 1000,
        actualDuration: 25 * 60 * 1000,
        status: TaskStatus.COMPLETED,
        createdAt: 1000,
      };
      expect(validateTaskRecord(validRecord)).toBe(true);
    });

    it('应该拒绝 endTime 早于 startTime 的记录', () => {
      const invalidRecord = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 2000,
        endTime: 1000, // 早于 startTime
        duration: 25 * 60 * 1000,
        actualDuration: 25 * 60 * 1000,
        status: TaskStatus.COMPLETED,
        createdAt: 1000,
      };
      expect(validateTaskRecord(invalidRecord)).toBe(false);
    });

    it('应该拒绝无效的状态值', () => {
      const invalidRecord = {
        id: '12345678-1234-4123-8123-123456789012',
        startTime: 1000,
        endTime: 2000,
        duration: 25 * 60 * 1000,
        actualDuration: 25 * 60 * 1000,
        status: 'invalid-status',
        createdAt: 1000,
      };
      expect(validateTaskRecord(invalidRecord)).toBe(false);
    });
  });

  describe('validateUserSettings', () => {
    it('应该验证有效的用户设置', () => {
      const validSettings = {
        workDuration: 25 * 60 * 1000,
        breakDuration: 5 * 60 * 1000,
        soundEnabled: true,
        soundType: 'bell-1',
        vibrationEnabled: true,
        autoStartBreak: false,
        theme: 'auto',
        version: 1,
      };
      expect(validateUserSettings(validSettings)).toBe(true);
    });

    it('应该拒绝无效的 soundType', () => {
      const invalidSettings = {
        workDuration: 25 * 60 * 1000,
        breakDuration: 5 * 60 * 1000,
        soundEnabled: true,
        soundType: 'invalid-sound',
        vibrationEnabled: true,
        autoStartBreak: false,
        theme: 'auto',
        version: 1,
      };
      expect(validateUserSettings(invalidSettings)).toBe(false);
    });

    it('应该拒绝无效的 theme', () => {
      const invalidSettings = {
        workDuration: 25 * 60 * 1000,
        breakDuration: 5 * 60 * 1000,
        soundEnabled: true,
        soundType: 'bell-1',
        vibrationEnabled: true,
        autoStartBreak: false,
        theme: 'invalid-theme',
        version: 1,
      };
      expect(validateUserSettings(invalidSettings)).toBe(false);
    });
  });

  describe('isValidUUID', () => {
    it('应该验证有效的 UUID v4', () => {
      expect(isValidUUID('12345678-1234-4123-8123-123456789012')).toBe(true);
      expect(isValidUUID('a1b2c3d4-5678-4abc-9def-123456789abc')).toBe(true);
    });

    it('应该拒绝无效的 UUID 格式', () => {
      expect(isValidUUID('invalid-uuid')).toBe(false);
      expect(isValidUUID('12345678-1234-1123-8123-123456789012')).toBe(false); // 版本号不是 4
      expect(isValidUUID('12345678-1234-4123-0123-123456789012')).toBe(false); // 变体不正确
      expect(isValidUUID('')).toBe(false);
    });
  });

  describe('generateUUID', () => {
    it('应该生成有效的 UUID v4', () => {
      const uuid = generateUUID();
      expect(isValidUUID(uuid)).toBe(true);
    });

    it('应该生成唯一的 UUID', () => {
      const uuid1 = generateUUID();
      const uuid2 = generateUUID();
      expect(uuid1).not.toBe(uuid2);
    });

    it('生成的 UUID 应该有正确的格式', () => {
      const uuid = generateUUID();
      expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    });
  });
});

