// ─── 插件配置类型 ─────────────────────────────────────────────────

export interface ExtensionConfig {
  /** 是否启用插件 */
  enabled: boolean
  /** 启用模式：全局 / 仅白名单 */
  mode: 'global' | 'whitelist'
  /** 默认弹窗宽度 */
  defaultWidth: number
  /** 默认弹窗高度 */
  defaultHeight: number
  /** 仅在这些域名上启用（留空表示所有站点） */
  whitelist: string[]
  /** 界面语言（en / zh-CN）*/
  language: 'en' | 'zh-CN'
}

// ─── 弹窗状态类型 ─────────────────────────────────────────────────

export interface PopupWindowState {
  /** 当前是否可见 */
  visible: boolean
  /** 加载中 */
  loading: boolean
  /** 当前加载的 URL */
  url: string
  /** 网站标题（加载后更新） */
  title: string
  /** 窗口 left 位置 */
  x: number
  /** 窗口 top 位置 */
  y: number
  /** 窗口宽度 */
  width: number
  /** 窗口高度 */
  height: number
  /** 是否正在拖拽 */
  dragging: boolean
  /** 是否正在 resize */
  resizing: boolean
  /** 是否显示尺寸 tooltip */
  showSizeTooltip: boolean
}

// ─── Storage 持久化数据 ───────────────────────────────────────────

export interface StorageData extends ExtensionConfig {
  /** 上次窗口 X */
  lastX: number | null
  /** 上次窗口 Y */
  lastY: number | null
  /** 上次窗口宽度 */
  lastWidth: number | null
  /** 上次窗口高度 */
  lastHeight: number | null
  /** 弹窗尺寸模式：mobile (540x960) 或 desktop (1080x720) */
  sizeMode: 'mobile' | 'desktop'
}

export type StorageKey = keyof StorageData

// ─── 链接拦截相关 ─────────────────────────────────────────────────

export interface LinkInterceptEvent {
  url: string
  anchorText: string
}

// ─── Popup 设置页面 props ─────────────────────────────────────────

export interface SettingsPanelProps {
  config: ExtensionConfig
  onSave: (config: ExtensionConfig) => void
}

export interface PresetSize {
  label: string
  width: number
  height: number
}
