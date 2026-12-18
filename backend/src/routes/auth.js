import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { getPool } from '../db.js'

const router = Router()

router.post('/login', async (req, res) => {
  const username = String(req.body?.username || '').trim()
  const password = String(req.body?.password || '')
  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' })
    return
  }

  const [rows] = await getPool().query('SELECT id, username, password_hash FROM admins WHERE username = ?', [
    username,
  ])
  const admin = rows[0]
  if (!admin || !(await bcrypt.compare(password, admin.password_hash))) {
    res.status(401).json({ error: 'Invalid username or password' })
    return
  }

  const token = jwt.sign({ id: admin.id, username: admin.username }, process.env.JWT_SECRET, {
    expiresIn: '12h',
  })
  res.json({ token, username: admin.username })
})

router.get('/me', async (req, res) => {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) {
    res.status(401).json({ error: 'Sign in required' })
    return
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    res.json({ username: payload.username })
  } catch {
    res.status(401).json({ error: 'Session expired' })
  }
})

export default router
