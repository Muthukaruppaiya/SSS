import { useState } from 'react'
import { useToast } from '../shared/Toast'

const GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']

const MOCK = {
  'O+': { status: 'available', units: 42 },
  'O-': { status: 'low', units: 4 },
  'A+': { status: 'available', units: 28 },
  'A-': { status: 'available', units: 11 },
  'B+': { status: 'available', units: 19 },
  'B-': { status: 'low', units: 3 },
  'AB+': { status: 'available', units: 8 },
  'AB-': { status: 'critical', units: 1 },
}

export default function BloodChecker({ compact = false }) {
  const [group, setGroup] = useState('')
  const [result, setResult] = useState(null)
  const { showToast } = useToast()

  const check = () => {
    if (!group) {
      showToast('Please select a blood group', 'error')
      return
    }
    setResult(MOCK[group] || { status: 'unavailable', units: 0 })
  }

  return (
    <div className={compact ? '' : 'inquiry-card fade-in slide-up'}>
      {!compact && (
        <div className="inq-card-head blood">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pulse-icon">
            <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" />
          </svg>
          <h3>24/7 Blood Availability Check</h3>
        </div>
      )}
      <div className={compact ? '' : 'inq-card-body'}>
        {!compact && (
          <p className="blood-desc">
            Select a blood group to check real-time availability across our Singanallur Blood Bank repositories.
          </p>
        )}
        <div className="blood-input-row">
          <select className="form-select" value={group} onChange={(e) => setGroup(e.target.value)}>
            <option value="" disabled>
              Select Blood Group…
            </option>
            {GROUPS.map((g) => (
              <option key={g} value={g}>
                {g.includes('+') ? `${g.replace('+', '')} Positive (${g})` : `${g.replace('-', '')} Negative (${g})`}
              </option>
            ))}
          </select>
          <button type="button" className="btn btn-primary" onClick={check} style={{ flexShrink: 0 }}>
            Check Stock
          </button>
        </div>
        <div className="blood-result">
          {!result ? (
            <div className="blood-placeholder">Select a blood group and click &quot;Check Stock&quot; to view inventory status.</div>
          ) : (
            <div className={`blood-status ${result.status}`}>
              <strong>{group}</strong>: {result.units} unit(s) — {result.status.toUpperCase()}
            </div>
          )}
        </div>
        <span className="blood-disclaimer">
          For emergencies, call Blood Bank 24/7: <strong>+91 84899 33122</strong>
        </span>
      </div>
    </div>
  )
}
