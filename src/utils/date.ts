/**
 * 日期处理工具函数
 */

/**
 * 检查时间戳是否为今天
 * @param timestamp 时间戳(毫秒)
 * @returns 是否为今天
 */
export function isToday(timestamp: number): boolean {
  const date = new Date(timestamp);
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

/**
 * 检查时间戳是否在本周内
 * @param timestamp 时间戳(毫秒)
 * @returns 是否在本周
 */
export function isThisWeek(timestamp: number): boolean {
  const date = new Date(timestamp);
  const today = new Date();

  // 获取本周的开始时间(周一 00:00:00)
  const startOfWeek = new Date(today);
  const dayOfWeek = today.getDay();
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // 周日特殊处理
  startOfWeek.setDate(today.getDate() + diff);
  startOfWeek.setHours(0, 0, 0, 0);

  // 获取本周的结束时间(周日 23:59:59)
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return date >= startOfWeek && date <= endOfWeek;
}

/**
 * 检查时间戳是否在本月内
 * @param timestamp 时间戳(毫秒)
 * @returns 是否在本月
 */
export function isThisMonth(timestamp: number): boolean {
  const date = new Date(timestamp);
  const today = new Date();
  return date.getFullYear() === today.getFullYear() && date.getMonth() === today.getMonth();
}

/**
 * 获取时间戳的日期字符串(YYYY-MM-DD)
 * @param timestamp 时间戳(毫秒)
 * @returns 日期字符串
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 获取时间戳的日期时间字符串(YYYY-MM-DD HH:MM:SS)
 * @param timestamp 时间戳(毫秒)
 * @returns 日期时间字符串
 */
export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp);
  const dateStr = formatDate(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${dateStr} ${hours}:${minutes}:${seconds}`;
}

