import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function findHostingerDomainRoot(start) {
  let dir = start
  for (let i = 0; i < 10; i += 1) {
    if (path.basename(dir) === 'hbuilds') {
      return path.dirname(dir)
    }
    const next = path.dirname(dir)
    if (next === dir) break
    dir = next
  }
  return null
}

function copyMissingFiles(src, dest) {
  if (!src || !existsSync(src) || src === dest) return 0
  let copied = 0
  let entries = []
  try {
    entries = readdirSync(src)
  } catch {
    return 0
  }
  mkdirSync(dest, { recursive: true })
  for (const name of entries) {
    const from = path.join(src, name)
    const to = path.join(dest, name)
    try {
      const st = statSync(from)
      if (st.isDirectory()) {
        copied += copyMissingFiles(from, to)
      } else if (!existsSync(to)) {
        copyFileSync(from, to)
        copied += 1
      }
    } catch {
      // skip unreadable files
    }
  }
  return copied
}

function collectLegacyUploadDirs(persistentDir) {
  const dirs = new Set()
  dirs.add(path.join(rootDir, 'uploads'))
  dirs.add(path.resolve(rootDir, '..', 'shanthi-uploads'))
  dirs.add(path.resolve(rootDir, '..', '..', 'shanthi-uploads'))

  const domainRoot = findHostingerDomainRoot(rootDir)
  if (domainRoot) {
    const hbuilds = path.join(domainRoot, 'hbuilds')
    if (existsSync(hbuilds)) {
      try {
        for (const name of readdirSync(hbuilds)) {
          const versionRoot = path.join(hbuilds, name)
          dirs.add(path.join(versionRoot, 'shanthi-uploads'))
          dirs.add(path.join(versionRoot, 'uploads'))
          dirs.add(path.join(versionRoot, 'nodejs', 'shanthi-uploads'))
          dirs.add(path.join(versionRoot, 'nodejs', 'uploads'))
        }
      } catch {
        // ignore
      }
      const versions = path.join(hbuilds, 'versions')
      if (existsSync(versions)) {
        try {
          for (const name of readdirSync(versions)) {
            const versionRoot = path.join(versions, name)
            dirs.add(path.join(versionRoot, 'shanthi-uploads'))
            dirs.add(path.join(versionRoot, 'uploads'))
            dirs.add(path.join(versionRoot, 'nodejs', 'shanthi-uploads'))
            dirs.add(path.join(versionRoot, 'nodejs', 'uploads'))
          }
        } catch {
          // ignore
        }
      }
    }
  }

  return [...dirs].filter((dir) => dir !== persistentDir && existsSync(dir))
}

function pickUploadDir() {
  const domainRoot = findHostingerDomainRoot(rootDir)
  const candidates = [
    process.env.UPLOAD_DIR,
    domainRoot ? path.join(domainRoot, 'shanthi-uploads') : null,
    process.env.NODE_ENV === 'production' ? path.resolve(rootDir, '..', 'shanthi-uploads') : null,
    path.join(rootDir, 'uploads'),
  ].filter(Boolean)

  let chosen = null
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true })
      mkdirSync(path.join(dir, 'resumes'), { recursive: true })
      chosen = dir
      break
    } catch {
      // try the next writable location
    }
  }

  if (!chosen) {
    chosen = path.join(rootDir, 'uploads')
    mkdirSync(chosen, { recursive: true })
    mkdirSync(path.join(chosen, 'resumes'), { recursive: true })
  }

  let recovered = 0
  for (const legacy of collectLegacyUploadDirs(chosen)) {
    recovered += copyMissingFiles(legacy, chosen)
  }
  if (recovered) {
    console.log(`Recovered ${recovered} uploaded file(s) into ${chosen}`)
  }

  return chosen
}

export const uploadDir = pickUploadDir()
export const resumeDir = path.join(uploadDir, 'resumes')
export { rootDir }
