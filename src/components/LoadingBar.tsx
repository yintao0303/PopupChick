import { usePopupStore } from '@/store/popupStore'

export function LoadingBar() {
  const { loading } = usePopupStore()

  return (
    <div
      className={`lpv-loading-bar ${loading ? 'lpv-loading-bar--active' : ''}`}
      role="progressbar"
      aria-busy={loading}
      aria-label="页面加载中"
    />
  )
}
