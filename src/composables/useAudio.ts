/**
 * 音频播放 Composable
 * 封装音频播放服务
 */

import { ref } from 'vue';
import { audioPlayer } from '@/services/audio-player';
import type { SoundType } from '@/models/settings';
import { logger } from '@/services/logger';

export function useAudio() {
  const isPlaying = ref(false);
  const currentSound = ref<SoundType | null>(null);

  /**
   * 播放提醒音
   * @param soundType 音频类型
   */
  const play = async (soundType: SoundType): Promise<void> => {
    try {
      isPlaying.value = true;
      currentSound.value = soundType;

      const success = await audioPlayer.play(soundType);
      if (!success) {
        logger.warn('audio', `Failed to play sound: ${soundType}`);
      }
    } catch (error) {
      logger.error('audio', 'Error playing audio', error as Error, { soundType });
    } finally {
      isPlaying.value = false;
      currentSound.value = null;
    }
  };

  /**
   * 停止播放
   */
  const stop = (): void => {
    try {
      audioPlayer.stop();
      isPlaying.value = false;
      currentSound.value = null;
    } catch (error) {
      logger.error('audio', 'Error stopping audio', error as Error);
    }
  };

  return {
    isPlaying,
    currentSound,
    play,
    stop,
  };
}

