/**
 * 用户设置相关类型定义
 */

// 提醒音类型
export type SoundType = 'bell-1' | 'bell-2' | 'bell-3';

// 主题模式
export type ThemeMode = 'auto' | 'light' | 'dark';

// 用户设置接口
export interface UserSettings {
  workDuration: number; // 工作时长(毫秒,默认 25 分钟)
  breakDuration: number; // 休息时长(毫秒,默认 5 分钟)
  soundEnabled: boolean; // 是否启用提醒音
  soundType: SoundType; // 提醒音类型
  vibrationEnabled: boolean; // 是否启用振动(平台支持时)
  autoStartBreak: boolean; // 工作结束后自动开始休息倒计时
  theme: ThemeMode; // 主题模式
  version: number; // 设置版本号(用于迁移)
}

// 默认设置
export const DEFAULT_SETTINGS: UserSettings = {
  workDuration: 25 * 60 * 1000, // 25 分钟
  breakDuration: 5 * 60 * 1000, // 5 分钟
  soundEnabled: true,
  soundType: 'bell-1',
  vibrationEnabled: true,
  autoStartBreak: false,
  theme: 'auto',
  version: 1,
};

