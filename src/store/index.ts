/**
 * Pinia Store 入口
 */

import { createPinia } from 'pinia';
import type { PiniaPluginContext } from 'pinia';

/**
 * Pinia 持久化插件
 * 自动保存 Store 状态到本地存储
 */
function piniaPluginPersist({ store }: PiniaPluginContext): void {
  // 从持久化配置中检查是否需要持久化
  console.log('piniaPluginPersist', store);
  const persistConfig = (store.$options as { persist?: boolean })?.persist;

  // 如果没有配置 persist 或为 false,则跳过
  if (!persistConfig) {
    return;
  }

  const storageKey = `pinia-${store.$id}`;

  // 初始化时从 storage 恢复
  try {
    const saved = uni.getStorageSync(storageKey);
    if (saved) {
      const state = JSON.parse(saved);
      store.$patch(state);
    }
  } catch (error) {
    console.error(`Failed to restore state for store ${store.$id}:`, error);
  }

  // 监听状态变化自动保存
  store.$subscribe(() => {
    try {
      const state = JSON.stringify(store.$state);
      uni.setStorageSync(storageKey, state);
    } catch (error) {
      console.error(`Failed to persist state for store ${store.$id}:`, error);
    }
  });
}

// 创建 Pinia 实例
export const pinia = createPinia();
pinia.use(piniaPluginPersist);

export default pinia;

