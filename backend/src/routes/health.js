import { Router } from 'express'
import { getDbStatus } from '../db.js'
import { uploadDir } from '../paths.js'

const router = Router()

router.get('/', (_req, res) => {
  const db = getDbStatus()
  res.json({
    ok: true,
    db: db.ready,
    uploads: uploadDir,
    ...(db.error ? { dbError: db.error } : {}),
  })
})

export default router
