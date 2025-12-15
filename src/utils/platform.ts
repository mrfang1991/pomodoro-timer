/**
 * 平台检测工具函数
 */

/**
 * 检测是否为 H5 平台
 * @returns 是否为 H5
 */
export function isH5(): boolean {
  // #ifdef H5
  return true;
  // #endif
  // #ifndef H5
  return false;
  // #endif
}

/**
 * 检测是否为微信小程序
 * @returns 是否为微信小程序
 */
export function isMpWeixin(): boolean {
  // #ifdef MP-WEIXIN
  return true;
  // #endif
  // #ifndef MP-WEIXIN
  return false;
  // #endif
}

/**
 * 检测是否为 App 平台
 * @returns 是否为 App
 */
export function isApp(): boolean {
  // #ifdef APP-PLUS
  return true;
  // #endif
  // #ifndef APP-PLUS
  return false;
  // #endif
}

/**
 * 获取当前平台名称
 * @returns 平台名称
 */
export function getPlatform(): string {
  if (isH5()) return 'h5';
  if (isMpWeixin()) return 'mp-weixin';
  if (isApp()) return 'app';
  return 'unknown';
}

/**
 * 检测平台是否支持振动
 * @returns 是否支持振动
 */
export function isSupportVibrate(): boolean {
  return !isH5(); // H5 平台不支持振动
}

/**
 * 检测平台是否支持后台运行
 * @returns 是否支持后台运行
 */
export function isSupportBackground(): boolean {
  return true; // 所有平台都支持(H5 标签页后台, 小程序限制 5 分钟, App 需申请权限)
}

