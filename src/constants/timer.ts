/**
 * 计时器相关常量
 */

// 默认时长(毫秒)
export const DEFAULT_WORK_DURATION = 25 * 60 * 1000; // 25 分钟
export const DEFAULT_BREAK_DURATION = 5 * 60 * 1000; // 5 分钟
export const DEFAULT_LONG_BREAK_DURATION = 15 * 60 * 1000; // 15 分钟

// 时长范围限制
export const MIN_DURATION = 1 * 60 * 1000; // 最小 1 分钟
export const MAX_DURATION = 180 * 60 * 1000; // 最大 3 小时
export const MIN_BREAK_DURATION = 1 * 60 * 1000; // 最小休息 1 分钟
export const MAX_BREAK_DURATION = 60 * 60 * 1000; // 最大休息 1 小时

// 计时器精度
export const TIMER_TICK_INTERVAL = 100; // 每 100ms 更新一次
export const TIMER_ACCURACY_THRESHOLD = 100; // 精度要求 ±100ms

// 崩溃恢复阈值
export const CRASH_RECOVERY_THRESHOLD = 5 * 60 * 1000; // 5 分钟
export const BACKGROUND_COMPENSATION_ENABLED = true; // 启用后台时间补偿

// 状态持久化
export const PERSIST_DEBOUNCE_DELAY = 300; // 防抖延迟(毫秒)

