import { usePopupStore } from '@/store/popupStore'
import { useResize } from '@/hooks/useResize'

interface ResizeHandleProps {
  iframeRef: React.RefObject<HTMLIFrameElement>
}

export function ResizeHandle({ iframeRef }: ResizeHandleProps) {
  const { width, height, showSizeTooltip } = usePopupStore()
  const { onMouseDown } = useResize({ iframeRef })

  return (
    <>
      {/* 尺寸 tooltip */}
      <div
        className={`lpv-size-tooltip ${showSizeTooltip ? 'lpv-size-tooltip--visible' : ''}`}
        aria-hidden="true"
      >
        {Math.round(width)} × {Math.round(height)}
      </div>

      {/* 拖拽手柄 */}
      <div
        className="lpv-resize-handle"
        onMouseDown={onMouseDown}
        title="拖动以调整大小"
        aria-label="调整窗口大小"
        role="separator"
      />
    </>
  )
}
