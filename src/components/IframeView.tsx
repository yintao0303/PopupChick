import { useCallback, forwardRef } from 'react'
import { usePopupStore } from '@/store/popupStore'
import { getDisplayDomain } from '@/utils/url'

export const IframeView = forwardRef<HTMLIFrameElement>((_, ref) => {
  const { url, setTitle, setLoading } = usePopupStore()

  const handleLoad = useCallback(() => {
    setLoading(false)

    // 尝试读取标题（同源页面可用）
    try {
      const iframeEl = (ref as React.RefObject<HTMLIFrameElement>)?.current
      const docTitle = iframeEl?.contentDocument?.title
      if (docTitle?.trim()) {
        setTitle(docTitle.trim())
        return
      }
    } catch {
      // 跨域时无法读取 contentDocument，属正常情况
    }

    // 跨域降级：用域名作为标题
    setTitle(getDisplayDomain(url))
  }, [ref, url, setTitle, setLoading])

  return (
    <iframe
      ref={ref}
      id="lpv-iframe"
      className="lpv-iframe"
      src={url}
      onLoad={handleLoad}
      sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
      allow="fullscreen"
      title="链接预览"
    />
  )
})

IframeView.displayName = 'IframeView'
