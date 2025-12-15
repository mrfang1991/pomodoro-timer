import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { TimerEngine } from '@/services/timer-engine';

describe('services/timer-engine', () => {
  let engine: TimerEngine;

  beforeEach(() => {
    vi.useFakeTimers();
    engine = new TimerEngine();
  });

  afterEach(() => {
    engine.stop();
    vi.useRealTimers();
  });

  describe('start', () => {
    it('应该启动计时器并定期调用 onTick 回调', () => {
      const onTick = vi.fn();
      const onComplete = vi.fn();
      const duration = 5000; // 5 秒

      engine.start(duration, onTick, onComplete);

      // 前进 100ms
      vi.advanceTimersByTime(100);
      expect(onTick).toHaveBeenCalled();
      const firstCall = onTick.mock.calls[0][0];
      expect(firstCall).toBeLessThanOrEqual(duration);
      expect(firstCall).toBeGreaterThan(duration - 200); // 允许误差
    });

    it('应该在时间到达时调用 onComplete 回调', () => {
      const onTick = vi.fn();
      const onComplete = vi.fn();
      const duration = 1000; // 1 秒

      engine.start(duration, onTick, onComplete);

      // 前进到时间结束
      vi.advanceTimersByTime(1100);

      expect(onComplete).toHaveBeenCalled();
      expect(engine.isRunning()).toBe(false);
    });

    it('应该准确计算剩余时间', () => {
      const onTick = vi.fn();
      const onComplete = vi.fn();
      const duration = 10000; // 10 秒

      // Mock performance.now()
      let currentTime = 0;
      vi.spyOn(performance, 'now').mockImplementation(() => currentTime);

      engine.start(duration, onTick, onComplete);

      // 模拟时间流逝
      currentTime = 3000;
      vi.advanceTimersByTime(100);

      const remaining = onTick.mock.calls[onTick.mock.calls.length - 1][0];
      expect(remaining).toBeCloseTo(7000, -2); // 允许 ±100ms 误差
    });
  });

  describe('stop', () => {
    it('应该停止计时器', () => {
      const onTick = vi.fn();
      const onComplete = vi.fn();

      engine.start(5000, onTick, onComplete);
      const callCountBefore = onTick.mock.calls.length;

      engine.stop();
      vi.advanceTimersByTime(1000);

      // 停止后不应再调用回调
      expect(onTick.mock.calls.length).toBe(callCountBefore);
      expect(engine.isRunning()).toBe(false);
    });
  });

  describe('getElapsed', () => {
    it('应该返回已经过的时间', () => {
      let currentTime = 0;
      vi.spyOn(performance, 'now').mockImplementation(() => currentTime);

      const onTick = vi.fn();
      const onComplete = vi.fn();

      engine.start(10000, onTick, onComplete);

      currentTime = 3000;
      expect(engine.getElapsed()).toBeCloseTo(3000, -2);

      currentTime = 7000;
      expect(engine.getElapsed()).toBeCloseTo(7000, -2);
    });

    it('未启动时应该返回 0', () => {
      expect(engine.getElapsed()).toBe(0);
    });
  });

  describe('精度测试', () => {
    it('计时精度应该在 ±100ms 以内', () => {
      const onTick = vi.fn();
      const onComplete = vi.fn();
      const duration = 25 * 60 * 1000; // 25 分钟

      let currentTime = 0;
      vi.spyOn(performance, 'now').mockImplementation(() => currentTime);

      engine.start(duration, onTick, onComplete);

      // 模拟 25 分钟流逝
      currentTime = 25 * 60 * 1000;
      vi.advanceTimersByTime(100);

      const finalRemaining = onTick.mock.calls[onTick.mock.calls.length - 1][0];
      expect(Math.abs(finalRemaining)).toBeLessThanOrEqual(100); // 误差应在 100ms 内
    });
  });
});

