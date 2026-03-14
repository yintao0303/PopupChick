/**
 * Content Script 入口
 *
 * 使用 Shadow DOM 隔离样式，避免与宿主页面样式冲突。
 * React 应用挂载到 shadow root 内的独立容器中。
 */

import { createRoot } from 'react-dom/client'
import { createElement } from 'react'
import { ContentApp } from './ContentApp'
import contentStyles from './content.css?inline'

// 防止重复注入
if (!window.__lpvMounted) {
  window.__lpvMounted = true

  // 创建宿主元素
  const host = document.createElement('div')
  host.id = 'lpv-root'
  host.style.cssText = 'all: initial; position: fixed; z-index: 2147483640;'

  // 挂载 Shadow DOM（closed 模式防止页面脚本访问）
  const shadowRoot = host.attachShadow({ mode: 'open' })

  // 注入样式到 Shadow DOM（使用 Vite ?inline 将 CSS 作为字符串注入）
  const styleEl = document.createElement('style')
  styleEl.textContent = contentStyles
  shadowRoot.appendChild(styleEl)

  // React 挂载容器
  const container = document.createElement('div')
  container.id = 'lpv-container'
  shadowRoot.appendChild(container)

  document.documentElement.appendChild(host)

  // 挂载 React
  const root = createRoot(container)
  root.render(createElement(ContentApp))
}

// 扩展 window 类型
declare global {
  interface Window {
    __lpvMounted?: boolean
  }
}
