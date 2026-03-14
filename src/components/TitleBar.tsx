import { useState, useCallback } from 'react'
import { usePopupStore } from '@/store/popupStore'
import { useDrag } from '@/hooks/useDrag'
import { formatUrlForDisplay, getFaviconUrl, getDomainInitial } from '@/utils/url'

// SVG icons (inline, no external deps)
const IconExternalLink = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

const IconX = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

const IconResize = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
  </svg>
)

interface TitleBarProps {
  iframeRef: React.RefObject<HTMLIFrameElement>
}

export function TitleBar({ iframeRef }: TitleBarProps) {
  const { url, title, loading, width, height, saveAndClose, toggleSizeMode } = usePopupStore()
  const { onMouseDown } = useDrag({ disableIframePointer: true, iframeRef })

  const [faviconError, setFaviconError] = useState(false)
  const faviconUrl = getFaviconUrl(url)
  const initial = getDomainInitial(url)
  const displayUrl = formatUrlForDisplay(url)
  const isMobileSize = width < height // 竖屏判断

  const handleFaviconError = useCallback(() => {
    setFaviconError(true)
  }, [])

  const handleOpenExternal = useCallback(() => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer')
    saveAndClose()
  }, [url, saveAndClose])

  return (
    <div
      className="lpv-titlebar"
      onMouseDown={onMouseDown}
      role="toolbar"
      aria-label="Link preview toolbar"
    >
      {/* 左侧：favicon + 标题信息 */}
      <div className="lpv-site-info">
        {/* favicon 容器 */}
        <div className="lpv-favicon-wrap">
          {!faviconError && faviconUrl ? (
            <img
              src={faviconUrl}
              alt=""
              className="lpv-favicon"
              onError={handleFaviconError}
            />
          ) : (
            <span className="lpv-favicon-letter">{initial}</span>
          )}
        </div>

        {/* 标题 + URL */}
        <div className="lpv-text-stack">
          <div className={`lpv-page-title ${loading ? 'lpv-page-title--loading' : ''}`}>
            {title || displayUrl}
          </div>
          <div className="lpv-url-display" title={url}>
            {displayUrl}
          </div>
        </div>
      </div>

      {/* 右侧：控制按钮 */}
      <div className="lpv-controls" data-no-drag="true">
        <button
          className="lpv-ctrl-btn lpv-ctrl-btn--resize"
          onClick={toggleSizeMode}
          title={isMobileSize ? 'Switch to desktop (16:9)' : 'Switch to mobile (9:16)'}
          aria-label="Toggle size mode"
        >
          <IconResize />
        </button>
        <button
          className="lpv-ctrl-btn lpv-ctrl-btn--external"
          onClick={handleOpenExternal}
          title="Open in new tab (↗)"
          aria-label="Open in new tab"
        >
          <IconExternalLink />
        </button>
        <button
          className="lpv-ctrl-btn lpv-ctrl-btn--close"
          onClick={saveAndClose}
          title="Close (Esc)"
          aria-label="Close popup"
        >
          <IconX />
        </button>
      </div>
    </div>
  )
}
