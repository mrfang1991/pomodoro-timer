/**
 * 音频文件路径常量
 */

// 提醒音文件路径
export const AUDIO_BELL_1 = '/static/audio/bell-1.mp3';
export const AUDIO_BELL_2 = '/static/audio/bell-2.mp3';
export const AUDIO_BELL_3 = '/static/audio/bell-3.mp3';

// 音频文件映射
export const AUDIO_FILES: Record<string, string> = {
  'bell-1': AUDIO_BELL_1,
  'bell-2': AUDIO_BELL_2,
  'bell-3': AUDIO_BELL_3,
};

// 音频播放配置
export const AUDIO_DEFAULT_VOLUME = 1.0; // 默认音量
export const AUDIO_LOOP_COUNT = 1; // 播放次数
export const AUDIO_TIMEOUT = 5000; // 播放超时(毫秒)

