import { useEffect, useState } from 'react'
import { apiFetch } from '../../api'

export default function AdminJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [message, setMessage] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editingJob, setEditingJob] = useState(null)

  const [formData, setFormData] = useState({
    title: '',
    department: 'Medical & Healthcare',
    location: 'Singanallur, Coimbatore',
    type: 'Full Time',
    experience: '',
    qualification: '',
    description: '',
    is_active: 1
  })

  const loadJobs = async () => {
    setLoading(true)
    try {
      const data = await apiFetch('/api/jobs?admin=true')
      setJobs(Array.isArray(data) ? data : [])
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to load job openings' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadJobs()
  }, [])

  const openAddModal = () => {
    setEditingJob(null)
    setFormData({
      title: '',
      department: 'Medical & Healthcare',
      location: 'Singanallur, Coimbatore',
      type: 'Full Time',
      experience: '',
      qualification: '',
      description: '',
      is_active: 1
    })
    setShowModal(true)
  }

  const openEditModal = (job) => {
    setEditingJob(job)
    setFormData({
      title: job.title || '',
      department: job.department || 'Medical & Healthcare',
      location: job.location || 'Singanallur, Coimbatore',
      type: job.type || 'Full Time',
      experience: job.experience || '',
      qualification: job.qualification || '',
      description: job.description || '',
      is_active: job.is_active ? 1 : 0
    })
    setShowModal(true)
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title) {
      alert('Job Title is required')
      return
    }

    setBusyId('saving')
    setMessage(null)
    try {
      if (editingJob) {
        await apiFetch(`/api/jobs/${editingJob.id}`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        })
        setMessage({ type: 'success', text: `Updated position "${formData.title}"` })
      } else {
        await apiFetch('/api/jobs', {
          method: 'POST',
          body: JSON.stringify(formData)
        })
        setMessage({ type: 'success', text: `Added new position "${formData.title}"` })
      }
      setShowModal(false)
      await loadJobs()
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to save job opening' })
    } finally {
      setBusyId(null)
    }
  }

  const toggleStatus = async (job) => {
    setBusyId(job.id)
    try {
      const updatedStatus = job.is_active ? 0 : 1
      await apiFetch(`/api/jobs/${job.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: updatedStatus })
      })
      await loadJobs()
      setMessage({
        type: 'success',
        text: `Job "${job.title}" is now ${updatedStatus ? 'ACTIVE' : 'INACTIVE'}`
      })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update status' })
    } finally {
      setBusyId(null)
    }
  }

  const deleteJob = async (job) => {
    if (!window.confirm(`Are you sure you want to delete "${job.title}"?`)) return
    setBusyId(job.id)
    try {
      await apiFetch(`/api/jobs/${job.id}`, { method: 'DELETE' })
      await loadJobs()
      setMessage({ type: 'success', text: `Deleted position "${job.title}"` })
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to delete job' })
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <div className="admin-header-panel">
        <div className="admin-header-title">
          <h2>Job Openings Manager</h2>
          <p>Manage job vacancies displayed on the Shanthi Social Services Career page.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button type="button" className="admin-btn outline" onClick={loadJobs}>
            Refresh
          </button>
          <button type="button" className="admin-btn" onClick={openAddModal}>
            Add New Position
          </button>
        </div>
      </div>

      {message && (
        <div className={`admin-toast ${message.type === 'success' ? 'success' : 'error'}`}>
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      {loading ? (
        <div className="admin-empty">Loading job vacancies…</div>
      ) : jobs.length === 0 ? (
        <div className="admin-empty">
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>No job openings found.</p>
          <button type="button" className="admin-btn" onClick={openAddModal}>
            Create first job opening
          </button>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ padding: '1rem 1.25rem' }}>Position Title</th>
                  <th style={{ padding: '1rem 1.25rem' }}>Department</th>
                  <th style={{ padding: '1rem 1.25rem' }}>Experience</th>
                  <th style={{ padding: '1rem 1.25rem' }}>Qualification</th>
                  <th style={{ padding: '1rem 1.25rem' }}>Type</th>
                  <th style={{ padding: '1rem 1.25rem' }}>Status</th>
                  <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id} style={{ borderBottom: '1px solid #f1f5f9', opacity: job.is_active ? 1 : 0.65 }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 600, color: 'var(--admin-text-main)' }}>
                      <div>{job.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem', fontWeight: 400 }}>{job.location}</div>
                    </td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <span style={{ background: '#fff7f2', color: '#e85a12', border: '1px solid #ffe3d1', padding: '0.25rem 0.65rem', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600 }}>
                        {job.department}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.25rem', color: '#334155' }}>{job.experience || '—'}</td>
                    <td style={{ padding: '1rem 1.25rem', color: '#334155' }}>{job.qualification || '—'}</td>
                    <td style={{ padding: '1rem 1.25rem', color: '#475569' }}>{job.type}</td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <span style={{
                        background: job.is_active ? '#ecfdf5' : '#f1f5f9',
                        color: job.is_active ? '#059669' : '#64748b',
                        border: `1px solid ${job.is_active ? '#a7f3d0' : '#e2e8f0'}`,
                        padding: '0.25rem 0.65rem',
                        borderRadius: '20px',
                        fontSize: '0.78rem',
                        fontWeight: 700
                      }}>
                        {job.is_active ? '● Active' : '○ Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="admin-btn outline sm"
                          onClick={() => toggleStatus(job)}
                          disabled={busyId === job.id}
                        >
                          {job.is_active ? 'Hide' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          className="admin-btn sm"
                          onClick={() => openEditModal(job)}
                          disabled={busyId === job.id}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn danger sm"
                          onClick={() => deleteJob(job)}
                          disabled={busyId === job.id}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
      )}

      {/* Light Theme Add / Edit Modal */}
      {showModal && (
        <div className="admin-modal-backdrop">
          <div
            className="admin-modal"
            style={{ maxWidth: '620px', padding: '2rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: 'var(--admin-text-main)' }}>
                {editingJob ? 'Edit Job Opening' : 'Add New Job Opening'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                style={{ background: 'transparent', border: 0, color: '#64748b', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Position Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Resident Doctor, Staff Nurse"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    color: 'var(--admin-text-main)',
                    outline: 'none',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                    Department *
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      color: 'var(--admin-text-main)',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="Medical & Healthcare">Medical & Healthcare</option>
                    <option value="Nursing & Patient Care">Nursing & Patient Care</option>
                    <option value="Pharmacy & Diagnostic Lab">Pharmacy & Diagnostic Lab</option>
                    <option value="Administration & Support">Administration & Support</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                    Employment Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      color: 'var(--admin-text-main)',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="Full Time">Full Time</option>
                    <option value="Shift Based">Shift Based</option>
                    <option value="Part Time">Part Time</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                    Experience Required
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1 - 3 Years"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      color: 'var(--admin-text-main)',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                    Qualification
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. B.Sc Nursing / MD / B.Pharm"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      color: 'var(--admin-text-main)',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Location
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    color: 'var(--admin-text-main)',
                    outline: 'none',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Brief Job Description (Minimal)
                </label>
                <textarea
                  rows={3}
                  placeholder="Provide concise job description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    color: 'var(--admin-text-main)',
                    outline: 'none',
                    resize: 'vertical',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                <input
                  type="checkbox"
                  id="is_active"
                  checked={Boolean(formData.is_active)}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked ? 1 : 0 })}
                  style={{ width: 18, height: 18, accentColor: 'var(--admin-primary)', cursor: 'pointer' }}
                />
                <label htmlFor="is_active" style={{ fontSize: '0.9rem', color: '#334155', fontWeight: 600, cursor: 'pointer' }}>
                  Publish as Active Opening on Website
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.85rem', marginTop: '1rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                <button type="button" className="admin-btn outline" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn" disabled={busyId === 'saving'}>
                  {busyId === 'saving' ? 'Saving…' : editingJob ? 'Save Changes' : 'Create Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
