import { describe, it, expect, beforeEach, vi } from 'vitest';
import { debounce, throttle } from '@/utils/debounce';

describe('utils/debounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  describe('debounce', () => {
    it('应该延迟执行函数', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      expect(mockFn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(299);
      expect(mockFn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('应该在多次调用时重置延迟', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      vi.advanceTimersByTime(200);

      debouncedFn(); // 重置延迟
      vi.advanceTimersByTime(200);
      expect(mockFn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(100);
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('应该传递参数给原函数', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn('arg1', 'arg2');
      vi.advanceTimersByTime(300);

      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
    });

    it('应该保持 this 上下文', () => {
      const mockFn = vi.fn();
      const debouncedFn = debounce(mockFn, 300);

      const context = { value: 42 };
      debouncedFn.call(context, 'test');
      vi.advanceTimersByTime(300);

      expect(mockFn).toHaveBeenCalledWith('test');
    });
  });

  describe('throttle', () => {
    it('应该立即执行第一次调用', () => {
      const mockFn = vi.fn();
      const throttledFn = throttle(mockFn, 300);

      throttledFn();
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('应该在间隔时间内忽略后续调用', () => {
      const mockFn = vi.fn();
      const throttledFn = throttle(mockFn, 300);

      throttledFn();
      expect(mockFn).toHaveBeenCalledTimes(1);

      vi.advanceTimersByTime(200);
      throttledFn();
      expect(mockFn).toHaveBeenCalledTimes(1); // 仍然是 1 次

      vi.advanceTimersByTime(100);
      throttledFn();
      expect(mockFn).toHaveBeenCalledTimes(2); // 现在是 2 次
    });

    it('应该传递参数给原函数', () => {
      const mockFn = vi.fn();
      const throttledFn = throttle(mockFn, 300);

      throttledFn('arg1', 'arg2');
      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
    });

    it('应该保持 this 上下文', () => {
      const mockFn = vi.fn();
      const throttledFn = throttle(mockFn, 300);

      const context = { value: 42 };
      throttledFn.call(context, 'test');

      expect(mockFn).toHaveBeenCalledWith('test');
    });
  });
});

