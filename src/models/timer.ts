/**
 * 计时器相关类型定义
 */

// 计时器状态枚举
export enum TimerState {
  IDLE = 'idle', // 初始状态,未开始
  RUNNING = 'running', // 运行中
  PAUSED = 'paused', // 已暂停
  COMPLETED = 'completed', // 已完成(时间到)
  CANCELLED = 'cancelled', // 已取消(用户主动取消)
}

// 计时会话接口(运行时状态,不持久化到历史)
export interface TimerSession {
  id: string; // 会话唯一标识(UUID v4)
  startTime: number; // 开始时间戳(performance.now())
  duration: number; // 设定时长(毫秒)
  elapsed: number; // 已经过时长(毫秒)
  remaining: number; // 剩余时长(毫秒)
  state: TimerState; // 计时器状态
  tagId?: string; // 关联标签ID(P4)
  backgroundTime?: number; // 进入后台时间戳(Date.now())
}

// 计时器配置
export interface TimerConfig {
  duration: number; // 时长(毫秒)
  tagId?: string; // 关联标签ID
}

