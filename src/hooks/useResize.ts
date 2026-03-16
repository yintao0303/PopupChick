import { useCallback, useEffect, useRef } from 'react'
import { usePopupStore } from '@/store/popupStore'
import { setStorageData } from '@/utils/storage'

interface UseResizeOptions {
  minWidth?: number
  minHeight?: number
  iframeRef?: React.RefObject<HTMLIFrameElement>
}

/**
 * 窗口缩放 hook
 * 挂载到右下角 resize handle 的 mousedown 事件上
 */
export function useResize(options: UseResizeOptions = {}) {
  const { minWidth = 360, minHeight = 260, iframeRef } = options

  const {
    x, y, width, height,
    setSize,
    setResizing,
    setShowSizeTooltip,
  } = usePopupStore()

  const resizing = useRef(false)
  const startMouse = useRef({ x: 0, y: 0 })
  const startSize = useRef({ w: 0, h: 0 })

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return

      resizing.current = true
      startMouse.current = { x: e.clientX, y: e.clientY }
      startSize.current = { w: width, h: height }

      setResizing(true)
      setShowSizeTooltip(true)

      if (iframeRef?.current) {
        iframeRef.current.style.pointerEvents = 'none'
      }

      e.preventDefault()
      e.stopPropagation()
    },
    [width, height, setResizing, setShowSizeTooltip, iframeRef]
  )

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!resizing.current) return

      const maxW = window.innerWidth  - x - 10
      const maxH = window.innerHeight - y - 10

      const newW = Math.max(minWidth,  Math.min(maxW, startSize.current.w + (e.clientX - startMouse.current.x)))
      const newH = Math.max(minHeight, Math.min(maxH, startSize.current.h + (e.clientY - startMouse.current.y)))

      setSize(newW, newH)
    }

    const onMouseUp = () => {
      if (!resizing.current) return
      resizing.current = false
      setResizing(false)
      setShowSizeTooltip(false)

      if (iframeRef?.current) {
        iframeRef.current.style.pointerEvents = ''
      }

      // 持久化新尺寸和位置
      const { x: px, y: py, width: w, height: h } = usePopupStore.getState()
      void setStorageData({ lastX: px, lastY: py, lastWidth: w, lastHeight: h })
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
    }
  }, [x, y, minWidth, minHeight, setSize, setResizing, setShowSizeTooltip, iframeRef])

  return { onMouseDown }
}
