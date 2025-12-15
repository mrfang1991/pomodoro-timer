<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app';
import { useCrashRecovery } from '@/composables/useCrashRecovery';

const { checkCrashRecovery } = useCrashRecovery();

onLaunch(() => {
  console.log('App Launch');
  
  // 检查崩溃恢复(在主页面中处理)
  const recovery = checkCrashRecovery();
  if (recovery) {
    console.log('Crash recovery available', recovery);
  }
});

onShow(() => {
  console.log('App Show');
});

onHide(() => {
  console.log('App Hide');
});
</script>

<style>
/* 导入全局样式 */
/* @import './styles/variables.css'; */
/* @import './styles/dark-mode.css'; */
/* @import 'uno.css'; */
</style>
