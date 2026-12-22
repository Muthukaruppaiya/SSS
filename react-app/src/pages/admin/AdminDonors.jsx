import { useEffect, useMemo, useState } from 'react'
import { apiFetch } from '../../api'

const STATUS_OPTIONS = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'verified', label: 'Verified' },
  { id: 'archived', label: 'Archived' },
]

export default function AdminDonors() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState(null)
  const [filter, setFilter] = useState('all')
  const [bloodFilter, setBloodFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [busyId, setBusyId] = useState(null)

  const loadRows = async () => {
    setLoading(true)
    try {
      const data = await apiFetch('/api/donors')
      setRows(Array.isArray(data) ? data : [])
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to load blood donors' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRows()
  }, [])

  const bloodGroups = useMemo(
    () => Array.from(new Set(rows.map((r) => r.bloodGroup).filter(Boolean))).sort(),
    [rows],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter((row) => {
      if (filter !== 'all' && row.status !== filter) return false
      if (bloodFilter !== 'all' && row.bloodGroup !== bloodFilter) return false
      if (!q) return true
      return `${row.name} ${row.phone} ${row.email || ''} ${row.bloodGroup} ${row.address || ''}`
        .toLowerCase()
        .includes(q)
    })
  }, [rows, filter, bloodFilter, query])

  const updateStatus = async (id, status) => {
    setBusyId(id)
    setMessage(null)
    try {
      const updated = await apiFetch(`/api/donors/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      setRows((prev) => prev.map((row) => (row.id === id ? updated : row)))
      setSelected((prev) => (prev?.id === id ? updated : prev))
      setMessage({ type: 'success', text: 'Donor status updated' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update status' })
    } finally {
      setBusyId(null)
    }
  }

  const removeRow = async (row) => {
    if (!window.confirm(`Delete donor registration for ${row.name}?`)) return
    setBusyId(row.id)
    try {
      await apiFetch(`/api/donors/${row.id}`, { method: 'DELETE' })
      setRows((prev) => prev.filter((item) => item.id !== row.id))
      setSelected((prev) => (prev?.id === row.id ? null : prev))
      setMessage({ type: 'success', text: 'Donor registration deleted' })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to delete registration' })
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <div className="admin-header-panel">
        <div className="admin-header-title">
          <h2>Blood Donor Registrations</h2>
          <p>Voluntary blood donors registered through the Blood Bank page.</p>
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

      <div className="admin-toolbar-wrap" style={{ marginBottom: '1.25rem' }}>
        <div className="admin-search-bar" style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="admin-search-input-wrap" style={{ flex: 1, minWidth: 220 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="admin-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search donor name, phone, blood group, address…"
            />
          </div>
          <select
            value={bloodFilter}
            onChange={(e) => setBloodFilter(e.target.value)}
            className="admin-status-select"
            aria-label="Filter by blood group"
          >
            <option value="all">All Blood Groups</option>
            {bloodGroups.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="admin-category-pills">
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
      </div>

      {loading ? (
        <div className="admin-empty">Loading blood donors…</div>
      ) : filtered.length === 0 ? (
        <div className="admin-empty">No blood donor registrations found.</div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Donor</th>
                <th>Blood Group</th>
                <th>Phone</th>
                <th>Gender / Weight</th>
                <th>Frequency</th>
                <th>Status</th>
                <th>Registered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.name}</strong>
                    {row.email ? (
                      <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)', marginTop: 4 }}>{row.email}</div>
                    ) : null}
                  </td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.22rem 0.65rem',
                        borderRadius: '999px',
                        background: '#fef2f2',
                        color: '#b91c1c',
                        border: '1px solid #fecaca',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                      }}
                    >
                      {row.bloodGroup}
                    </span>
                  </td>
                  <td>{row.phone}</td>
                  <td>
                    {row.gender || '—'}
                    {row.weight ? ` · ${row.weight}` : ''}
                  </td>
                  <td>{row.frequency || '—'}</td>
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
          <div className="admin-modal" style={{ maxWidth: 620, padding: '1.5rem' }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header" style={{ padding: '0 0 1rem' }}>
              <h3>{selected.name} ({selected.bloodGroup})</h3>
              <button type="button" className="admin-modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="admin-app-details">
              <p><strong>Blood Group:</strong> {selected.bloodGroup}</p>
              <p><strong>Gender:</strong> {selected.gender || '—'}</p>
              <p><strong>Date of Birth:</strong> {selected.dob || '—'}</p>
              <p><strong>Weight:</strong> {selected.weight || '—'}</p>
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Email:</strong> {selected.email || '—'}</p>
              <p><strong>Last Donation:</strong> {selected.lastDonation || '—'}</p>
              <p><strong>Frequency:</strong> {selected.frequency || '—'}</p>
              <p><strong>Address:</strong> {selected.address || '—'}</p>
              <p><strong>Zip Code:</strong> {selected.zipCode || '—'}</p>
              <p><strong>Registered:</strong> {selected.createdAt ? new Date(selected.createdAt).toLocaleString() : '—'}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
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
