import { Router } from 'express'
import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { getPool } from '../db.js'
import { requireAdmin } from '../middleware/auth.js'
import { uploadDir } from '../paths.js'

const router = Router()

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.pdf'
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== 'application/pdf' && !file.originalname?.toLowerCase().endsWith('.pdf')) {
      cb(new Error('Only PDF files are allowed'))
      return
    }
    cb(null, true)
  },
})

function publicBase(req) {
  return (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '')
}

function withUrl(req, row) {
  return {
    key: row.slot_key,
    label: row.label,
    originalName: row.original_name,
    updatedAt: row.updated_at,
    defaultUrl: row.default_url,
    url: row.stored_name && existsSync(path.join(uploadDir, row.stored_name))
      ? `${publicBase(req)}/uploads/${row.stored_name}`
      : row.default_url,
    uploaded: Boolean(row.stored_name && existsSync(path.join(uploadDir, row.stored_name))),
  }
}

router.get('/', async (req, res) => {
  const [rows] = await getPool().query(
    'SELECT slot_key, label, default_url, stored_name, original_name, updated_at FROM site_documents ORDER BY label',
  )
  const documents = {}
  for (const row of rows) {
    documents[row.slot_key] = row.stored_name && existsSync(path.join(uploadDir, row.stored_name))
      ? `${publicBase(req)}/uploads/${row.stored_name}`
      : row.default_url
  }
  res.json({
    documents,
    slots: rows.map((row) => withUrl(req, row)),
  })
})

router.post('/', requireAdmin, (req, res) => {
  upload.single('document')(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: err.message || 'Upload failed' })
      return
    }
    if (!req.file) {
      res.status(400).json({ error: 'Choose a PDF file' })
      return
    }

    const slotKey = String(req.body?.key || '').trim()
    const pool = getPool()
    const [rows] = await pool.query('SELECT stored_name FROM site_documents WHERE slot_key = ?', [slotKey])
    if (!rows[0]) {
      await fs.unlink(req.file.path).catch(() => {})
      res.status(404).json({ error: 'Unknown document slot' })
      return
    }

    const previous = rows[0].stored_name
    await pool.query('UPDATE site_documents SET stored_name = ?, original_name = ? WHERE slot_key = ?', [
      req.file.filename,
      req.file.originalname,
      slotKey,
    ])
    if (previous) {
      await fs.unlink(path.join(uploadDir, previous)).catch(() => {})
    }

    const [updated] = await pool.query(
      'SELECT slot_key, label, default_url, stored_name, original_name, updated_at FROM site_documents WHERE slot_key = ?',
      [slotKey],
    )
    res.json(withUrl(req, updated[0]))
  })
})

router.delete('/', requireAdmin, async (req, res) => {
  const slotKey = String(req.query.key || req.body?.key || '').trim()
  const pool = getPool()
  const [rows] = await pool.query('SELECT stored_name FROM site_documents WHERE slot_key = ?', [slotKey])
  if (!rows[0]) {
    res.status(404).json({ error: 'Unknown document slot' })
    return
  }
  if (rows[0].stored_name) {
    await fs.unlink(path.join(uploadDir, rows[0].stored_name)).catch(() => {})
  }
  await pool.query('UPDATE site_documents SET stored_name = NULL, original_name = NULL WHERE slot_key = ?', [slotKey])
  res.json({ ok: true, key: slotKey })
})

export default router
