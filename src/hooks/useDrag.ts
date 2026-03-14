import { useCallback, useEffect, useRef } from 'react'
import { usePopupStore } from '@/store/popupStore'

interface UseDragOptions {
  /** 拖拽时禁用 iframe 鼠标事件 */
  disableIframePointer?: boolean
  iframeRef?: React.RefObject<HTMLIFrameElement>
}

/**
 * 可拖拽 hook
 * 挂载到 titlebar 的 mousedown 事件上
 */
export function useDrag(options: UseDragOptions = {}) {
  const { disableIframePointer = true, iframeRef } = options
  const { x, y, setPosition, setDragging } = usePopupStore()

  const dragging = useRef(false)
  const startMouse = useRef({ x: 0, y: 0 })
  const startPos = useRef({ x: 0, y: 0 })

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      // 只响应左键，且不是按钮元素
      if (e.button !== 0) return
      if ((e.target as HTMLElement).closest('[data-no-drag]')) return

      dragging.current = true
      startMouse.current = { x: e.clientX, y: e.clientY }
      startPos.current = { x, y }
      setDragging(true)

      if (disableIframePointer && iframeRef?.current) {
        iframeRef.current.style.pointerEvents = 'none'
      }

      e.preventDefault()
    },
    [x, y, setDragging, disableIframePointer, iframeRef]
  )

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!dragging.current) return
      const dx = e.clientX - startMouse.current.x
      const dy = e.clientY - startMouse.current.y
      setPosition(startPos.current.x + dx, startPos.current.y + dy)
    }

    const onMouseUp = () => {
      if (!dragging.current) return
      dragging.current = false
      setDragging(false)
      if (disableIframePointer && iframeRef?.current) {
        iframeRef.current.style.pointerEvents = ''
      }
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
    }
  }, [setPosition, setDragging, disableIframePointer, iframeRef])

  return { onMouseDown }
}
