<template>
  <view class="action-buttons flex gap-24rpx">
    <!-- 开始按钮 (idle 状态) -->
    <CustomButton
      v-if="state === 'idle'"
      type="primary"
      size="lg"
      block
      @click="handleStart"
    >
      开始
    </CustomButton>

    <!-- 暂停按钮 (running 状态) -->
    <CustomButton
      v-if="state === 'running'"
      type="secondary"
      size="lg"
      :style="{ flex: 1 }"
      @click="handlePause"
    >
      暂停
    </CustomButton>

    <!-- 继续按钮 (paused 状态) -->
    <CustomButton
      v-if="state === 'paused'"
      type="primary"
      size="lg"
      :style="{ flex: 1 }"
      @click="handleResume"
    >
      继续
    </CustomButton>

    <!-- 取消按钮 (running/paused 状态) -->
    <CustomButton
      v-if="state === 'running' || state === 'paused'"
      type="danger"
      size="lg"
      :style="{ flex: 1 }"
      @click="handleCancel"
    >
      取消
    </CustomButton>

    <!-- 完成按钮 (completed 状态) -->
    <CustomButton
      v-if="state === 'completed'"
      type="primary"
      size="lg"
      block
      @click="handleComplete"
    >
      完成
    </CustomButton>
  </view>
</template>

<script setup lang="ts">
import { TimerState } from '@/models/timer';
import CustomButton from '@/components/common/CustomButton.vue';

interface Props {
  state: TimerState;
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  disabled: false,
});

const emit = defineEmits<{
  start: [];
  pause: [];
  resume: [];
  cancel: [];
  complete: [];
}>();

const handleStart = (): void => {
  console.log('handleStart');
  emit('start');
};

const handlePause = (): void => {
  emit('pause');
};

const handleResume = (): void => {
  emit('resume');
};

const handleCancel = (): void => {
  emit('cancel');
};

const handleComplete = (): void => {
  emit('complete');
};
</script>

<style scoped>
.action-buttons {
  width: 100%;
  max-width: 600rpx;
}
</style>

