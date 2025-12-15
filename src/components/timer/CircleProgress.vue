<template>
  <view class="circle-progress" :style="containerStyle">
    <svg :width="size" :height="size" class="circle-svg">
      <!-- 背景圆 -->
      <circle
        :cx="center"
        :cy="center"
        :r="radius"
        fill="none"
        :stroke="backgroundColor"
        :stroke-width="strokeWidth"
      />
      <!-- 进度圆 -->
      <circle
        :cx="center"
        :cy="center"
        :r="radius"
        fill="none"
        :stroke="progressColor"
        :stroke-width="strokeWidth"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        stroke-linecap="round"
        class="progress-circle"
      />
    </svg>
    <!-- 中心内容插槽 -->
    <view class="circle-content">
      <slot></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  progress: number; // 进度百分比 (0-100)
  size?: number; // 圆的大小(rpx)
  strokeWidth?: number; // 线条宽度(rpx)
  progressColor?: string; // 进度颜色
  backgroundColor?: string; // 背景颜色
}

const props = withDefaults(defineProps<Props>(), {
  size: 400,
  strokeWidth: 16,
  progressColor: '#3B82F6',
  backgroundColor: '#E5E7EB',
});

const center = computed(() => props.size / 2);
const radius = computed(() => (props.size - props.strokeWidth) / 2);
const circumference = computed(() => 2 * Math.PI * radius.value);

// 计算 stroke-dashoffset(进度)
const dashOffset = computed(() => {
  const progress = Math.max(0, Math.min(100, props.progress));
  return circumference.value * (1 - progress / 100);
});

const containerStyle = computed(() => ({
  width: `${props.size}rpx`,
  height: `${props.size}rpx`,
}));
</script>

<style scoped>
.circle-progress {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.circle-svg {
  transform: rotate(-90deg); /* 从顶部开始 */
}

.progress-circle {
  transition: stroke-dashoffset 0.3s ease-in-out;
}

.circle-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>

