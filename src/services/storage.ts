/**
 * 本地存储封装服务
 * 基于 uni.storage API,提供类型安全和错误处理
 */

import { logger } from './logger';

/**
 * 从本地存储获取数据
 * @param key 存储键名
 * @returns 解析后的数据,失败返回 null
 */
export function get<T = unknown>(key: string): T | null {
  try {
    const value = uni.getStorageSync(key);
    if (!value) return null;

    return JSON.parse(value) as T;
  } catch (error) {
    logger.error('storage', `Failed to get storage key: ${key}`, error as Error, { key });
    return null;
  }
}

/**
 * 保存数据到本地存储
 * @param key 存储键名
 * @param value 待保存的数据
 * @returns 是否保存成功
 */
export function set(key: string, value: unknown): boolean {
  try {
    const jsonValue = JSON.stringify(value);
    uni.setStorageSync(key, jsonValue);
    return true;
  } catch (error) {
    logger.error('storage', `Failed to set storage key: ${key}`, error as Error, { key, value });
    return false;
  }
}

/**
 * 从本地存储移除数据
 * @param key 存储键名
 * @returns 是否移除成功
 */
export function remove(key: string): boolean {
  try {
    uni.removeStorageSync(key);
    return true;
  } catch (error) {
    logger.error('storage', `Failed to remove storage key: ${key}`, error as Error, { key });
    return false;
  }
}

/**
 * 清空所有本地存储数据
 * @returns 是否清空成功
 */
export function clear(): boolean {
  try {
    uni.clearStorageSync();
    return true;
  } catch (error) {
    logger.error('storage', 'Failed to clear storage', error as Error);
    return false;
  }
}

/**
 * 获取当前存储使用情况
 * @returns 存储信息 { currentSize, limitSize }
 */
export function getInfo(): { currentSize: number; limitSize: number } | null {
  try {
    const info = uni.getStorageInfoSync();
    return {
      currentSize: info.currentSize,
      limitSize: info.limitSize,
    };
  } catch (error) {
    logger.error('storage', 'Failed to get storage info', error as Error);
    return null;
  }
}

export default {
  get,
  set,
  remove,
  clear,
  getInfo,
};

