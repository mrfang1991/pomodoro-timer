/**
 * 音频播放服务 - 跨平台音频播放
 */

import { AUDIO_FILES, AUDIO_DEFAULT_VOLUME } from '@/constants/audio-files';
import { logger } from './logger';

class AudioPlayer {
  private audioContext: UniApp.InnerAudioContext | null = null;

  /**
   * 播放音频
   * @param soundType 音频类型
   * @returns 是否播放成功
   */
  async play(soundType: string): Promise<boolean> {
    try {
      const audioPath = AUDIO_FILES[soundType];
      if (!audioPath) {
        logger.warn('audio', `Unknown sound type: ${soundType}`);
        return false;
      }

      // 创建音频上下文
      this.audioContext = uni.createInnerAudioContext();
      this.audioContext.src = audioPath;
      this.audioContext.volume = AUDIO_DEFAULT_VOLUME;

      // 播放音频
      this.audioContext.play();

      // 监听播放完成
      return new Promise((resolve) => {
        if (!this.audioContext) {
          resolve(false);
          return;
        }

        this.audioContext.onPlay(() => {
          resolve(true);
        });

        this.audioContext.onError((error) => {
          logger.error('audio', 'Audio playback failed', new Error(JSON.stringify(error)));
          resolve(false);
        });

        this.audioContext.onEnded(() => {
          this.cleanup();
        });
      });
    } catch (error) {
      logger.error('audio', 'Failed to play audio', error as Error, { soundType });
      return false;
    }
  }

  /**
   * 停止播放
   */
  stop(): void {
    if (this.audioContext) {
      this.audioContext.stop();
      this.cleanup();
    }
  }

  /**
   * 清理音频上下文
   */
  private cleanup(): void {
    if (this.audioContext) {
      this.audioContext.destroy();
      this.audioContext = null;
    }
  }
}

export const audioPlayer = new AudioPlayer();
export default audioPlayer;

