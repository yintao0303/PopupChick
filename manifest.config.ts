import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: '弹窗小鸡:链接预览 PopupChick: Link Popup Viewer',
  version: '2.0.0',
  description: '在当前页以弹窗形式打开链接 Preview any link in a floating window without leaving the page.',

  permissions: [
    'activeTab',
    'storage',
  ],

  action: {
    default_popup: 'src/pages/popup/index.html',
    default_icon: {
      '16':  'public/icons/icon16.png',
      '48':  'public/icons/icon48.png',
      '128': 'public/icons/icon128.png',
    },
  },

  icons: {
    '16':  'public/icons/icon16.png',
    '48':  'public/icons/icon48.png',
    '128': 'public/icons/icon128.png',
  },

  content_scripts: [
    {
      matches: ['<all_urls>'],
      js: ['src/content/index.ts'],
      run_at: 'document_end',
    },
  ],
})
