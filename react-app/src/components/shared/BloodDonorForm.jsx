import { useState } from 'react'
import { apiFetch } from '../../api'
import { useToast } from './Toast'

const BLOOD_GROUPS = [
  'A1+',
  'A1-',
  'A2+',
  'A2-',
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'A1B+',
  'A1B-',
  'A2B+',
  'A2B-',
  'O+',
  'O-',
  'Bombay',
]

const FREQUENCIES = [
  'yet to donate',
  'Once in 3 months',
  'Once in 6 months',
  'Once in a year',
  'Emergency only',
]

const INITIAL_FORM = {
  name: '',
  gender: 'Male',
  dob: '',
  weight: '',
  phone: '',
  email: '',
  bloodGroup: 'A1+',
  lastDonation: '',
  frequency: 'yet to donate',
  address: '',
  zipCode: '',
}

export default function BloodDonorForm({ highlighted = false }) {
  const { showToast } = useToast()
  const [form, setForm] = useState(INITIAL_FORM)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.bloodGroup) {
      setError('Please enter your Name, Phone, and Blood Group.')
      return
    }

    setBusy(true)
    setError('')
    try {
      await apiFetch('/api/donors', {
        method: 'POST',
        body: JSON.stringify(form),
      })
      setSubmitted(true)
      setForm(INITIAL_FORM)
      showToast('Thank you! Your Blood Donor Registration has been submitted.', 'success')
    } catch (err) {
      setError(err.message || 'Could not submit registration. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="content-block donor-form-block"
      style={
        highlighted
          ? {
              borderColor: 'var(--primary)',
              boxShadow: '0 0 0 4px rgba(251, 110, 39, 0.22), var(--shadow-3d)',
              transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
            }
          : undefined
      }
    >
      <h2>Blood Donor Registration</h2>
      <p style={{ marginBottom: '1.25rem', color: 'var(--text-muted)' }}>
        Register as a voluntary blood donor with Shanthi Social Services Blood Bank. Our team will reach out when your blood group is needed.
      </p>

      {submitted ? (
        <div className="submission-success-card">
          <div className="success-icon">✓</div>
          <h3>Registration Submitted!</h3>
          <p>Thank you for registering as a blood donor with Shanthi Social Services.</p>
          <p className="success-sub">
            Your details have been recorded in our Blood Bank donor registry.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setSubmitted(false)}>
            Register Another Donor
          </button>
        </div>
      ) : (
        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="form-row-2">
            <div className="form-field">
              <label className="form-label" htmlFor="donor-name">Name *</label>
              <input
                type="text"
                id="donor-name"
                name="name"
                className="form-input"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="donor-gender">Gender *</label>
              <select
                id="donor-gender"
                name="gender"
                className="form-select"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label className="form-label" htmlFor="donor-dob">Date of Birth</label>
              <input
                type="date"
                id="donor-dob"
                name="dob"
                className="form-input"
                value={form.dob}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="donor-weight">Weight (kg)</label>
              <input
                type="text"
                id="donor-weight"
                name="weight"
                className="form-input"
                placeholder="e.g. 60 kg"
                value={form.weight}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label className="form-label" htmlFor="donor-phone">Phone *</label>
              <input
                type="tel"
                id="donor-phone"
                name="phone"
                className="form-input"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="donor-email">Email</label>
              <input
                type="email"
                id="donor-email"
                name="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label className="form-label" htmlFor="donor-blood-group">Blood Group *</label>
              <select
                id="donor-blood-group"
                name="bloodGroup"
                className="form-select"
                value={form.bloodGroup}
                onChange={handleChange}
                required
              >
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="donor-last-donation">Last Donation</label>
              <input
                type="date"
                id="donor-last-donation"
                name="lastDonation"
                className="form-input"
                value={form.lastDonation}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label className="form-label" htmlFor="donor-frequency">Frequency</label>
              <select
                id="donor-frequency"
                name="frequency"
                className="form-select"
                value={form.frequency}
                onChange={handleChange}
              >
                {FREQUENCIES.map((freq) => (
                  <option key={freq} value={freq}>{freq}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="donor-zip">Zip Code</label>
              <input
                type="text"
                id="donor-zip"
                name="zipCode"
                className="form-input"
                placeholder="e.g. 641005"
                value={form.zipCode}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="donor-address">Address</label>
            <textarea
              id="donor-address"
              name="address"
              className="form-textarea"
              rows={3}
              placeholder="Enter your residential address"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          {error ? <p className="form-error">{error}</p> : null}

          <button type="submit" className="btn btn-primary" disabled={busy} style={{ alignSelf: 'flex-start' }}>
            {busy ? 'Submitting…' : 'Submit'}
          </button>
        </form>
      )}
    </div>
  )
}
