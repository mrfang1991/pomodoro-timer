/**
 * 时间格式化工具函数
 */

/**
 * 将毫秒转换为 MM:SS 格式
 * @param milliseconds 毫秒数
 * @returns 格式化的时间字符串(如 "25:00")
 */
export function formatTime(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * 将毫秒转换为 HH:MM:SS 格式(超过1小时时使用)
 * @param milliseconds 毫秒数
 * @returns 格式化的时间字符串(如 "01:25:30")
 */
export function formatTimeWithHours(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return formatTime(milliseconds);
}

/**
 * 将 MM:SS 格式字符串解析为毫秒
 * @param timeString 时间字符串(如 "25:00")
 * @returns 毫秒数
 */
export function parseTime(timeString: string): number {
  const parts = timeString.split(':');
  if (parts.length !== 2) {
    throw new Error('Invalid time format. Expected MM:SS');
  }

  const minutes = parseInt(parts[0], 10);
  const seconds = parseInt(parts[1], 10);

  if (isNaN(minutes) || isNaN(seconds)) {
    throw new Error('Invalid time values');
  }

  return (minutes * 60 + seconds) * 1000;
}

/**
 * 将毫秒转换为人类可读格式
 * @param milliseconds 毫秒数
 * @returns 格式化的字符串(如 "25 分钟" "1 小时 30 分钟")
 */
export function formatDuration(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours} 小时`);
  if (minutes > 0) parts.push(`${minutes} 分钟`);
  if (seconds > 0 && hours === 0) parts.push(`${seconds} 秒`);

  return parts.length > 0 ? parts.join(' ') : '0 秒';
}

