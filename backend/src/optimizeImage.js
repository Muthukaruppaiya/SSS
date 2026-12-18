import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const MAX_DIMENSION = 1920

/**
 * Resize and compress uploaded raster images in-place so pages load quickly.
 * Keeps SVGs, animated GIFs, and tiny files untouched, and only overwrites if smaller.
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

  const tempPath = `${filePath}.opt`
  try {
    const base = sharp(filePath, { failOn: 'none' }).rotate().resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    })

    if (ext === '.png' || mimetype === 'image/png') {
      await base.png({ compressionLevel: 9, palette: true, quality: 85 }).toFile(tempPath)
    } else if (ext === '.webp' || mimetype === 'image/webp') {
      await base.webp({ quality: 82 }).toFile(tempPath)
    } else {
      await base.jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(tempPath)
    }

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
