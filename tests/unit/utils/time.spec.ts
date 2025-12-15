import { describe, it, expect } from 'vitest';
import { formatTime, formatTimeWithHours, parseTime, formatDuration } from '@/utils/time';

describe('utils/time', () => {
  describe('formatTime', () => {
    it('应该正确格式化整分钟', () => {
      expect(formatTime(25 * 60 * 1000)).toBe('25:00');
      expect(formatTime(5 * 60 * 1000)).toBe('05:00');
      expect(formatTime(0)).toBe('00:00');
    });

    it('应该正确格式化分钟和秒', () => {
      expect(formatTime(1 * 60 * 1000 + 30 * 1000)).toBe('01:30');
      expect(formatTime(10 * 60 * 1000 + 45 * 1000)).toBe('10:45');
      expect(formatTime(59 * 60 * 1000 + 59 * 1000)).toBe('59:59');
    });

    it('应该正确处理不足1分钟的时间', () => {
      expect(formatTime(30 * 1000)).toBe('00:30');
      expect(formatTime(5 * 1000)).toBe('00:05');
      expect(formatTime(999)).toBe('00:00');
    });

    it('应该正确处理超过1小时的时间(显示分钟数)', () => {
      expect(formatTime(60 * 60 * 1000)).toBe('60:00');
      expect(formatTime(90 * 60 * 1000)).toBe('90:00');
    });
  });

  describe('formatTimeWithHours', () => {
    it('应该在不足1小时时使用 MM:SS 格式', () => {
      expect(formatTimeWithHours(25 * 60 * 1000)).toBe('25:00');
      expect(formatTimeWithHours(59 * 60 * 1000 + 59 * 1000)).toBe('59:59');
    });

    it('应该在超过1小时时使用 HH:MM:SS 格式', () => {
      expect(formatTimeWithHours(60 * 60 * 1000)).toBe('01:00:00');
      expect(formatTimeWithHours(90 * 60 * 1000)).toBe('01:30:00');
      expect(formatTimeWithHours(2 * 60 * 60 * 1000 + 15 * 60 * 1000 + 30 * 1000)).toBe(
        '02:15:30',
      );
    });
  });

  describe('parseTime', () => {
    it('应该正确解析 MM:SS 格式', () => {
      expect(parseTime('25:00')).toBe(25 * 60 * 1000);
      expect(parseTime('05:30')).toBe(5 * 60 * 1000 + 30 * 1000);
      expect(parseTime('00:00')).toBe(0);
    });

    it('应该在格式错误时抛出异常', () => {
      expect(() => parseTime('25')).toThrow('Invalid time format');
      expect(() => parseTime('25:00:00')).toThrow('Invalid time format');
      expect(() => parseTime('')).toThrow('Invalid time format');
    });

    it('应该在数值无效时抛出异常', () => {
      expect(() => parseTime('aa:bb')).toThrow('Invalid time values');
      expect(() => parseTime('25:XX')).toThrow('Invalid time values');
    });
  });

  describe('formatDuration', () => {
    it('应该正确格式化分钟', () => {
      expect(formatDuration(25 * 60 * 1000)).toBe('25 分钟');
      expect(formatDuration(5 * 60 * 1000)).toBe('5 分钟');
      expect(formatDuration(1 * 60 * 1000)).toBe('1 分钟');
    });

    it('应该正确格式化小时和分钟', () => {
      expect(formatDuration(60 * 60 * 1000)).toBe('1 小时');
      expect(formatDuration(90 * 60 * 1000)).toBe('1 小时 30 分钟');
      expect(formatDuration(2 * 60 * 60 * 1000 + 15 * 60 * 1000)).toBe('2 小时 15 分钟');
    });

    it('应该在不足1分钟时显示秒数', () => {
      expect(formatDuration(30 * 1000)).toBe('30 秒');
      expect(formatDuration(5 * 1000)).toBe('5 秒');
      expect(formatDuration(0)).toBe('0 秒');
    });

    it('应该在超过1小时时不显示秒数', () => {
      expect(formatDuration(60 * 60 * 1000 + 30 * 1000)).toBe('1 小时');
      expect(formatDuration(90 * 60 * 1000 + 45 * 1000)).toBe('1 小时 30 分钟');
    });
  });
});

