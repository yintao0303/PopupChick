import type { StorageData } from '@/types'

/** 默认配置 */
export const DEFAULT_CONFIG: StorageData = {
  enabled: true,
  mode: 'global',
  defaultWidth: 540,
  defaultHeight: 960,
  whitelist: [],
  language: 'en',
  sizeMode: 'mobile',
  lastX: null,
  lastY: null,
  lastWidth: null,
  lastHeight: null,
}

/**
 * 从 chrome.storage.sync 读取配置
 */
export async function getStorageData(): Promise<StorageData> {
  return new Promise((resolve) => {
    chrome.storage.sync.get(DEFAULT_CONFIG, (data) => {
      resolve(data as StorageData)
    })
  })
}

/**
 * 写入 chrome.storage.sync
 */
export async function setStorageData(data: Partial<StorageData>): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.sync.set(data, resolve)
  })
}

/**
 * 监听 storage 变化
 */
export function onStorageChange(
  callback: (changes: Partial<StorageData>) => void
): () => void {
  const listener = (
    changes: { [key: string]: chrome.storage.StorageChange }
  ) => {
    const updated: Partial<StorageData> = {}
    for (const key of Object.keys(changes)) {
      ;(updated as Record<string, unknown>)[key] = changes[key].newValue
    }
    callback(updated)
  }

  chrome.storage.onChanged.addListener(listener)
  return () => chrome.storage.onChanged.removeListener(listener)
}
