/**
 * 计时器引擎 - 基于 performance.now() 的高精度计时
 * 精度: ±100ms (符合宪章原则 IV)
 */

import { TIMER_TICK_INTERVAL } from '@/constants/timer';

export class TimerEngine {
  private startTime = 0;
  private intervalId: number | null = null;
  private tickCallback?: (remaining: number) => void;
  private completeCallback?: () => void;
  private duration = 0;

  /**
   * 启动计时器
   * @param duration 时长(毫秒)
   * @param onTick 每次 tick 的回调(传入剩余时间)
   * @param onComplete 完成时的回调
   */
  start(duration: number, onTick: (remaining: number) => void, onComplete: () => void): void {
    this.duration = duration;
    this.startTime = performance.now();
    this.tickCallback = onTick;
    this.completeCallback = onComplete;

    this.intervalId = setInterval(() => {
      this.tick();
    }, TIMER_TICK_INTERVAL) as unknown as number;

    // 立即执行一次 tick
    this.tick();
  }

  /**
   * 每次 tick 执行
   */
  private tick(): void {
    const elapsed = this.getElapsed();
    const remaining = Math.max(0, this.duration - elapsed);

    if (remaining <= 0) {
      this.stop();
      this.completeCallback?.();
    } else {
      this.tickCallback?.(remaining);
    }
  }

  /**
   * 停止计时器
   */
  stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * 获取已经过的时间
   * @returns 已经过时间(毫秒)
   */
  getElapsed(): number {
    if (this.startTime === 0) return 0;
    return performance.now() - this.startTime;
  }

  /**
   * 检查计时器是否正在运行
   */
  isRunning(): boolean {
    return this.intervalId !== null;
  }

  /**
   * 重置计时器
   */
  reset(): void {
    this.stop();
    this.startTime = 0;
    this.duration = 0;
    this.tickCallback = undefined;
    this.completeCallback = undefined;
  }
}

export default TimerEngine;

