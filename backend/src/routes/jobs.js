import { Router } from 'express'
import { getPool } from '../db.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

// GET /api/jobs (Public gets active jobs, Admin gets all)
router.get('/', async (req, res) => {
  try {
    const showAll = req.query.admin === 'true'
    const query = showAll
      ? 'SELECT * FROM job_openings ORDER BY id DESC'
      : 'SELECT * FROM job_openings WHERE is_active = 1 ORDER BY id DESC'
    
    const [rows] = await getPool().query(query)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch job openings' })
  }
})

// POST /api/jobs (Create Job - Admin)
router.post('/', requireAdmin, async (req, res) => {
  try {
    const { title, department, location, type, experience, qualification, description, is_active } = req.body
    if (!title) {
      res.status(400).json({ error: 'Job title is required' })
      return
    }

    const pool = getPool()
    const [result] = await pool.query(
      `INSERT INTO job_openings (title, department, location, type, experience, qualification, description, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title.trim(),
        (department || 'Medical & Healthcare').trim(),
        (location || 'Singanallur, Coimbatore').trim(),
        (type || 'Full Time').trim(),
        (experience || '').trim(),
        (qualification || '').trim(),
        (description || '').trim(),
        is_active !== undefined ? (is_active ? 1 : 0) : 1
      ]
    )

    const [newJob] = await pool.query('SELECT * FROM job_openings WHERE id = ?', [result.insertId])
    res.status(201).json(newJob[0])
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create job opening' })
  }
})

// PUT /api/jobs/:id (Update Job - Admin)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const jobId = req.params.id
    const { title, department, location, type, experience, qualification, description, is_active } = req.body

    const pool = getPool()
    const [existing] = await pool.query('SELECT * FROM job_openings WHERE id = ?', [jobId])
    if (!existing[0]) {
      res.status(404).json({ error: 'Job opening not found' })
      return
    }

    await pool.query(
      `UPDATE job_openings SET title = ?, department = ?, location = ?, type = ?, experience = ?, qualification = ?, description = ?, is_active = ? WHERE id = ?`,
      [
        title !== undefined ? title.trim() : existing[0].title,
        department !== undefined ? department.trim() : existing[0].department,
        location !== undefined ? location.trim() : existing[0].location,
        type !== undefined ? type.trim() : existing[0].type,
        experience !== undefined ? experience.trim() : existing[0].experience,
        qualification !== undefined ? qualification.trim() : existing[0].qualification,
        description !== undefined ? description.trim() : existing[0].description,
        is_active !== undefined ? (is_active ? 1 : 0) : existing[0].is_active,
        jobId
      ]
    )

    const [updated] = await pool.query('SELECT * FROM job_openings WHERE id = ?', [jobId])
    res.json(updated[0])
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update job opening' })
  }
})

// DELETE /api/jobs/:id (Delete Job - Admin)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const jobId = req.params.id
    const pool = getPool()
    const [result] = await pool.query('DELETE FROM job_openings WHERE id = ?', [jobId])
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Job opening not found' })
      return
    }
    res.json({ ok: true, id: Number(jobId) })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to delete job opening' })
  }
})

export default router
