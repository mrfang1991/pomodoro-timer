import { describe, it, expect, beforeEach, vi } from 'vitest';
import storage from '@/services/storage';

describe('services/storage', () => {
  beforeEach(() => {
    // 清空 mock 状态
    vi.clearAllMocks();
  });

  describe('get', () => {
    it('应该正确获取并解析数据', () => {
      const testData = { name: 'test', value: 123 };
      (uni.getStorageSync as any).mockReturnValue(JSON.stringify(testData));

      const result = storage.get('test-key');
      expect(result).toEqual(testData);
      expect(uni.getStorageSync).toHaveBeenCalledWith('test-key');
    });

    it('应该在数据不存在时返回 null', () => {
      (uni.getStorageSync as any).mockReturnValue('');

      const result = storage.get('non-existent');
      expect(result).toBeNull();
    });

    it('应该在 JSON 解析失败时返回 null 并记录错误', () => {
      (uni.getStorageSync as any).mockReturnValue('invalid-json');

      const result = storage.get('invalid-key');
      expect(result).toBeNull();
    });
  });

  describe('set', () => {
    it('应该正确保存数据', () => {
      const testData = { name: 'test', value: 123 };

      const result = storage.set('test-key', testData);
      expect(result).toBe(true);
      expect(uni.setStorageSync).toHaveBeenCalledWith('test-key', JSON.stringify(testData));
    });

    it('应该在保存失败时返回 false', () => {
      (uni.setStorageSync as any).mockImplementation(() => {
        throw new Error('Storage full');
      });

      const result = storage.set('test-key', { data: 'test' });
      expect(result).toBe(false);
    });
  });

  describe('remove', () => {
    it('应该正确移除数据', () => {
      const result = storage.remove('test-key');
      expect(result).toBe(true);
      expect(uni.removeStorageSync).toHaveBeenCalledWith('test-key');
    });

    it('应该在移除失败时返回 false', () => {
      (uni.removeStorageSync as any).mockImplementation(() => {
        throw new Error('Remove failed');
      });

      const result = storage.remove('test-key');
      expect(result).toBe(false);
    });
  });

  describe('clear', () => {
    it('应该清空所有数据', () => {
      const result = storage.clear();
      expect(result).toBe(true);
      expect(uni.clearStorageSync).toHaveBeenCalled();
    });

    it('应该在清空失败时返回 false', () => {
      (uni.clearStorageSync as any).mockImplementation(() => {
        throw new Error('Clear failed');
      });

      const result = storage.clear();
      expect(result).toBe(false);
    });
  });

  describe('getInfo', () => {
    it('应该正确获取存储信息', () => {
      const mockInfo = {
        currentSize: 100,
        limitSize: 10240,
        keys: ['key1', 'key2'],
      };
      (uni.getStorageInfoSync as any).mockReturnValue(mockInfo);

      const result = storage.getInfo();
      expect(result).toEqual({
        currentSize: 100,
        limitSize: 10240,
      });
    });

    it('应该在获取失败时返回 null', () => {
      (uni.getStorageInfoSync as any).mockImplementation(() => {
        throw new Error('Get info failed');
      });

      const result = storage.getInfo();
      expect(result).toBeNull();
    });
  });
});

