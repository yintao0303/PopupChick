import { useEffect } from 'react'
import { usePopupStore } from '@/store/popupStore'

/**
 * 全局键盘快捷键 hook
 * - Esc：关闭弹窗
 */
export function useKeyboard() {
  const { visible, saveAndClose } = usePopupStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && visible) {
        saveAndClose()
      }
    }

    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [visible, saveAndClose])
}
