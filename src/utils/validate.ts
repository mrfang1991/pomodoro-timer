/**
 * 数据验证工具函数
 */

import type { TimerSession } from '@/models/timer';
import type { TaskRecord } from '@/models/task';
import type { UserSettings } from '@/models/settings';
import { MIN_DURATION, MAX_DURATION } from '@/constants/timer';

/**
 * 验证计时器会话数据
 * @param data 待验证数据
 * @returns 验证通过返回 true,否则返回 false
 */
export function validateTimerSession(data: unknown): data is TimerSession {
  if (!data || typeof data !== 'object') return false;
  const session = data as Partial<TimerSession>;

  return !!(
    session.id &&
    typeof session.id === 'string' &&
    typeof session.startTime === 'number' &&
    session.startTime >= 0 &&
    typeof session.duration === 'number' &&
    session.duration >= MIN_DURATION &&
    session.duration <= MAX_DURATION &&
    typeof session.elapsed === 'number' &&
    session.elapsed >= 0 &&
    typeof session.remaining === 'number' &&
    session.remaining >= 0 &&
    session.state &&
    ['idle', 'running', 'paused', 'completed', 'cancelled'].includes(session.state)
  );
}

/**
 * 验证任务记录数据
 * @param data 待验证数据
 * @returns 验证通过返回 true,否则返回 false
 */
export function validateTaskRecord(data: unknown): data is TaskRecord {
  if (!data || typeof data !== 'object') return false;
  const record = data as Partial<TaskRecord>;

  return !!(
    record.id &&
    typeof record.id === 'string' &&
    typeof record.startTime === 'number' &&
    record.startTime >= 0 &&
    typeof record.endTime === 'number' &&
    record.endTime >= record.startTime &&
    typeof record.duration === 'number' &&
    record.duration >= MIN_DURATION &&
    typeof record.actualDuration === 'number' &&
    record.actualDuration >= 0 &&
    record.actualDuration <= record.duration &&
    record.status &&
    ['completed', 'cancelled', 'interrupted'].includes(record.status) &&
    typeof record.createdAt === 'number' &&
    record.createdAt >= 0
  );
}

/**
 * 验证用户设置数据
 * @param data 待验证数据
 * @returns 验证通过返回 true,否则返回 false
 */
export function validateUserSettings(data: unknown): data is UserSettings {
  if (!data || typeof data !== 'object') return false;
  const settings = data as Partial<UserSettings>;

  return !!(
    typeof settings.workDuration === 'number' &&
    settings.workDuration >= MIN_DURATION &&
    settings.workDuration <= MAX_DURATION &&
    typeof settings.breakDuration === 'number' &&
    settings.breakDuration >= MIN_DURATION &&
    typeof settings.soundEnabled === 'boolean' &&
    settings.soundType &&
    ['bell-1', 'bell-2', 'bell-3'].includes(settings.soundType) &&
    typeof settings.vibrationEnabled === 'boolean' &&
    typeof settings.autoStartBreak === 'boolean' &&
    settings.theme &&
    ['auto', 'light', 'dark'].includes(settings.theme) &&
    typeof settings.version === 'number' &&
    settings.version >= 1
  );
}

/**
 * UUID v4 验证
 * @param uuid 待验证的 UUID 字符串
 * @returns 是否为有效的 UUID v4
 */
export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

/**
 * 生成 UUID v4
 * @returns UUID v4 字符串
 */
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

