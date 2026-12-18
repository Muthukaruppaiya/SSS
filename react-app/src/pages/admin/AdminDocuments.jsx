import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiFetch } from '../../api'
import { useSiteImage } from '../../context/SiteImages'

export default function AdminDocuments() {
  const { documentSlots, reload } = useSiteImage()
  const slots = documentSlots.filter((slot) => slot.key !== 'career.openings')
  const [busyKey, setBusyKey] = useState('')
  const [message, setMessage] = useState(null)
  const fileRef = useRef(null)
  const pendingKey = useRef('')

  const chooseFile = (key) => {
    pendingKey.current = key
    fileRef.current?.click()
  }

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    const key = pendingKey.current
    e.target.value = ''
    if (!file || !key) return
    setBusyKey(key)
    setMessage(null)
    try {
      const body = new FormData()
      body.append('key', key)
      body.append('document', file)
      await apiFetch('/api/documents', { method: 'POST', body })
      await reload()
      setMessage({ type: 'success', text: `Successfully updated ${file.name}` })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Upload failed' })
    } finally {
      setBusyKey('')
    }
  }

  const restore = async (key) => {
    setBusyKey(key)
    setMessage(null)
    try {
      await apiFetch(`/api/documents?key=${encodeURIComponent(key)}`, { method: 'DELETE' })
      await reload()
      setMessage({ type: 'success', text: 'Restored the default document' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to restore default' })
    } finally {
      setBusyKey('')
    }
  }

  return (
    <>
      <div className="admin-header-panel">
        <div className="admin-header-title">
          <h2>Website Document & PDF Manager</h2>
          <p>
            Job vacancies are managed in Job Openings, not as a PDF. Use this page only for other downloadable documents.
          </p>
        </div>
        <Link to="/admin/jobs" className="admin-btn">
          Open Job Openings
        </Link>
      </div>

      {message ? (
        <div className={`admin-toast ${message.type === 'success' ? 'success' : 'error'}`}>
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      ) : null}

      <input ref={fileRef} className="admin-file-input" type="file" accept="application/pdf,.pdf" onChange={onFile} />

      {slots.length === 0 ? (
        <div className="admin-empty">
          <p style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>No document slots to manage.</p>
          <p style={{ marginBottom: '1.25rem' }}>Publish and edit career vacancies in the Job Openings module.</p>
          <Link to="/admin/jobs" className="admin-btn">
            Go to Job Openings
          </Link>
        </div>
      ) : (
      <div className="admin-grid">
        {slots.map((slot) => {
          const isUploaded = Boolean(slot.uploaded || slot.url)
          return (
            <article className="admin-card" key={slot.key}>
              <div className="admin-card-preview-wrap doc">
                <div className="admin-doc-icon">PDF</div>
                <span className={`admin-card-status-badge ${isUploaded ? 'custom' : 'default'}`}>
                  {isUploaded ? 'Custom PDF' : 'Default PDF'}
                </span>
              </div>

              <div className="admin-card-body">
                <h3 className="admin-card-title">{slot.label}</h3>
                <div className="admin-card-meta">
                  {slot.originalName ? `File: ${slot.originalName}` : `Slot: ${slot.key}`}
                </div>

                <div className="admin-card-actions">
                  <button
                    type="button"
                    className="admin-btn sm"
                    disabled={busyKey === slot.key}
                    onClick={() => chooseFile(slot.key)}
                  >
                    {busyKey === slot.key ? 'Saving…' : 'Upload PDF'}
                  </button>
                  {slot.url ? (
                    <a
                      href={slot.url}
                      target="_blank"
                      rel="noreferrer"
                      className="admin-btn outline sm"
                      style={{ textDecoration: 'none' }}
                    >
                      Open PDF
                    </a>
                  ) : null}
                  <button
                    type="button"
                    className="admin-btn danger sm"
                    disabled={busyKey === slot.key || !isUploaded}
                    onClick={() => restore(slot.key)}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      )}
    </>
  )
}
