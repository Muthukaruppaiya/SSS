import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs'
import { IMAGE_SLOTS } from './slots.js'

let pool
let lastInitError = null

function dbConfig(includeDatabase = true) {
  const {
    DB_HOST = '127.0.0.1',
    DB_PORT = '3306',
    DB_USER,
    DB_PASSWORD = '',
    DB_NAME,
  } = process.env
  return {
    host: DB_HOST,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
    ...(includeDatabase ? { database: DB_NAME } : {}),
    waitForConnections: true,
    connectionLimit: 10,
  }
}

export function getDbStatus() {
  return {
    ready: Boolean(pool),
    error: lastInitError,
  }
}

export function getPool() {
  if (!pool) {
    throw new Error(lastInitError || 'Database is not initialized')
  }
  return pool
}

async function ensureDatabase() {
  const conn = await mysql.createConnection({
    ...dbConfig(false),
    connectTimeout: 4000,
  })
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``)
  await conn.end()
}

async function waitForMysql(attempts = 8) {
  let lastError
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const conn = await mysql.createConnection({
        ...dbConfig(true),
        connectTimeout: 4000,
      })
      await conn.end()
      return
    } catch (err) {
      lastError = err
      console.log(`Waiting for MySQL (${i}/${attempts}): ${err.message}`)
      await new Promise((resolve) => setTimeout(resolve, 1500))
    }
  }
  throw lastError
}

export async function initDb() {
  lastInitError = null
  try {
    await initDbInner()
  } catch (err) {
    lastInitError = err.message
    throw err
  }
}

async function initDbInner() {
  const ADMIN_USER = process.env.ADMIN_USER || 'admin'
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123'

  if (!process.env.DB_USER || !process.env.DB_NAME) {
    throw new Error('Missing DB_USER or DB_NAME')
  }

  await waitForMysql()
  await ensureDatabase()
  pool = mysql.createPool(dbConfig(true))

  await pool.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(64) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS site_images (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slot_key VARCHAR(160) NOT NULL UNIQUE,
      label VARCHAR(180) NOT NULL,
      section VARCHAR(80) NOT NULL,
      stored_name VARCHAR(255) NULL,
      original_name VARCHAR(255) NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `)

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10)
  await pool.query(
    `INSERT INTO admins (username, password_hash)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE username = username`,
    [ADMIN_USER, passwordHash],
  )

  for (const slot of IMAGE_SLOTS) {
    await pool.query(
      `INSERT INTO site_images (slot_key, label, section)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE label = VALUES(label), section = VALUES(section)`,
      [slot.key, slot.label, slot.section],
    )
  }

  const [[legacyLogo]] = await pool.query(
    'SELECT stored_name, original_name FROM site_images WHERE slot_key = ?',
    ['images/logo.jpg'],
  )
  if (legacyLogo?.stored_name) {
    await pool.query(
      `UPDATE site_images
       SET stored_name = COALESCE(stored_name, ?), original_name = COALESCE(original_name, ?)
       WHERE slot_key = ?`,
      [legacyLogo.stored_name, legacyLogo.original_name, 'images/logo.png'],
    )
    await pool.query('DELETE FROM site_images WHERE slot_key = ?', ['images/logo.jpg'])
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS service_gallery_images (
      id INT AUTO_INCREMENT PRIMARY KEY,
      section VARCHAR(80) NOT NULL,
      title VARCHAR(255) NULL,
      stored_name VARCHAR(255) NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS site_documents (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slot_key VARCHAR(160) NOT NULL UNIQUE,
      label VARCHAR(180) NOT NULL,
      default_url VARCHAR(500) NULL,
      stored_name VARCHAR(255) NULL,
      original_name VARCHAR(255) NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `)

  await pool.query(`DELETE FROM site_documents WHERE slot_key = 'career.openings'`)

  await pool.query(`
    CREATE TABLE IF NOT EXISTS job_openings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      department VARCHAR(100) NOT NULL DEFAULT 'Medical & Healthcare',
      location VARCHAR(100) NOT NULL DEFAULT 'Singanallur, Coimbatore',
      type VARCHAR(50) NOT NULL DEFAULT 'Full Time',
      experience VARCHAR(100) NULL,
      qualification VARCHAR(255) NULL,
      description TEXT NULL,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `)

  const [existingJobs] = await pool.query('SELECT COUNT(*) as count FROM job_openings')
  if (existingJobs[0].count === 0) {
    const seedJobs = [
      ['Senior Resident Doctor - General Medicine', 'Medical & Healthcare', 'Singanallur, Coimbatore', 'Full Time', '3 - 5 Years', 'MD / DNB in General Medicine', 'Provide compassionate outpatient and inpatient clinical care.'],
      ['Staff Nurse (ICU / Emergency)', 'Nursing & Patient Care', 'Singanallur, Coimbatore', 'Shift Based', '1 - 3 Years', 'B.Sc Nursing / GNM', 'Provide nursing care and monitor critical patient vitals in ICU.'],
      ['Clinical Pharmacist', 'Pharmacy & Diagnostic Lab', 'Singanallur, Coimbatore', 'Full Time', '1 - 4 Years', 'B.Pharm / Pharm.D', 'Manage dispensing of subsidized medicines and patient counseling.'],
      ['Senior Biochemist / Lab Technician', 'Pharmacy & Diagnostic Lab', 'Singanallur, Coimbatore', 'Full Time', '2 - 5 Years', 'B.Sc / M.Sc Biochemistry / DMLT', 'Conduct diagnostic blood tests and operate automated lab instruments.'],
      ['Accounts Officer / Cashier', 'Administration & Support', 'Singanallur, Coimbatore', 'Full Time', '2 - 4 Years', 'B.Com / M.Com with Tally', 'Manage daily patient billing and subsidized token transactions.'],
      ['Front Office & Patient Care Executive', 'Administration & Support', 'Singanallur, Coimbatore', 'Full Time', '0 - 2 Years', 'Any Graduate / Diploma', 'Guide visiting patients through registration and counter services.']
    ]
    for (const job of seedJobs) {
      await pool.query(
        `INSERT INTO job_openings (title, department, location, type, experience, qualification, description) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        job
      )
    }
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS job_applications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      applied_for VARCHAR(255) NOT NULL,
      first_name VARCHAR(80) NOT NULL,
      last_name VARCHAR(80) NOT NULL,
      dob VARCHAR(20) NULL,
      gender VARCHAR(20) NULL,
      address VARCHAR(255) NULL,
      city VARCHAR(80) NULL,
      pincode VARCHAR(20) NULL,
      mobile VARCHAR(20) NOT NULL,
      email VARCHAR(160) NOT NULL,
      qualification VARCHAR(255) NOT NULL,
      experience VARCHAR(80) NULL,
      present_job VARCHAR(160) NULL,
      current_ctc VARCHAR(80) NULL,
      notice_period VARCHAR(80) NULL,
      expected_ctc VARCHAR(80) NULL,
      resume_stored VARCHAR(255) NULL,
      resume_original VARCHAR(255) NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'new',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)

  await ensureColumns(pool, 'job_applications', [
    ['address', 'VARCHAR(255) NULL'],
    ['city', 'VARCHAR(80) NULL'],
    ['pincode', 'VARCHAR(20) NULL'],
    ['current_ctc', 'VARCHAR(80) NULL'],
    ['notice_period', 'VARCHAR(80) NULL'],
  ])

  await pool.query(`
    CREATE TABLE IF NOT EXISTS blood_donors (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      gender VARCHAR(20) NOT NULL,
      dob VARCHAR(20) NULL,
      weight VARCHAR(20) NULL,
      phone VARCHAR(20) NOT NULL,
      email VARCHAR(160) NULL,
      blood_group VARCHAR(20) NOT NULL,
      last_donation VARCHAR(40) NULL,
      frequency VARCHAR(60) NULL,
      address VARCHAR(500) NULL,
      zip_code VARCHAR(20) NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'new',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `)
}

async function ensureColumns(pool, table, columns) {
  for (const [name, definition] of columns) {
    const [rows] = await pool.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
      [table, name],
    )
    if (!rows.length) {
      await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${name}\` ${definition}`)
    }
  }
}

