import { useState, useEffect, useCallback, useRef } from 'react'
import type { ExtensionConfig } from '@/types'
import { getStorageData, setStorageData } from '@/utils/storage'

export function PopupApp() {
  const [config, setConfig] = useState<ExtensionConfig>({
    enabled: true,
    mode: 'global',
    defaultWidth: 540,
    defaultHeight: 960,
    whitelist: [],
    language: 'en',
  })
  const [currentHost, setCurrentHost] = useState<string | null>(null)
  const [newDomain, setNewDomain] = useState('')
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingValue, setEditingValue] = useState('')
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const isFirstLoad = useRef(true)
  const saveTimer = useRef<number | null>(null)

  const isEnglish = config.language === 'en'
  const isGlobalMode = config.mode === 'global'

  useEffect(() => {
    getStorageData().then((data) => {
      setConfig({
        enabled: data.enabled,
        mode: data.mode ?? 'global',
        defaultWidth: data.defaultWidth,
        defaultHeight: data.defaultHeight,
        whitelist: data.whitelist ?? [],
        language: data.language ?? 'en',
      })
      setLoading(false)
    })
  }, [])

  // 读取当前激活标签页的域名
  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const url = tabs[0]?.url
      if (!url) return
      try {
        const u = new URL(url)
        setCurrentHost(u.hostname)
      } catch {
        setCurrentHost(null)
      }
    })
  }, [])

  // 配置自动保存（轻量防抖）
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }

    setSaving(true)

    if (saveTimer.current != null) {
      window.clearTimeout(saveTimer.current)
    }

    saveTimer.current = window.setTimeout(() => {
      void setStorageData(config).then(() => {
        setSaving(false)
      })
    }, 400)

    return () => {
      if (saveTimer.current != null) {
        window.clearTimeout(saveTimer.current)
      }
    }
  }, [config])

  const handleAddCurrentHost = useCallback(() => {
    if (!currentHost) return
    setConfig((prev) => {
      if (prev.whitelist.includes(currentHost)) return prev
      return {
        ...prev,
        whitelist: [...prev.whitelist, currentHost],
      }
    })
  }, [currentHost])

  const normalizeHost = (input: string): string | null => {
    const value = input.trim()
    if (!value) return null
    try {
      const url = value.includes('://') ? value : `https://${value}`
      return new URL(url).hostname
    } catch {
      return null
    }
  }

  const handleAddDomain = useCallback(() => {
    const host = normalizeHost(newDomain)
    if (!host) return
    setConfig((prev) => {
      if (prev.whitelist.includes(host)) return prev
      return {
        ...prev,
        whitelist: [...prev.whitelist, host],
      }
    })
    setNewDomain('')
  }, [newDomain])

  const handleStartEdit = useCallback((index: number) => {
    setEditingIndex(index)
    setEditingValue(config.whitelist[index] ?? '')
  }, [config.whitelist])

  const handleSaveEdit = useCallback(() => {
    if (editingIndex === null) return
    const host = normalizeHost(editingValue)
    if (!host) return
    setConfig((prev) => {
      const next = [...prev.whitelist]
      next[editingIndex] = host
      return { ...prev, whitelist: Array.from(new Set(next)) }
    })
    setEditingIndex(null)
    setEditingValue('')
  }, [editingIndex, editingValue])

  const handleDelete = useCallback((index: number) => {
    setConfig((prev) => ({
      ...prev,
      whitelist: prev.whitelist.filter((_, i) => i !== index),
    }))
    // 删除后重置编辑状态
    setEditingIndex(null)
    setEditingValue('')
  }, [])

  if (loading) {
    return (
      <div className="popup-loading">
        <div className="popup-spinner" />
      </div>
    )
  }

  return (
    <div className="popup-root">
      {/* Header */}
      <header className="popup-header">
        <div className="popup-logo">
          <img src="/icons/icon48.png" alt="Link Popup Viewer" style={{ width: '100%', height: '100%' }} />
        </div>
        <div className="popup-header-main">
          <div className="popup-title">Link Popup Viewer</div>
          <div className="popup-subtitle">
            {isEnglish ? 'Preview links in a floating window' : '在当前页以弹窗预览链接'}
          </div>
        </div>
        <div className="popup-lang-switch">
          <button
            type="button"
            className={`lang-chip ${isEnglish ? 'lang-chip--active' : ''}`}
            onClick={() => setConfig((prev) => ({ ...prev, language: 'en' }))}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-chip ${!isEnglish ? 'lang-chip--active' : ''}`}
            onClick={() => setConfig((prev) => ({ ...prev, language: 'zh-CN' }))}
          >
            中文
          </button>
        </div>
      </header>

      {/* 启用开关 */}
      <section className="popup-section">
        <div className="toggle-row toggle-row--stack">
          <div className="toggle-label">
            <span className="label-main">
              {isEnglish ? 'Enable extension' : '启用插件'}
            </span>
            <span className="label-sub">
              {isEnglish
                ? 'Intercept links and open in popup'
                : '拦截页面链接，以弹窗方式打开'}
            </span>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, enabled: e.target.checked }))
              }
            />
            <span className="toggle-slider" />
          </label>
        </div>

        <div className="mode-row">
          <button
            type="button"
            className={`mode-chip ${isGlobalMode ? 'mode-chip--active' : ''}`}
            onClick={() => setConfig((prev) => ({ ...prev, mode: 'global' }))}
          >
            {isEnglish ? 'Global' : '全局启用'}
          </button>
          <button
            type="button"
            className={`mode-chip ${!isGlobalMode ? 'mode-chip--active' : ''}`}
            onClick={() => setConfig((prev) => ({ ...prev, mode: 'whitelist' }))}
          >
            {isEnglish ? 'Whitelist only' : '仅白名单启用'}
          </button>
        </div>
      </section>

      {/* 尺寸设置 */}
      {/* 已移除 - 使用固定的 9:16 比例 (540x960) */}

      {/* 白名单设置 */}
      <section className="popup-section">
        <div className="section-label">
          {isEnglish ? 'Whitelist' : '白名单'}
        </div>

        {/* 顶部：当前域名 + 添加按钮 */}
        <div className="whitelist-header">
          <div className="whitelist-current">
            {currentHost ? (
              <>
                <span className="whitelist-current-label">
                  {isEnglish ? 'Current:' : '当前:'}
                </span>
                <span className="whitelist-current-host">{currentHost}</span>
              </>
            ) : (
              <span className="whitelist-current-label">
                {isEnglish ? 'No domain' : '无域名'}
              </span>
            )}
          </div>
          <button
            className="whitelist-btn whitelist-btn--primary"
            type="button"
            disabled={!currentHost || isGlobalMode}
            onClick={handleAddCurrentHost}
          >
            {isEnglish ? 'Add To Whitelist' : '添加到白名单'}
          </button>
        </div>

        {/* 统计信息 */}
        <div className="whitelist-stats">
          {config.whitelist.length === 0
            ? isEnglish
              ? 'All sites enabled'
              : '所有站点启用'
            : isEnglish
              ? `${config.whitelist.length} site${config.whitelist.length > 1 ? 's' : ''} enabled`
              : `${config.whitelist.length} 个站点启用`}
        </div>

        {/* 中间：手动输入添加 */}
        <div className="whitelist-input-row">
          <input
            className="whitelist-input"
            placeholder={isEnglish ? 'example.com' : '输入域名'}
            value={newDomain}
            disabled={isGlobalMode}
            onChange={(e) => setNewDomain(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleAddDomain()
              }
            }}
          />
          <button
            className="whitelist-btn"
            type="button"
            disabled={isGlobalMode}
            onClick={handleAddDomain}
          >
            {isEnglish ? 'Add To Whitelist' : '添加到白名单'}
          </button>
        </div>

        {/* 底部：列表管理（编辑 / 删除） */}
        {config.whitelist.length > 0 && (
          <div className="whitelist-list">
            {config.whitelist.map((host, index) => (
              <div key={host + index} className="whitelist-item">
                {editingIndex === index ? (
                  <>
                    <input
                      className="whitelist-input whitelist-input--inline"
                      value={editingValue}
                      onChange={(e) => setEditingValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleSaveEdit()
                        }
                      }}
                    />
                    <div className="whitelist-item-actions">
                      <button
                        type="button"
                        className="whitelist-link-btn"
                        onClick={handleSaveEdit}
                      >
                        ✓
                      </button>
                      <button
                        type="button"
                        className="whitelist-link-btn whitelist-link-btn--danger"
                        onClick={() => {
                          setEditingIndex(null)
                          setEditingValue('')
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="whitelist-host">{host}</span>
                    <div className="whitelist-item-actions">
                      <button
                        type="button"
                        className="whitelist-link-btn"
                        disabled={isGlobalMode}
                        onClick={() => handleStartEdit(index)}
                        title={isEnglish ? 'Edit' : '编辑'}
                      >
                        ✎
                      </button>
                      <button
                        type="button"
                        className="whitelist-link-btn whitelist-link-btn--danger"
                        disabled={isGlobalMode}
                        onClick={() => handleDelete(index)}
                        title={isEnglish ? 'Delete' : '删除'}
                      >
                        ✕
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 使用提示 */}
      <section className="popup-tips">
        {[
          {
            icon: '⎋',
            text: isEnglish ? 'Press Esc to close quickly' : '按 Esc 键快速关闭弹窗',
          },
          {
            icon: '↗',
            text: isEnglish
              ? 'Use top-right button to open in new tab'
              : '点击右上角按钮在新标签打开',
          },
          {
            icon: '⤡',
            text: isEnglish
              ? 'Drag bottom-right handle to resize'
              : '拖动右下角手柄调整窗口大小',
          },
          {
            icon: '📍',
            text: isEnglish
              ? 'Window position and size are remembered'
              : '自动记住上次窗口位置和大小',
          },
        ].map(({ icon, text }) => (
          <div key={text} className="tip-row">
            <span className="tip-icon">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </section>

      {/* 保存提示（自动保存） */}
      <footer className="popup-footer">
        <div className="save-hint">
          {saving
            ? isEnglish
              ? 'Saving changes…'
              : '正在保存更改…'
            : isEnglish
              ? 'All changes are saved automatically'
              : '所有更改会自动保存'}
        </div>
      </footer>
    </div>
  )
}
