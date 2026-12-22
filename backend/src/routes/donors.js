import { Router } from 'express'
import { getPool } from '../db.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

function trim(value, max = 255) {
  return String(value || '').trim().slice(0, max)
}

function mapRow(row) {
  return {
    id: row.id,
    name: row.name,
    gender: row.gender,
    dob: row.dob,
    weight: row.weight,
    phone: row.phone,
    email: row.email,
    bloodGroup: row.blood_group,
    lastDonation: row.last_donation,
    frequency: row.frequency,
    address: row.address,
    zipCode: row.zip_code,
    status: row.status,
    createdAt: row.created_at,
  }
}

router.post('/', async (req, res) => {
  const name = trim(req.body?.name, 120)
  const gender = trim(req.body?.gender, 20)
  const dob = trim(req.body?.dob, 20) || null
  const weight = trim(req.body?.weight, 20) || null
  const phone = trim(req.body?.phone, 20)
  const email = trim(req.body?.email, 160) || null
  const bloodGroup = trim(req.body?.bloodGroup || req.body?.blood_group, 20)
  const lastDonation = trim(req.body?.lastDonation || req.body?.last_donation, 40) || null
  const frequency = trim(req.body?.frequency, 60) || 'yet to donate'
  const address = trim(req.body?.address, 500) || null
  const zipCode = trim(req.body?.zipCode || req.body?.zip_code, 20) || null

  if (!name || !gender || !phone || !bloodGroup) {
    res.status(400).json({ error: 'Name, gender, phone, and blood group are required' })
    return
  }

  try {
    const [result] = await getPool().query(
      `INSERT INTO blood_donors
        (name, gender, dob, weight, phone, email, blood_group, last_donation, frequency, address, zip_code, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
      [name, gender, dob, weight, phone, email, bloodGroup, lastDonation, frequency, address, zipCode],
    )

    // TODO: Trigger email notification to bloodbank@shanthisocialservices.org once SMTP/mail transport is configured.

    res.status(201).json({ ok: true, id: result.insertId })
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to save blood donor registration' })
  }
})

router.get('/', requireAdmin, async (_req, res) => {
  try {
    const [rows] = await getPool().query('SELECT * FROM blood_donors ORDER BY id DESC')
    res.json(rows.map(mapRow))
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to load blood donors' })
  }
})

router.patch('/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id)
  const status = String(req.body?.status || '').trim().toLowerCase()
  const allowed = new Set(['new', 'contacted', 'verified', 'archived'])
  if (!id || !allowed.has(status)) {
    res.status(400).json({ error: 'Invalid status' })
    return
  }
  try {
    const [result] = await getPool().query('UPDATE blood_donors SET status = ? WHERE id = ?', [status, id])
    if (!result.affectedRows) {
      res.status(404).json({ error: 'Donor registration not found' })
      return
    }
    const [rows] = await getPool().query('SELECT * FROM blood_donors WHERE id = ?', [id])
    res.json(mapRow(rows[0]))
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update donor status' })
  }
})

router.delete('/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id)
  if (!id) {
    res.status(400).json({ error: 'Invalid donor ID' })
    return
  }
  try {
    const [result] = await getPool().query('DELETE FROM blood_donors WHERE id = ?', [id])
    if (!result.affectedRows) {
      res.status(404).json({ error: 'Donor registration not found' })
      return
    }
    res.json({ ok: true })
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to delete donor registration' })
  }
})

export default router
