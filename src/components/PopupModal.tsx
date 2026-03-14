import { useRef } from 'react'
import { usePopupStore } from '@/store/popupStore'
import { TitleBar } from './TitleBar'
import { LoadingBar } from './LoadingBar'
import { IframeView } from './IframeView'
import { ResizeHandle } from './ResizeHandle'

export function PopupModal() {
  const { visible, x, y, width, height, dragging } = usePopupStore()
  const iframeRef = useRef<HTMLIFrameElement>(null)

  return (
    <div
      id="lpv-modal"
      className={[
        'lpv-modal',
        visible  ? 'lpv-modal--visible'  : '',
        dragging ? 'lpv-modal--dragging' : '',
      ].filter(Boolean).join(' ')}
      style={{
        left:   `${x}px`,
        top:    `${y}px`,
        width:  `${width}px`,
        height: `${height}px`,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="链接预览弹窗"
    >
      <TitleBar iframeRef={iframeRef} />
      <LoadingBar />
      <IframeView ref={iframeRef} />
      <ResizeHandle iframeRef={iframeRef} />
    </div>
  )
}
