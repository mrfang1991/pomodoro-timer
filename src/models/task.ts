/**
 * 任务记录相关类型定义
 */

// 任务状态枚举
export enum TaskStatus {
  COMPLETED = 'completed', // 已完成(正常结束)
  CANCELLED = 'cancelled', // 已取消(用户主动取消)
  INTERRUPTED = 'interrupted', // 已中断(崩溃/强制关闭)
}

// 任务记录接口(历史数据,持久化)
export interface TaskRecord {
  id: string; // 记录唯一标识(UUID v4)
  startTime: number; // 开始时间戳(Date.now())
  endTime: number; // 结束时间戳(Date.now())
  duration: number; // 设定时长(毫秒)
  actualDuration: number; // 实际完成时长(毫秒)
  status: TaskStatus; // 完成状态
  tagId?: string; // 关联标签ID(P4)
  createdAt: number; // 创建时间戳(Date.now())
}

// 任务统计数据
export interface TaskStatistics {
  totalCount: number; // 总任务数
  completedCount: number; // 完成任务数
  cancelledCount: number; // 取消任务数
  interruptedCount: number; // 中断任务数
  totalDuration: number; // 总时长(毫秒)
  averageDuration: number; // 平均时长(毫秒)
}

