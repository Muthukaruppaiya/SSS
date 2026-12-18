import { Router } from 'express'
import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { getPool } from '../db.js'
import { requireAdmin } from '../middleware/auth.js'
import { uploadDir } from '../paths.js'
import { IMAGE_SLOTS } from '../slots.js'
import { optimizeUploadedImage } from '../optimizeImage.js'

const router = Router()

function uploadErrorMessage(err) {
  if (err?.code === 'LIMIT_FILE_SIZE') {
    return 'Each image must be 15 MB or smaller'
  }
  if (err?.code === 'LIMIT_FILE_COUNT') {
    return 'Too many files in one upload. Please try again'
  }
  if (err?.code === 'LIMIT_UNEXPECTED_FILE') {
    return 'Unexpected file field. Please try again'
  }
  return err?.message || 'Upload failed'
}

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg'
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024, files: 20, fields: 20 },
  fileFilter: (_req, file, cb) => {
    if (!/^image\/(jpeg|png|gif|webp|svg\+xml)$/.test(file.mimetype)) {
      cb(new Error('Only JPG, PNG, GIF, WEBP or SVG images are allowed'))
      return
    }
    cb(null, true)
  },
})

function publicBase(req) {
  return (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '')
}

function storedUrl(req, storedName) {
  if (!storedName || !existsSync(path.join(uploadDir, storedName))) return null
  return `${publicBase(req)}/uploads/${storedName}`
}

function withUrl(req, row) {
  const url = storedUrl(req, row.stored_name)
  return {
    key: row.slot_key,
    label: row.label,
    section: row.section,
    defaultPath: `/${row.slot_key}`,
    originalName: row.original_name,
    updatedAt: row.updated_at,
    url,
    missing: Boolean(row.stored_name && !url),
  }
}

router.get('/', async (req, res) => {
  try {
    const [rows] = await getPool().query(
      'SELECT slot_key, label, section, stored_name, original_name, updated_at FROM site_images ORDER BY section, label',
    )
    const images = {}
    for (const row of rows) {
      const url = storedUrl(req, row.stored_name)
      if (url) images[row.slot_key] = url
    }

    const [galleryRows] = await getPool().query(
      'SELECT id, section, title, stored_name, original_name, created_at FROM service_gallery_images ORDER BY id DESC',
    ).catch(() => [[]])

    const galleries = {}
    for (const row of galleryRows) {
      const url = storedUrl(req, row.stored_name)
      if (!url) continue
      if (!galleries[row.section]) galleries[row.section] = []
      galleries[row.section].push({
        id: row.id,
        section: row.section,
        title: row.title || row.original_name,
        originalName: row.original_name,
        createdAt: row.created_at,
        url,
      })
    }

    res.json({
      images,
      slots: rows.map((row) => withUrl(req, row)),
      galleries,
    })
  } catch (err) {
    // Database offline or initializing fallback
    res.json({
      images: {},
      slots: IMAGE_SLOTS.map((slot) => ({
        key: slot.key,
        label: slot.label,
        section: slot.section,
        defaultPath: `/${slot.key}`,
        originalName: null,
        updatedAt: null,
        url: null,
      })),
      galleries: {},
    })
  }
})

router.post('/', requireAdmin, (req, res) => {
  upload.single('image')(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: uploadErrorMessage(err) })
      return
    }
    if (!req.file) {
      res.status(400).json({ error: 'Choose an image file' })
      return
    }

    const slotKey = String(req.body?.key || '').replace(/^\/+/, '')
    const pool = getPool()
    try {
      const [rows] = await pool.query('SELECT stored_name FROM site_images WHERE slot_key = ?', [slotKey])
      if (!rows[0]) {
        await fs.unlink(req.file.path).catch(() => {})
        res.status(404).json({ error: 'Unknown image slot' })
        return
      }

      await optimizeUploadedImage(req.file.path, req.file.mimetype)

      const previous = rows[0].stored_name
      await pool.query('UPDATE site_images SET stored_name = ?, original_name = ? WHERE slot_key = ?', [
        req.file.filename,
        req.file.originalname,
        slotKey,
      ])
      if (previous) {
        await fs.unlink(path.join(uploadDir, previous)).catch(() => {})
      }

      const [updated] = await pool.query(
        'SELECT slot_key, label, section, stored_name, original_name, updated_at FROM site_images WHERE slot_key = ?',
        [slotKey],
      )
      res.json(withUrl(req, updated[0]))
    } catch (dbErr) {
      await fs.unlink(req.file.path).catch(() => {})
      res.status(500).json({ error: dbErr.message || 'Upload failed' })
    }
  })
})

/** POST /api/images/gallery — Upload N dynamic gallery images for a section */
router.post('/gallery', requireAdmin, (req, res) => {
  upload.array('images', 20)(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: uploadErrorMessage(err) })
      return
    }
    const files = req.files || (req.file ? [req.file] : [])
    if (!files.length) {
      res.status(400).json({ error: 'Choose one or more image files' })
      return
    }

    const section = String(req.body?.section || 'General').trim()
    const pool = getPool()
    const inserted = []

    try {
      for (const file of files) {
        await optimizeUploadedImage(file.path, file.mimetype)
        const [result] = await pool.query(
          'INSERT INTO service_gallery_images (section, title, stored_name, original_name) VALUES (?, ?, ?, ?)',
          [section, req.body?.title || file.originalname, file.filename, file.originalname],
        )
        inserted.push({
          id: result.insertId,
          section,
          title: req.body?.title || file.originalname,
          originalName: file.originalname,
          url: `${publicBase(req)}/uploads/${file.filename}`,
        })
      }

      res.json({ ok: true, count: inserted.length, items: inserted })
    } catch (dbErr) {
      res.status(500).json({ error: dbErr.message || 'Gallery upload failed' })
    }
  })
})

/** DELETE /api/images/gallery/:id — Delete a dynamic gallery image */
router.delete('/gallery/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id)
  if (!id) {
    res.status(400).json({ error: 'Invalid gallery image ID' })
    return
  }
  const pool = getPool()
  const [rows] = await pool.query('SELECT stored_name FROM service_gallery_images WHERE id = ?', [id])
  if (!rows[0]) {
    res.status(404).json({ error: 'Gallery image not found' })
    return
  }

  if (rows[0].stored_name) {
    await fs.unlink(path.join(uploadDir, rows[0].stored_name)).catch(() => {})
  }

  await pool.query('DELETE FROM service_gallery_images WHERE id = ?', [id])
  res.json({ ok: true, id })
})

router.delete('/', requireAdmin, async (req, res) => {
  const slotKey = String(req.query.key || req.body?.key || '').replace(/^\/+/, '')
  const pool = getPool()
  const [rows] = await pool.query('SELECT stored_name FROM site_images WHERE slot_key = ?', [slotKey])
  if (!rows[0]) {
    res.status(404).json({ error: 'Unknown image slot' })
    return
  }
  if (rows[0].stored_name) {
    await fs.unlink(path.join(uploadDir, rows[0].stored_name)).catch(() => {})
  }
  await pool.query('UPDATE site_images SET stored_name = NULL, original_name = NULL WHERE slot_key = ?', [slotKey])
  res.json({ ok: true, key: slotKey })
})

export default router
