import { useEffect, useState } from 'react'
import { Overlay } from '@/components/Overlay'
import { PopupModal } from '@/components/PopupModal'
import { useLinkIntercept } from '@/hooks/useLinkIntercept'
import { useKeyboard } from '@/hooks/useKeyboard'
import { getStorageData, onStorageChange } from '@/utils/storage'

/**
 * Content Script 根组件
 * 负责：
 * 1. 从 storage 读取启用状态
 * 2. 启用链接拦截
 * 3. 渲染 Overlay + PopupModal
 */
export function ContentApp() {
  const [enabled, setEnabled] = useState(true)

  // 初始化：读取 storage 配置
  useEffect(() => {
    getStorageData().then((config) => {
      setEnabled(config.enabled)
    })

    // 监听 popup 页面修改配置
    const unsubscribe = onStorageChange((changes) => {
      if (changes.enabled !== undefined) {
        setEnabled(changes.enabled)
      }
    })

    return unsubscribe
  }, [])

  // 链接点击拦截
  useLinkIntercept(enabled)

  // 键盘快捷键（Esc 关闭）
  useKeyboard()

  return (
    <>
      <Overlay />
      <PopupModal />
    </>
  )
}
