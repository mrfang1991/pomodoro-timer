import { describe, it, expect } from 'vitest';
import { isToday, isThisWeek, isThisMonth, formatDate, formatDateTime } from '@/utils/date';

describe('utils/date', () => {
  describe('isToday', () => {
    it('应该正确识别今天的时间戳', () => {
      const now = Date.now();
      expect(isToday(now)).toBe(true);

      const todayMorning = new Date();
      todayMorning.setHours(0, 0, 0, 0);
      expect(isToday(todayMorning.getTime())).toBe(true);

      const todayNight = new Date();
      todayNight.setHours(23, 59, 59, 999);
      expect(isToday(todayNight.getTime())).toBe(true);
    });

    it('应该正确识别非今天的时间戳', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isToday(yesterday.getTime())).toBe(false);

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      expect(isToday(tomorrow.getTime())).toBe(false);
    });
  });

  describe('formatDate', () => {
    it('应该正确格式化日期', () => {
      const timestamp = new Date('2024-12-14T10:30:00').getTime();
      expect(formatDate(timestamp)).toBe('2024-12-14');
    });

    it('应该正确处理月份和日期补零', () => {
      const timestamp = new Date('2024-01-05T00:00:00').getTime();
      expect(formatDate(timestamp)).toBe('2024-01-05');
    });
  });

  describe('formatDateTime', () => {
    it('应该正确格式化日期时间', () => {
      const timestamp = new Date('2024-12-14T10:30:15').getTime();
      expect(formatDateTime(timestamp)).toBe('2024-12-14 10:30:15');
    });

    it('应该正确处理时间补零', () => {
      const timestamp = new Date('2024-01-05T01:02:03').getTime();
      expect(formatDateTime(timestamp)).toBe('2024-01-05 01:02:03');
    });
  });
});

