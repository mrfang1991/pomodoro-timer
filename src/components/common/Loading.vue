<template>
  <view class="loading-container" :class="containerClass">
    <view class="loading-spinner" :class="spinnerClass"></view>
    <text v-if="text" class="loading-text text-secondary mt-16rpx">{{ text }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  center?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  text: '',
  center: false,
});

const containerClass = computed(() => {
  return props.center ? 'flex flex-col items-center justify-center min-h-200rpx' : '';
});

const spinnerClass = computed(() => {
  const sizeMap = {
    sm: 'w-40rpx h-40rpx',
    md: 'w-60rpx h-60rpx',
    lg: 'w-80rpx h-80rpx',
  };
  return sizeMap[props.size];
});
</script>

<style scoped>
.loading-spinner {
  border: 4rpx solid rgba(59, 130, 246, 0.1);
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  font-size: 24rpx;
}
</style>

