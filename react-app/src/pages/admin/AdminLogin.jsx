import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch, setAdminToken } from '../../api'
import '../../styles/admin.css'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      })
      setAdminToken(data.token)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message || 'Invalid admin credentials')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={onSubmit}>
        <div className="admin-login-brand">
          <div className="admin-login-mark">SSS</div>
          <div>
            <div className="admin-kicker">Shanthi Social Services</div>
            <h1>Admin Portal</h1>
          </div>
        </div>
        <p className="admin-login-copy">
          Sign in to manage website content, banner sliders, and document downloads.
        </p>

        <label className="admin-field">
          <span>Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            placeholder="admin"
            required
          />
        </label>
        <label className="admin-field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="••••••••"
            required
          />
        </label>
        {error ? <div className="admin-login-error">{error}</div> : null}
        <button
          className="admin-btn full"
          type="submit"
          disabled={busy}
          style={{ marginTop: '1.5rem', height: 48, fontSize: '0.95rem' }}
        >
          {busy ? 'Signing in…' : 'Sign in to control panel'}
        </button>
      </form>
    </div>
  )
}
