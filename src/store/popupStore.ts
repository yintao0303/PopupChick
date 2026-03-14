import { create } from 'zustand'
import type { PopupWindowState } from '@/types'
import { clampPosition } from '@/utils/url'
import { setStorageData } from '@/utils/storage'

interface PopupStore extends PopupWindowState {
  // ── Actions ──────────────────────────────────────────────────────
  open: (url: string, opts: { x: number; y: number; width: number; height: number }) => void
  close: () => void
  setTitle: (title: string) => void
  setLoading: (loading: boolean) => void
  setPosition: (x: number, y: number) => void
  setSize: (width: number, height: number) => void
  setDragging: (dragging: boolean) => void
  setResizing: (resizing: boolean) => void
  setShowSizeTooltip: (show: boolean) => void
  /** 切换尺寸模式（mobile / desktop） */
  toggleSizeMode: () => void
  /** 关闭时保存位置和尺寸到 storage */
  saveAndClose: () => void
}

export const usePopupStore = create<PopupStore>((set, get) => ({
  // ── Initial State ─────────────────────────────────────────────────
  visible: false,
  loading: false,
  url: '',
  title: '',
  x: 0,
  y: 0,
  width: 860,
  height: 580,
  dragging: false,
  resizing: false,
  showSizeTooltip: false,

  // ── Actions ───────────────────────────────────────────────────────
  open: (url, opts) => {
    set({
      visible: true,
      loading: true,
      url,
      title: '加载中…',
      ...opts,
    })
  },

  close: () => {
    set({ visible: false, loading: false })
  },

  saveAndClose: () => {
    const { x, y, width, height } = get()
    // 持久化到 storage
    void setStorageData({
      lastX: x,
      lastY: y,
      lastWidth: width,
      lastHeight: height,
    })
    set({ visible: false, loading: false })
  },

  setTitle: (title) => set({ title, loading: false }),

  setLoading: (loading) => set({ loading }),

  setPosition: (x, y) => {
    const { width, height } = get()
    const clamped = clampPosition(x, y, width, height)
    set(clamped)
  },

  setSize: (width, height) => {
    const { x, y } = get()
    const clampedX = Math.min(x, window.innerWidth - width - 10)
    const clampedY = Math.min(y, window.innerHeight - height - 10)
    set({ width, height, x: Math.max(0, clampedX), y: Math.max(0, clampedY) })
  },

  setDragging: (dragging) => set({ dragging }),

  setResizing: (resizing) => set({ resizing }),

  setShowSizeTooltip: (showSizeTooltip) => set({ showSizeTooltip }),

  toggleSizeMode: () => {
    const { width, height } = get()
    // mobile: 9:16, desktop: 16:9，高度都是视口高度 - 40
    const isMobile = width < height // 竖屏判断
    const padding = 40
    const maxHeight = window.innerHeight - padding
    
    let newWidth: number
    let newHeight: number
    
    if (isMobile) {
      // 从手机模式切换到 PC 模式：16:9
      newHeight = maxHeight
      newWidth = Math.round((newHeight * 16) / 9)
    } else {
      // 从 PC 模式切换到手机模式：9:16
      newHeight = maxHeight
      newWidth = Math.round((newHeight * 9) / 16)
    }

    // 居中显示
    const px = Math.round((window.innerWidth - newWidth) / 2)
    const py = Math.round((window.innerHeight - newHeight) / 2)

    set({
      width: newWidth,
      height: newHeight,
      x: px,
      y: py,
    })

    // 保存尺寸模式到 storage
    void setStorageData({
      sizeMode: isMobile ? 'desktop' : 'mobile',
    })
  },
}))
