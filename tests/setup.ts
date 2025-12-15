import { vi } from 'vitest';

// Mock UniApp API
global.uni = {
  getStorageSync: vi.fn(),
  setStorageSync: vi.fn(),
  removeStorageSync: vi.fn(),
  clearStorageSync: vi.fn(),
  showToast: vi.fn(),
  showModal: vi.fn(),
  vibrateShort: vi.fn(),
  vibrateLong: vi.fn(),
  onAppShow: vi.fn(),
  onAppHide: vi.fn(),
  getSystemInfoSync: vi.fn(() => ({
    platform: 'devtools',
    system: 'iOS 14.0',
    screenWidth: 375,
    screenHeight: 812,
  })),
} as any;

// Mock performance.now()
if (!global.performance) {
  global.performance = {
    now: vi.fn(() => Date.now()),
  } as any;
}

