const API_BASE = String(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export function apiUrl(path) {
  return `${API_BASE}${path}`
}

export function getAdminToken() {
  return localStorage.getItem('sss_admin_token') || ''
}

export function setAdminToken(token) {
  if (token) localStorage.setItem('sss_admin_token', token)
  else localStorage.removeItem('sss_admin_token')
}

export async function apiFetch(path, options = {}) {
  const headers = { ...(options.headers || {}) }
  const token = getAdminToken()
  if (token) headers.Authorization = `Bearer ${token}`
  if (options.body && !(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }

  const res = await fetch(apiUrl(path), { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 413) {
      throw new Error('Upload is too large for one request. Images will be sent one at a time.')
    }
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}
