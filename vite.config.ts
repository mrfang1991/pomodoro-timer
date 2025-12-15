import { defineConfig } from 'vite';
import uni from '@dcloudio/vite-plugin-uni';
import UnoCSS from 'unocss/vite';
import AutoImport from 'unplugin-auto-import/vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    AutoImport({
      eslintrc: {
        enabled: true,
      },
      imports: ['vue'],
      dts: true,
    }),
    uni(),
    UnoCSS(),
  ],
  // Vitest 配置
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      include: ['src/**/*.{ts,vue}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/index.ts',
        'src/main.ts',
        'src/pages.json',
        'src/manifest.json',
      ],
      // 覆盖率目标(宪章原则 II)
      lines: 85,
      functions: 85,
      branches: 80,
      statements: 85,
      // 分类目标
      thresholds: {
        'src/composables/**/*.ts': {
          lines: 90,
          functions: 90,
          branches: 85,
        },
        'src/utils/**/*.ts': {
          lines: 100,
          functions: 100,
          branches: 100,
        },
        'src/services/**/*.ts': {
          lines: 85,
          functions: 85,
          branches: 80,
        },
      },
    },
  },
});
