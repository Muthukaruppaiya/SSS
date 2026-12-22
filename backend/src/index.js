import './loadEnv.js'
import express from 'express'
import cors from 'cors'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { initDb } from './db.js'
import { uploadDir } from './paths.js'
import authRoutes from './routes/auth.js'
import documentRoutes from './routes/documents.js'
import healthRoutes from './routes/health.js'
import imageRoutes from './routes/images.js'
import jobRoutes from './routes/jobs.js'
import applicationRoutes from './routes/applications.js'
import donorRoutes from './routes/donors.js'

const app = express()
const port = process.env.PORT ?? 4000
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const localFrontendDist = path.join(rootDir, 'react-app', 'dist')
const siblingFrontendDist = path.resolve(rootDir, '..', 'react-app', 'dist')
const frontendDist = existsSync(localFrontendDist) ? localFrontendDist : siblingFrontendDist

const allowedOrigins = String(process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        callback(null, true)
        return
      }
      callback(null, true)
    },
  }),
)
app.use(express.json())
app.use('/uploads', express.static(uploadDir))
app.use('/api/auth', authRoutes)
app.use('/api/health', healthRoutes)
app.use('/api/images', imageRoutes)
app.use('/api/documents', documentRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/donors', donorRoutes)


app.use(express.static(frontendDist))
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next()
    return
  }
  if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
    next()
    return
  }
  if (/\.[a-z0-9]+$/i.test(req.path)) {
    res.status(404).end()
    return
  }
  res.sendFile(path.join(frontendDist, 'index.html'), (err) => {
    if (err) next()
  })
})

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: err.message || 'Server error' })
})

initDb().catch((err) => {
  console.error('Database init failed:', err.message)
})

app.listen(port, () => {
  console.log(`Shanthi app listening on port ${port}`)
  console.log(`Uploads directory: ${uploadDir}`)
})
