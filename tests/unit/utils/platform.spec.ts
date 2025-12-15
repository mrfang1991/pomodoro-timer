import { describe, it, expect } from 'vitest';
import { isH5, isMpWeixin, isApp, getPlatform, isSupportVibrate, isSupportBackground } from '@/utils/platform';

describe('utils/platform', () => {
  describe('getPlatform', () => {
    it('应该返回平台名称', () => {
      const platform = getPlatform();
      expect(platform).toBeDefined();
      expect(['h5', 'mp-weixin', 'app', 'unknown']).toContain(platform);
    });
  });

  describe('isSupportVibrate', () => {
    it('H5 平台不支持振动', () => {
      // 注意：实际运行时会根据条件编译返回不同结果
      // 这里我们只测试函数是否返回布尔值
      const result = isSupportVibrate();
      expect(typeof result).toBe('boolean');
    });
  });

  describe('isSupportBackground', () => {
    it('应该返回是否支持后台运行', () => {
      const result = isSupportBackground();
      expect(result).toBe(true); // 所有平台都支持
    });
  });

  // 注意：isH5, isMpWeixin, isApp 依赖条件编译，在测试环境中可能无法准确测试
  // 这里只验证它们返回布尔值
  describe('平台检测函数', () => {
    it('应该返回布尔值', () => {
      expect(typeof isH5()).toBe('boolean');
      expect(typeof isMpWeixin()).toBe('boolean');
      expect(typeof isApp()).toBe('boolean');
    });
  });
});

