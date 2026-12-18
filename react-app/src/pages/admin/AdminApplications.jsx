import { useEffect, useMemo, useState } from 'react'
import { apiFetch } from '../../api'

const STATUS_OPTIONS = [
  { id: 'new', label: 'New' },
  { id: 'reviewed', label: 'Reviewed' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'rejected', label: 'Rejected' },
]

export default function AdminApplications() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState(null)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [busyId, setBusyId] = useState(null)

  const loadRows = async () => {
    setLoading(true)
    try {
      const data = await apiFetch('/api/applications')
      setRows(Array.isArray(data) ? data : [])
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to load applications' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRows()
  }, [])

  const filtered = useMemo(
    () => (filter === 'all' ? rows : rows.filter((row) => row.status === filter)),
    [rows, filter],
  )

  const updateStatus = async (id, status) => {
    setBusyId(id)
    setMessage(null)
    try {
      const updated = await apiFetch(`/api/applications/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      setRows((prev) => prev.map((row) => (row.id === id ? updated : row)))
      setSelected((prev) => (prev?.id === id ? updated : prev))
      setMessage({ type: 'success', text: 'Application status updated' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update status' })
    } finally {
      setBusyId(null)
    }
  }

  const removeRow = async (row) => {
    if (!window.confirm(`Delete application from ${row.firstName} ${row.lastName}?`)) return
    setBusyId(row.id)
    try {
      await apiFetch(`/api/applications/${row.id}`, { method: 'DELETE' })
      setRows((prev) => prev.filter((item) => item.id !== row.id))
      setSelected((prev) => (prev?.id === row.id ? null : prev))
      setMessage({ type: 'success', text: 'Application deleted' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to delete application' })
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <div className="admin-header-panel">
        <div className="admin-header-title">
          <h2>Job Applications</h2>
          <p>Applications submitted from the Career page, including uploaded resumes.</p>
        </div>
        <button type="button" className="admin-btn outline" onClick={loadRows}>
          Refresh
        </button>
      </div>

      {message ? (
        <div className={`admin-toast ${message.type === 'success' ? 'success' : 'error'}`}>
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      ) : null}

      <div className="admin-category-pills" style={{ marginBottom: '1.25rem' }}>
        <button type="button" className={`admin-pill ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          All
          <span className="admin-pill-count">{rows.length}</span>
        </button>
        {STATUS_OPTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`admin-pill ${filter === item.id ? 'active' : ''}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
            <span className="admin-pill-count">{rows.filter((row) => row.status === item.id).length}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="admin-empty">Loading applications…</div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty">No applications in this list yet.</div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Position</th>
                <th>Mobile</th>
                <th>Resume</th>
                <th>Status</th>
                <th>Received</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.firstName} {row.lastName}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)', marginTop: 4 }}>{row.email}</div>
                  </td>
                  <td>{row.appliedFor}</td>
                  <td>{row.mobile}</td>
                  <td>
                    {row.resumeUrl ? (
                      <a href={row.resumeUrl} target="_blank" rel="noreferrer" className="admin-btn outline sm">
                        {row.resumeName || 'Open resume'}
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td>
                    <select
                      value={row.status}
                      disabled={busyId === row.id}
                      onChange={(e) => updateStatus(row.id, e.target.value)}
                      className="admin-status-select"
                    >
                      {STATUS_OPTIONS.map((item) => (
                        <option key={item.id} value={item.id}>{item.label}</option>
                      ))}
                    </select>
                  </td>
                  <td>{row.createdAt ? new Date(row.createdAt).toLocaleString() : '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                      <button type="button" className="admin-btn outline sm" onClick={() => setSelected(row)}>
                        View
                      </button>
                      <button
                        type="button"
                        className="admin-btn danger sm"
                        disabled={busyId === row.id}
                        onClick={() => removeRow(row)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected ? (
        <div className="admin-modal-backdrop" onClick={() => setSelected(null)}>
          <div className="admin-modal" style={{ maxWidth: 640, padding: '1.5rem' }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header" style={{ padding: '0 0 1rem' }}>
              <h3>{selected.firstName} {selected.lastName}</h3>
              <button type="button" className="admin-modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="admin-app-details">
              <p><strong>Position:</strong> {selected.appliedFor}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Mobile:</strong> {selected.mobile}</p>
              <p><strong>Date of birth:</strong> {selected.dob || '—'}</p>
              <p><strong>Gender:</strong> {selected.gender || '—'}</p>
              <p><strong>Address:</strong> {[selected.address, selected.city, selected.pincode].filter(Boolean).join(', ') || '—'}</p>
              <p><strong>Qualification:</strong> {selected.qualification}</p>
              <p><strong>Experience:</strong> {selected.experience || '—'}</p>
              <p><strong>Present job:</strong> {selected.presentJob || '—'}</p>
              <p><strong>Notice period:</strong> {selected.noticePeriod || '—'}</p>
              <p><strong>Current CTC:</strong> {selected.currentCtc || '—'}</p>
              <p><strong>Expected CTC:</strong> {selected.expectedCtc || '—'}</p>
              <p><strong>Received:</strong> {selected.createdAt ? new Date(selected.createdAt).toLocaleString() : '—'}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
              {selected.resumeUrl ? (
                <a href={selected.resumeUrl} target="_blank" rel="noreferrer" className="admin-btn">
                  Open resume
                </a>
              ) : null}
              <button type="button" className="admin-btn outline" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
