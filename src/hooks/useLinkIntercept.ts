import { useEffect } from 'react'
import { usePopupStore } from '@/store/popupStore'
import { shouldIntercept, getHostname } from '@/utils/url'
import { getStorageData, onStorageChange } from '@/utils/storage'
import type { StorageData } from '@/types'

// 缓存配置，避免每次点击都异步读取
let cachedConfig: StorageData | null = null
let configReady = false

/**
 * 监听页面链接点击，满足条件时拦截并打开弹窗
 */
export function useLinkIntercept(enabled: boolean) {
  const { open } = usePopupStore()

  useEffect(() => {
    // 初始化缓存配置
    getStorageData().then((config) => {
      cachedConfig = config
      configReady = true
    })

    // 监听配置变化
    const unsubscribe = onStorageChange((changes) => {
      if (cachedConfig) {
        cachedConfig = { ...cachedConfig, ...changes }
      }
    })

    return unsubscribe
  }, [])

  useEffect(() => {
    if (!enabled) return

    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]')
      if (!anchor) return

      // 忽略弹窗内部的链接（避免递归拦截）
      if (anchor.closest('#lpv-root')) return

      const href = anchor.href
      if (!href || !shouldIntercept(href)) return

      // 使用缓存的配置，避免异步调用
      if (!configReady || !cachedConfig) return

      const host = getHostname(location.href)
      const inWhitelist = !!host && cachedConfig.whitelist.includes(host)

      // 判断是否需要拦截
      let shouldBlock = false

      if (cachedConfig.mode === 'whitelist') {
        // 仅白名单模式：只在白名单域名上拦截
        shouldBlock = inWhitelist
      } else {
        // 全局模式：尊重 target，只拦截 _blank 或无 target
        const target = anchor.getAttribute('target')
        shouldBlock = !target || target === '_blank'
      }

      // 如果不需要拦截，直接放行
      if (!shouldBlock) return

      // 需要拦截：阻止默认跳转并打开弹窗
      e.preventDefault()
      e.stopImmediatePropagation()

      // 根据 sizeMode 计算尺寸
      const isMobileMode = cachedConfig.sizeMode === 'mobile'
      const padding = 40 // 上下间距
      const maxHeight = window.innerHeight - padding
      
      let w: number
      let h: number
      
      if (isMobileMode) {
        // 手机模式：9:16 比例，高度为视口高度 - 间距
        h = maxHeight
        w = Math.round((h * 9) / 16)
      } else {
        // PC 模式：16:9 比例，高度为视口高度 - 间距
        h = maxHeight
        w = Math.round((h * 16) / 9)
      }

      // 居中显示
      const px = Math.round((window.innerWidth - w) / 2)
      const py = Math.round((window.innerHeight - h) / 2)

      open(href, { x: px, y: py, width: w, height: h })
    }

    // 使用捕获阶段，优先于页面自身的事件处理
    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [enabled, open])
}
