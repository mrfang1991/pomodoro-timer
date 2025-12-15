<template>
  <view class="empty-container flex flex-col items-center justify-center p-64rpx">
    <view class="empty-icon text-128rpx mb-32rpx">{{ icon }}</view>
    <text class="empty-title text-lg font-medium text-primary mb-16rpx">{{ title }}</text>
    <text v-if="description" class="empty-description text-base text-secondary text-center">
      {{ description }}
    </text>
    <slot name="action"></slot>
  </view>
</template>

<script setup lang="ts">
interface Props {
  icon?: string;
  title: string;
  description?: string;
}

withDefaults(defineProps<Props>(), {
  icon: '📭',
  description: '',
});
</script>

<style scoped>
.empty-container {
  min-height: 400rpx;
}

.empty-icon {
  opacity: 0.6;
}

.empty-description {
  max-width: 500rpx;
  line-height: 1.6;
}
</style>

