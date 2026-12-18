import { Router } from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import multer from 'multer'
import { getPool } from '../db.js'
import { requireAdmin } from '../middleware/auth.js'
import { resumeDir } from '../paths.js'

const router = Router()

const ALLOWED_EXT = new Set(['.pdf', '.doc', '.docx'])

const storage = multer.diskStorage({
  destination: resumeDir,
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.pdf'
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase()
    if (!ALLOWED_EXT.has(ext)) {
      cb(new Error('Resume must be a PDF or Word document'))
      return
    }
    cb(null, true)
  },
})

function publicBase(req) {
  return (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '')
}

function mapRow(req, row) {
  return {
    id: row.id,
    appliedFor: row.applied_for,
    firstName: row.first_name,
    lastName: row.last_name,
    dob: row.dob,
    gender: row.gender,
    address: row.address,
    city: row.city,
    pincode: row.pincode,
    mobile: row.mobile,
    email: row.email,
    qualification: row.qualification,
    experience: row.experience,
    presentJob: row.present_job,
    currentCtc: row.current_ctc,
    noticePeriod: row.notice_period,
    expectedCtc: row.expected_ctc,
    resumeName: row.resume_original,
    resumeUrl: row.resume_stored ? `${publicBase(req)}/uploads/resumes/${row.resume_stored}` : null,
    status: row.status,
    createdAt: row.created_at,
  }
}

function trim(value, max = 255) {
  return String(value || '').trim().slice(0, max)
}

router.post('/', (req, res) => {
  upload.single('resume')(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: err.message || 'Resume upload failed' })
      return
    }

    const appliedFor = trim(req.body.appliedfor || req.body.appliedFor)
    const firstName = trim(req.body.fname || req.body.firstName, 80)
    const lastName = trim(req.body.lname || req.body.lastName, 80)
    const mobile = trim(req.body.mobile, 20)
    const email = trim(req.body.pid || req.body.email, 160)
    const qualification = trim(req.body.qualification)

    if (!appliedFor || !firstName || !lastName || !mobile || !email || !qualification) {
      if (req.file) await fs.unlink(req.file.path).catch(() => {})
      res.status(400).json({ error: 'Please complete all required fields' })
      return
    }
    if (!req.file) {
      res.status(400).json({ error: 'Please upload your resume (PDF or Word)' })
      return
    }

    try {
      const [result] = await getPool().query(
        `INSERT INTO job_applications
          (applied_for, first_name, last_name, dob, gender, address, city, pincode, mobile, email, qualification, experience, present_job, current_ctc, notice_period, expected_ctc, resume_stored, resume_original, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
        [
          appliedFor,
          firstName,
          lastName,
          trim(req.body.dob, 20) || null,
          trim(req.body.gender, 20) || null,
          trim(req.body.add1 || req.body.address) || null,
          trim(req.body.city, 80) || null,
          trim(req.body.Pincode || req.body.pincode, 20) || null,
          mobile,
          email,
          qualification,
          trim(req.body.sid || req.body.experience, 80) || null,
          trim(req.body.present || req.body.presentJob, 160) || null,
          trim(req.body.cctc || req.body.currentCtc, 80) || null,
          trim(req.body.notice || req.body.noticePeriod, 80) || null,
          trim(req.body.ectc || req.body.expectedCtc, 80) || null,
          req.file.filename,
          req.file.originalname,
        ],
      )
      res.status(201).json({ ok: true, id: result.insertId })
    } catch (error) {
      if (req.file) await fs.unlink(req.file.path).catch(() => {})
      res.status(500).json({ error: error.message || 'Failed to save application' })
    }
  })
})

router.get('/', requireAdmin, async (req, res) => {
  try {
    const [rows] = await getPool().query(
      'SELECT * FROM job_applications ORDER BY id DESC',
    )
    res.json(rows.map((row) => mapRow(req, row)))
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to load applications' })
  }
})

router.patch('/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id)
  const status = String(req.body?.status || '').trim().toLowerCase()
  const allowed = new Set(['new', 'reviewed', 'shortlisted', 'rejected'])
  if (!allowed.has(status)) {
    res.status(400).json({ error: 'Invalid status' })
    return
  }
  try {
    const [result] = await getPool().query('UPDATE job_applications SET status = ? WHERE id = ?', [status, id])
    if (!result.affectedRows) {
      res.status(404).json({ error: 'Application not found' })
      return
    }
    const [rows] = await getPool().query('SELECT * FROM job_applications WHERE id = ?', [id])
    res.json(mapRow(req, rows[0]))
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update application' })
  }
})

router.delete('/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id)
  try {
    const pool = getPool()
    const [rows] = await pool.query('SELECT resume_stored FROM job_applications WHERE id = ?', [id])
    if (!rows[0]) {
      res.status(404).json({ error: 'Application not found' })
      return
    }
    if (rows[0].resume_stored) {
      await fs.unlink(path.join(resumeDir, rows[0].resume_stored)).catch(() => {})
    }
    await pool.query('DELETE FROM job_applications WHERE id = ?', [id])
    res.json({ ok: true })
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete application' })
  }
})

export default router
