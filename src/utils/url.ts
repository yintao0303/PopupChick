/** 不拦截的文件扩展名 */
const SKIP_EXTENSIONS = new Set([
  'pdf', 'zip', 'rar', 'tar', 'gz', '7z',
  'exe', 'dmg', 'pkg', 'deb', 'rpm', 'msi',
  'mp4', 'mp3', 'avi', 'mov', 'webm', 'mkv',
  'jpg', 'jpeg', 'png', 'gif', 'svg', 'webp',
  'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx',
])

/**
 * 判断 URL 是否应该被弹窗拦截
 * （仅负责协议/扩展名等通用规则，不考虑站点白名单）
 */
export function shouldIntercept(url: string): boolean {
  try {
    const u = new URL(url, location.href)
    if (!['http:', 'https:'].includes(u.protocol)) return false

    const ext = u.pathname.split('.').pop()?.toLowerCase() ?? ''
    if (SKIP_EXTENSIONS.has(ext)) return false

    return true
  } catch {
    return false
  }
}

/**
 * 提取纯域名（不带协议和路径）
 */
export function getHostname(url: string): string | null {
  try {
    const u = new URL(url, location.href)
    return u.hostname
  } catch {
    return null
  }
}

/**
 * 提取域名（用于显示）
 */
export function getDisplayDomain(url: string): string {
  try {
    const u = new URL(url)
    return u.hostname
  } catch {
    return url.substring(0, 30)
  }
}

/**
 * 格式化 URL 用于 titlebar 显示
 */
export function formatUrlForDisplay(url: string, maxLength = 60): string {
  try {
    const u = new URL(url)
    const path = u.pathname.length > 1
      ? u.pathname.substring(0, 30) + (u.pathname.length > 30 ? '…' : '')
      : ''
    return `${u.hostname}${path}`
  } catch {
    return url.substring(0, maxLength)
  }
}

/**
 * 获取网站 favicon URL
 */
export function getFaviconUrl(url: string): string {
  try {
    const u = new URL(url)
    return `${u.protocol}//${u.hostname}/favicon.ico`
  } catch {
    return ''
  }
}

/**
 * 获取域名首字母（用于 favicon 备用显示）
 */
export function getDomainInitial(url: string): string {
  try {
    const u = new URL(url)
    return u.hostname.charAt(0).toUpperCase()
  } catch {
    return '?'
  }
}

/**
 * 确保窗口位置在视口内
 */
export function clampPosition(
  x: number,
  y: number,
  width: number,
  height: number
): { x: number; y: number } {
  return {
    x: Math.max(0, Math.min(window.innerWidth - width, x)),
    y: Math.max(0, Math.min(window.innerHeight - height, y)),
  }
}
