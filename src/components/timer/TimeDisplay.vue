<template>
  <view class="time-display flex flex-col items-center">
    <text class="time-text text-4xl font-bold text-primary">{{ formattedTime }}</text>
    <text v-if="showLabel" class="time-label text-sm text-secondary mt-8rpx">{{ label }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatTime } from '@/utils/time';

interface Props {
  time: number; // 时间(毫秒)
  showLabel?: boolean;
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  showLabel: false,
  label: '剩余时间',
});

const formattedTime = computed(() => formatTime(props.time));
</script>

<style scoped>
.time-display {
  user-select: none;
}

.time-text {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.05em;
}
</style>

