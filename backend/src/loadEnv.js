import dotenv from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

dotenv.config({ path: path.join(rootDir, '.env') })

if (process.env.NODE_ENV === 'production') {
  dotenv.config({
    path: path.join(rootDir, 'hostinger.env'),
    override: false,
  })
}
