<template>
  <div
    :class="buttonClass"
    :disabled="disabled"
    :type="nativeType"
    @click="handleClick"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  type?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  nativeType?: 'button' | 'submit' | 'reset';
  block?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'primary',
  size: 'md',
  disabled: false,
  nativeType: 'button',
  block: false,
});

const emit = defineEmits<{
  click: [event: Event];
}>();

const buttonClass = computed(() => {
  const classes = ['btn'];

  // 类型样式
  if (props.type === 'primary') {
    classes.push('btn-primary');
  } else if (props.type === 'secondary') {
    classes.push('btn-secondary');
  } else if (props.type === 'danger') {
    classes.push('btn-danger');
  }

  // 尺寸样式
  if (props.size === 'sm') {
    classes.push('text-sm', 'p-16rpx');
  } else if (props.size === 'lg') {
    classes.push('text-lg', 'p-32rpx');
  }

  // 块级按钮
  if (props.block) {
    classes.push('w-full');
  }

  // 禁用状态
  if (props.disabled) {
    classes.push('opacity-50', 'cursor-not-allowed');
  }

  return classes.join(' ');
});

const handleClick = (event: Event): void => {
  console.log('handleClick');
  if (!props.disabled) {
    emit('click', event);
  }
};
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  user-select: none;
  transition: all 100ms ease-in-out;
}

.btn:active:not([disabled]) {
  transform: scale(0.98);
}
</style>

