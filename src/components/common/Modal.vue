<template>
  <view v-if="visible" class="modal-overlay" @click="handleOverlayClick">
    <view class="modal-container" @click.stop>
      <view class="modal-header">
        <text class="modal-title text-xl font-medium">{{ title }}</text>
        <text v-if="showClose" class="modal-close" @click="handleClose">✕</text>
      </view>
      <view class="modal-body">
        <slot>
          <text class="text-base text-secondary">{{ content }}</text>
        </slot>
      </view>
      <view v-if="showFooter" class="modal-footer flex gap-16rpx">
        <CustomButton v-if="showCancel" type="secondary" block @click="handleCancel">
          {{ cancelText }}
        </CustomButton>
        <CustomButton type="primary" block @click="handleConfirm">
          {{ confirmText }}
        </CustomButton>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import CustomButton from './CustomButton.vue';

interface Props {
  modelValue: boolean;
  title: string;
  content?: string;
  showClose?: boolean;
  showFooter?: boolean;
  showCancel?: boolean;
  confirmText?: string;
  cancelText?: string;
  closeOnOverlay?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  content: '',
  showClose: true,
  showFooter: true,
  showCancel: true,
  confirmText: '确定',
  cancelText: '取消',
  closeOnOverlay: true,
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  confirm: [];
  cancel: [];
  close: [];
}>();

const visible = ref(props.modelValue);

watch(
  () => props.modelValue,
  (val) => {
    visible.value = val;
  },
);

const handleClose = (): void => {
  visible.value = false;
  emit('update:modelValue', false);
  emit('close');
};

const handleConfirm = (): void => {
  emit('confirm');
  handleClose();
};

const handleCancel = (): void => {
  emit('cancel');
  handleClose();
};

const handleOverlayClick = (): void => {
  if (props.closeOnOverlay) {
    handleClose();
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-container {
  background-color: var(--bg-base);
  border-radius: var(--radius-md);
  width: 600rpx;
  max-width: 90vw;
  box-shadow: var(--shadow-lg);
  animation: modal-fade-in 0.2s ease-out;
}

@keyframes modal-fade-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 1px solid var(--border-base);
}

.modal-title {
  color: var(--text-primary);
}

.modal-close {
  font-size: 40rpx;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0 8rpx;
}

.modal-close:hover {
  color: var(--text-primary);
}

.modal-body {
  padding: 32rpx;
  max-height: 60vh;
  overflow-y: auto;
}

.modal-footer {
  padding: 24rpx 32rpx 32rpx;
}
</style>

