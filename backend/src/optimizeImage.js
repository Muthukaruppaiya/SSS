import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const MAX_DIMENSION = 1920

const PY_OPTIMIZE = `
import sys
from PIL import Image, ImageOps

src, dst, ext, max_dim = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
with Image.open(src) as im:
    im = ImageOps.exif_transpose(im)
    if im.width > max_dim or im.height > max_dim:
        im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    if ext == '.png':
        im.save(dst, format='PNG', optimize=True)
    elif ext == '.webp':
        im.save(dst, format='WEBP', quality=82, method=4)
    else:
        if im.mode not in ('RGB', 'L'):
            im = im.convert('RGB')
        im.save(dst, format='JPEG', quality=82, optimize=True, progressive=True)
`

/**
 * Resize and compress uploaded raster images in-place via Python Pillow when available.
 * Keeps SVGs, GIFs, and tiny files untouched, and gracefully skips if Python/Pillow is unavailable.
 */
export async function optimizeUploadedImage(filePath, mimetype = '') {
  const ext = path.extname(filePath).toLowerCase()
  if (ext === '.svg' || ext === '.gif' || mimetype === 'image/svg+xml' || mimetype === 'image/gif') {
    return { skipped: true }
  }

  const stat = await fs.stat(filePath).catch(() => null)
  if (!stat || stat.size < 256) {
    return { skipped: true }
  }

  const targetExt = ext === '.png' || mimetype === 'image/png'
    ? '.png'
    : ext === '.webp' || mimetype === 'image/webp'
      ? '.webp'
      : '.jpg'
  const tempPath = `${filePath}.opt${targetExt}`

  const pyBin = process.platform === 'win32' ? 'python' : 'python3'
  try {
    await execFileAsync(pyBin, ['-c', PY_OPTIMIZE, filePath, tempPath, targetExt, String(MAX_DIMENSION)], { timeout: 30000 })
    const optStat = await fs.stat(tempPath)
    if (optStat.size > 0 && optStat.size < stat.size) {
      await fs.rename(tempPath, filePath)
      return { before: stat.size, after: optStat.size }
    }
    await fs.unlink(tempPath).catch(() => {})
    return { before: stat.size, after: stat.size }
  } catch (err) {
    await fs.unlink(tempPath).catch(() => {})
    return { error: err.message }
  }
}
