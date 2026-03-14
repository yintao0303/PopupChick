/**
 * scripts/package.js
 * 将 dist/ 目录打包为可上传 Chrome Web Store 的 zip 文件
 *
 * 用法：node scripts/package.js
 * 或通过 npm run package 调用（会先执行 build）
 */

import { createWriteStream, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import archiver from 'archiver'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST_DIR = join(ROOT, 'dist')
const OUT_DIR = join(ROOT, 'dist-zip')
const PACKAGE_JSON = JSON.parse(
  await import('fs').then(fs => fs.promises.readFile(join(ROOT, 'package.json'), 'utf-8'))
)

const zipName = `${PACKAGE_JSON.name}-v${PACKAGE_JSON.version}.zip`
const zipPath = join(OUT_DIR, zipName)

// 确保输出目录存在
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true })

console.log(`📦 Packaging extension → ${zipName}`)

const output = createWriteStream(zipPath)
const archive = archiver('zip', { zlib: { level: 9 } })

output.on('close', () => {
  const kb = (archive.pointer() / 1024).toFixed(1)
  console.log(`✅ Done! ${zipName} (${kb} KB)`)
  console.log(`   → ${zipPath}`)
})

archive.on('error', (err) => {
  throw err
})

archive.pipe(output)
archive.directory(DIST_DIR, false)
archive.finalize()
