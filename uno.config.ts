import { defineConfig, presetIcons, transformerDirectives, transformerVariantGroup } from 'unocss';
import { presetUni } from '@uni-helper/unocss-preset-uni';

export default defineConfig({
  presets: [
    // presetUno(),
    // presetAttributify()
    presetUni(),
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
      // HBuilderX 必须针对要使用的 Collections 做异步导入
      // collections: {
      //   carbon: () => import('@iconify-json/carbon/icons.json').then(i => i.default),
      // },
    }),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
  
  // 自定义 rpx 单位规则(UniApp 响应式单位)
  rules: [
    // 宽度: w-100rpx → width: 100rpx
    [/^w-(\d+)rpx$/, ([, d]) => ({ width: `${d}rpx` })],
    // 高度: h-100rpx → height: 100rpx
    [/^h-(\d+)rpx$/, ([, d]) => ({ height: `${d}rpx` })],
    // 内边距: p-20rpx → padding: 20rpx
    [/^p-(\d+)rpx$/, ([, d]) => ({ padding: `${d}rpx` })],
    [/^pt-(\d+)rpx$/, ([, d]) => ({ 'padding-top': `${d}rpx` })],
    [/^pr-(\d+)rpx$/, ([, d]) => ({ 'padding-right': `${d}rpx` })],
    [/^pb-(\d+)rpx$/, ([, d]) => ({ 'padding-bottom': `${d}rpx` })],
    [/^pl-(\d+)rpx$/, ([, d]) => ({ 'padding-left': `${d}rpx` })],
    [/^px-(\d+)rpx$/, ([, d]) => ({ 'padding-left': `${d}rpx`, 'padding-right': `${d}rpx` })],
    [/^py-(\d+)rpx$/, ([, d]) => ({ 'padding-top': `${d}rpx`, 'padding-bottom': `${d}rpx` })],
    // 外边距: m-20rpx → margin: 20rpx
    [/^m-(\d+)rpx$/, ([, d]) => ({ margin: `${d}rpx` })],
    [/^mt-(\d+)rpx$/, ([, d]) => ({ 'margin-top': `${d}rpx` })],
    [/^mr-(\d+)rpx$/, ([, d]) => ({ 'margin-right': `${d}rpx` })],
    [/^mb-(\d+)rpx$/, ([, d]) => ({ 'margin-bottom': `${d}rpx` })],
    [/^ml-(\d+)rpx$/, ([, d]) => ({ 'margin-left': `${d}rpx` })],
    [/^mx-(\d+)rpx$/, ([, d]) => ({ 'margin-left': `${d}rpx`, 'margin-right': `${d}rpx` })],
    [/^my-(\d+)rpx$/, ([, d]) => ({ 'margin-top': `${d}rpx`, 'margin-bottom': `${d}rpx` })],
    // 字体大小: text-28rpx → font-size: 28rpx
    [/^text-(\d+)rpx$/, ([, d]) => ({ 'font-size': `${d}rpx` })],
    // 行高: leading-40rpx → line-height: 40rpx
    [/^leading-(\d+)rpx$/, ([, d]) => ({ 'line-height': `${d}rpx` })],
    // 圆角: rounded-16rpx → border-radius: 16rpx
    [/^rounded-(\d+)rpx$/, ([, d]) => ({ 'border-radius': `${d}rpx` })],
    // 间距: gap-20rpx → gap: 20rpx
    [/^gap-(\d+)rpx$/, ([, d]) => ({ gap: `${d}rpx` })],
    // 上下左右: top/right/bottom/left
    [/^top-(\d+)rpx$/, ([, d]) => ({ top: `${d}rpx` })],
    [/^right-(\d+)rpx$/, ([, d]) => ({ right: `${d}rpx` })],
    [/^bottom-(\d+)rpx$/, ([, d]) => ({ bottom: `${d}rpx` })],
    [/^left-(\d+)rpx$/, ([, d]) => ({ left: `${d}rpx` })],
  ],
  
  // 快捷方式(跨组件样式一致性)
  shortcuts: {
    'btn-primary': 'bg-blue-500 text-white p-24rpx rounded-16rpx active:opacity-80 transition-opacity duration-100',
    'btn-secondary': 'bg-gray-200 text-gray-800 p-24rpx rounded-16rpx active:bg-gray-300 transition-colors duration-100',
    'btn-danger': 'bg-red-500 text-white p-24rpx rounded-16rpx active:opacity-80 transition-opacity duration-100',
    'card': 'bg-white p-32rpx rounded-16rpx shadow-sm',
    'text-primary': 'text-gray-900 dark:text-gray-100',
    'text-secondary': 'text-gray-600 dark:text-gray-400',
    'bg-base': 'bg-white dark:bg-gray-900',
    'border-base': 'border-gray-200 dark:border-gray-700',
  }
});

