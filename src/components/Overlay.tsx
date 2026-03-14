import { usePopupStore } from '@/store/popupStore'

/**
 * 半透明遮罩层 —— 点击关闭弹窗
 */
export function Overlay() {
  const { visible, saveAndClose } = usePopupStore()

  return (
    <div
      id="lpv-overlay"
      className={[
        'lpv-overlay',
        visible ? 'lpv-overlay--active' : '',
      ].join(' ')}
      onClick={saveAndClose}
      aria-hidden="true"
    />
  )
}
