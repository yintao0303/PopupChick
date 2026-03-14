# 🔗 Link Popup Viewer

> Chrome 浏览器扩展 · 在当前页以弹窗形式预览链接，无需切换标签页

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Manifest](https://img.shields.io/badge/manifest-v3-green)
![React](https://img.shields.io/badge/React-18-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178c6)
![Vite](https://img.shields.io/badge/Vite-5-646cff)

---

## ✨ 功能特性

| 功能 | 说明 |
|------|------|
| 🪟 弹窗打开链接 | 拦截页面链接点击，在居中弹窗内加载目标页面 |
| 🌐 网站标题展示 | 标题栏显示 favicon、页面标题和 URL |
| ✋ 可拖拽 | 拖动标题栏自由移动弹窗位置 |
| ↔️ 可调整大小 | 拖动右下角手柄缩放弹窗，实时显示尺寸 |
| 📍 记忆位置/大小 | 关闭时自动保存，下次打开恢复上次状态 |
| ⌨️ Esc 关闭 | 键盘快捷键快速关闭弹窗 |
| ↗️ 新标签打开 | 右上角按钮在新标签中打开当前链接 |
| ⚙️ 设置面板 | 点击插件图标配置启用状态和默认尺寸 |
| 🔒 样式隔离 | 使用 Shadow DOM 避免与宿主页面样式冲突 |

---

## 🛠 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| [React](https://react.dev) | 18 | UI 框架 |
| [TypeScript](https://www.typescriptlang.org) | 5.3 | 类型安全 |
| [Vite](https://vitejs.dev) | 5 | 构建工具 |
| [@crxjs/vite-plugin](https://crxjs.dev/vite-plugin) | 2.x beta | Chrome 扩展专用 Vite 插件 |
| [Zustand](https://zustand-demo.pmnd.rs) | 4 | 轻量状态管理 |
| [Tailwind CSS](https://tailwindcss.com) | 3 | 原子化 CSS（Popup 页面） |

---

## 📁 目录结构

```
link-popup-viewer/
│
├── public/                        # 静态资源（不经 Vite 处理）
│   └── icons/                     # 插件图标
│       ├── icon16.png
│       ├── icon48.png
│       └── icon128.png
│
├── scripts/                       # 构建辅助脚本
│   └── package.js                 # 打包 dist/ 为 .zip
│
├── src/
│   ├── types/
│   │   └── index.ts               # 全局 TypeScript 类型定义
│   │
│   ├── utils/
│   │   ├── storage.ts             # chrome.storage.sync 封装（读/写/监听）
│   │   └── url.ts                 # URL 工具函数（拦截判断、格式化、favicon）
│   │
│   ├── store/
│   │   └── popupStore.ts          # Zustand store（弹窗状态：位置/尺寸/可见性）
│   │
│   ├── hooks/
│   │   ├── useDrag.ts             # 弹窗拖拽逻辑
│   │   ├── useResize.ts           # 弹窗缩放逻辑
│   │   ├── useKeyboard.ts         # 键盘快捷键（Esc 关闭）
│   │   └── useLinkIntercept.ts    # 页面链接点击拦截
│   │
│   ├── components/                # 弹窗 UI 组件（注入到宿主页面）
│   │   ├── Overlay.tsx            # 半透明遮罩（点击关闭）
│   │   ├── TitleBar.tsx           # 标题栏（favicon + 标题 + 控制按钮）
│   │   ├── LoadingBar.tsx         # 顶部进度条
│   │   ├── IframeView.tsx         # iframe 内容区
│   │   ├── ResizeHandle.tsx       # 右下角缩放手柄 + 尺寸提示
│   │   └── PopupModal.tsx         # 弹窗主体（组合以上组件）
│   │
│   ├── styles/
│   │   └── content.css            # Content Script 全部样式
│   │
│   ├── content/                   # Content Script（注入到每个页面）
│   │   ├── index.ts               # 入口：挂载 Shadow DOM + React
│   │   ├── ContentApp.tsx         # 根组件（读取配置、启用拦截）
│   │   └── content.css            # CSS 入口（引用 styles/content.css）
│   │
│   └── pages/
│       └── popup/                 # 插件弹出页（点击图标时显示）
│           ├── index.html         # HTML 入口
│           ├── main.tsx           # React 挂载入口
│           ├── PopupApp.tsx       # 设置页面 UI
│           └── popup.css          # 设置页面样式
│
├── dist/                          # 构建输出目录（不提交 Git）
├── dist-zip/                      # 打包 zip 输出目录（不提交 Git）
│
├── manifest.config.ts             # Chrome 扩展 Manifest V3 配置
├── vite.config.ts                 # Vite 构建配置
├── tailwind.config.js             # Tailwind CSS 配置
├── postcss.config.js              # PostCSS 配置
├── tsconfig.json                  # TypeScript 配置
├── tsconfig.node.json             # Node 环境 TypeScript 配置
├── .eslintrc.cjs                  # ESLint 配置
├── .gitignore
└── package.json
```

---

## 🚀 快速开始

### 环境要求

| 工具 | 最低版本 |
|------|----------|
| Node.js | **18.x** 或以上 |
| npm | 9.x 或以上（或使用 pnpm 8.x / yarn 1.x） |
| Chrome | 88+（支持 Manifest V3） |

验证环境：
```bash
node -v   # → v18.x.x 或更高
npm -v    # → 9.x.x 或更高
```

---

### 第一步：克隆项目

```bash
git clone https://github.com/your-username/link-popup-viewer.git
cd link-popup-viewer
```

或直接解压下载的项目包：
```bash
unzip link-popup-viewer.zip
cd link-popup-react
```

---

### 第二步：安装依赖

```bash
npm install
```

> 如果你使用 pnpm：`pnpm install`
> 如果你使用 yarn：`yarn install`

安装完成后会看到 `node_modules/` 目录生成。

---

### 第三步：准备图标

在 `public/icons/` 目录中放入三张插件图标：

```
public/icons/
├── icon16.png    # 16×16 px
├── icon48.png    # 48×48 px
└── icon128.png   # 128×128 px
```

> 图标可以用 Figma、AI 工具或在线图标网站生成，格式为 PNG。

---

## 💻 开发模式

### 启动开发服务器

```bash
npm run dev
```

@crxjs/vite-plugin 会在 `dist/` 目录生成带 HMR（热更新）支持的扩展文件。

### 在 Chrome 中加载开发版

1. 打开 Chrome，地址栏输入 `chrome://extensions/`
2. 右上角开启 **「开发者模式」**
3. 点击 **「加载已解压的扩展程序」**
4. 选择项目根目录下的 **`dist/`** 文件夹
5. 扩展加载成功 ✅

修改代码后，@crxjs 会自动热重载，**无需手动刷新扩展页面**（Content Script 修改需刷新目标网页）。

---

## 📦 生产构建

### 构建

```bash
npm run build
```

构建产物输出到 `dist/` 目录，包含：
- 压缩后的 JS/CSS
- 自动生成的 `manifest.json`
- 静态资源（图标等）

### 打包为 zip（用于上传 Chrome Web Store）

```bash
npm run package
```

等同于：`npm run clean && npm run build && node scripts/package.js`

产物位于：
```
dist-zip/
└── link-popup-viewer-v2.0.0.zip
```

### 手动加载生产版本

1. 执行 `npm run build`
2. 打开 `chrome://extensions/`，开启开发者模式
3. 加载 `dist/` 目录

---

## 🔧 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发模式（热更新） |
| `npm run build` | 生产环境构建 |
| `npm run build:watch` | 监听文件变化并持续构建 |
| `npm run preview` | 预览构建结果（仅 Popup 页面） |
| `npm run lint` | ESLint 检查 |
| `npm run lint:fix` | ESLint 自动修复 |
| `npm run type-check` | TypeScript 类型检查（不构建） |
| `npm run clean` | 清除 `dist/` 目录 |
| `npm run package` | 完整构建 + 打包为 zip |

---

## ⚙️ 配置说明

### 修改默认弹窗尺寸

编辑 `src/utils/storage.ts` 中的 `DEFAULT_CONFIG`：

```ts
export const DEFAULT_CONFIG: StorageData = {
  enabled: true,
  defaultWidth: 860,   // 修改默认宽度
  defaultHeight: 580,  // 修改默认高度
  // ...
}
```

### 修改链接拦截规则

编辑 `src/utils/url.ts` 中的 `SKIP_EXTENSIONS`，添加或移除不拦截的文件类型：

```ts
const SKIP_EXTENSIONS = new Set([
  'pdf', 'zip', 'exe', // ...
])
```

如需只拦截特定域名，在 `shouldIntercept()` 函数中添加域名白名单逻辑。

### 修改插件生效的页面范围

编辑 `manifest.config.ts` 中的 `content_scripts.matches`：

```ts
content_scripts: [
  {
    matches: ['*://*.github.com/*'],  // 只在 GitHub 上生效
    // 或 '<all_urls>' 表示所有页面
  },
],
```

### 调整 Vite 构建配置

`vite.config.ts` 支持标准的 Vite 配置选项，可按需调整：
- `build.minify`：压缩方式（`esbuild` / `terser` / `false`）
- `build.sourcemap`：是否生成 sourcemap（开发调试可开启）

---

## 🗂 数据流说明

```
用户点击链接
     │
     ▼
useLinkIntercept  ──── shouldIntercept() 判断是否拦截
     │                        │
     │                   不拦截 → 正常跳转
     │
     ▼
chrome.storage.sync.get()  ── 读取上次位置/尺寸
     │
     ▼
usePopupStore.open()  ── 设置 visible=true, url, x, y, w, h
     │
     ▼
PopupModal 渲染  ──── TitleBar + LoadingBar + IframeView + ResizeHandle
     │
     ▼
IframeView.onLoad  ── 同源：读取 title；跨域：降级显示域名
     │
     ▼
用户关闭（点遮罩 / 按Esc / 点关闭按钮）
     │
     ▼
usePopupStore.saveAndClose()  ── 保存 x, y, w, h 到 storage
```

---

## 🐛 常见问题

### Q: 安装后链接没有被拦截？

**A:** 确认以下几点：
1. 插件已启用（点击图标查看设置开关）
2. 安装后需刷新已打开的页面（Content Script 只在页面加载时注入）
3. 查看 `chrome://extensions/` 确认扩展无报错

### Q: 弹窗显示"该页面不允许嵌入"？

**A:** 目标网站设置了 `X-Frame-Options: DENY` 或 `Content-Security-Policy: frame-ancestors 'none'`，禁止被 iframe 嵌入（如银行、Google 等）。点击"在新标签中打开"按钮即可正常访问。

### Q: 开发模式下修改代码后没有更新？

**A:** 
- **Popup 页面**：@crxjs 支持 HMR，会自动更新
- **Content Script**：需要手动刷新目标网页
- **Manifest 变更**：需要在 `chrome://extensions/` 点击插件的刷新按钮

### Q: TypeScript 报 `Cannot find module '@/...'`？

**A:** 确认 `tsconfig.json` 中 `paths` 配置正确，且 `vite.config.ts` 中 `resolve.alias` 与之对应。

### Q: 构建报错 `@crxjs/vite-plugin` 相关？

**A:** 该插件目前处于 beta 阶段，确保使用 `^2.0.0-beta.23` 版本。如遇兼容问题，可查看 [crxjs 官方文档](https://crxjs.dev/vite-plugin)。

---

## 📝 开发规范

### 分支策略
```
main          ← 稳定版本
develop       ← 开发分支
feature/xxx   ← 功能分支
fix/xxx       ← 修复分支
```

### Commit 规范
```
feat: 添加新功能
fix:  修复问题
style: 样式调整
refactor: 重构
docs: 文档更新
chore: 构建/配置变更
```

### 代码风格
- 使用 TypeScript strict 模式
- 组件使用函数式组件 + Hooks
- 状态集中在 Zustand store，组件保持轻量
- 样式优先使用 CSS 变量，避免魔法数字

---

## 📄 License

MIT License © 2024

---

## 🙏 致谢

- [@crxjs/vite-plugin](https://github.com/crxjs/chrome-extension-tools) — Chrome 扩展 Vite 构建工具
- [Zustand](https://github.com/pmndrs/zustand) — 极简状态管理
- [Vite](https://github.com/vitejs/vite) — 下一代前端构建工具
