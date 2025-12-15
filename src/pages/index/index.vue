<template>
  <view class="timer-page flex flex-col items-center justify-center min-h-screen px-48rpx">
    <!-- 圆形进度条 -->
    <CircleProgress :progress="progress" :size="600">
      <TimeDisplay :time="remaining" show-label />
    </CircleProgress>

    <!-- 操作按钮 -->
    <view class="mt-80rpx w-full">
      <ActionButtons
        :state="state"
        @start="handleStart"
        @pause="handlePause"
        @resume="handleResume"
        @cancel="handleCancel"
        @complete="handleComplete"
      />
    </view>

    <!-- 提示信息 -->
    <text v-if="isCompleted" class="mt-48rpx text-lg text-primary">
      🎉 计时完成！
    </text>

    <div
      @click="handleClick"
    >
      测试
    </div>
  </view>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { useTimer } from '@/composables/useTimer';
import { useCrashRecovery } from '@/composables/useCrashRecovery';
import { useNotification } from '@/composables/useNotification';
import { useTimerStore } from '@/store/timer';
import CircleProgress from '@/components/timer/CircleProgress.vue';
import TimeDisplay from '@/components/timer/TimeDisplay.vue';
import ActionButtons from '@/components/timer/ActionButtons.vue';

// 计时器逻辑
const timer = useTimer();
const { checkCrashRecovery, handleCrashRecovery } = useCrashRecovery();
const { notify, showConfirm } = useNotification();
const timerStore = useTimerStore();

const { state, remaining, progress, isCompleted, start, pause, resume, cancel, restoreSession } = timer;

// 启动时检查崩溃恢复
onMounted(() => {
  const recovery = checkCrashRecovery();
  if (recovery) {
    handleCrashRecovery(
      recovery,
      (session) => {
        // 用户选择继续
        restoreSession(session);
      },
      () => {
        // 用户选择放弃或自动标记为中断
        // TODO: 保存中断记录到历史
      },
    );
  }
});

// 监听计时器完成
watch(isCompleted, (completed) => {
  if (completed) {
    notify('计时完成', {
      content: '恭喜你完成了一个番茄钟！',
      soundEnabled: true,
      soundType: 'bell-1',
      vibrationEnabled: true,
    });
  }
});

// 同步到 Store
watch(
  () => timer.session.value,
  (session) => {
    timerStore.setSession(session);
  },
  { deep: true },
);

// 事件处理
const handleStart = (): void => {
  start();
};

const handlePause = (): void => {
  pause();
};

const handleResume = (): void => {
  resume();
};

const handleCancel = async (): Promise<void> => {
  const confirmed = await showConfirm('取消计时', '确定要取消当前计时吗?');
  if (confirmed) {
    cancel();
  }
};

const handleComplete = (): void => {
  // TODO: 保存完成记录到历史
  timer.reset();
};

const handleClick = (): void => {
  console.log('handleClick');
};
</script>

<style scoped>
.timer-page {
  background-color: var(--bg-page);
}
</style>
