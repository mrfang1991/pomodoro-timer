/**
 * 本地存储键名常量
 */

// 计时器相关
export const STORAGE_KEY_TIMER_STATE = 'timer-state'; // 计时器运行时状态

// 历史记录相关
export const STORAGE_KEY_TASK_HISTORY = 'task-history'; // 任务历史记录

// 设置相关
export const STORAGE_KEY_USER_SETTINGS = 'user-settings'; // 用户设置

// 标签相关(P4)
export const STORAGE_KEY_TAGS = 'task-tags'; // 任务标签

// 日志相关
export const STORAGE_KEY_ERROR_LOGS = 'error-logs'; // 错误日志

// 容量限制
export const MAX_TASK_HISTORY_COUNT = 10000; // 最多保存 10000 条历史记录
export const MAX_ERROR_LOG_COUNT = 100; // 最多保存 100 条错误日志
export const MAX_TAGS_COUNT = 50; // 最多 50 个标签(P4)

