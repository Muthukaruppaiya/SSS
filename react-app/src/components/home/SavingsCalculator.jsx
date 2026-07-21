import { useMemo, useState } from 'react'

const RATES = {
  mri: { sss: 3000, market: 6500 },
  dialysis: { sss: 300, market: 2500 },
  pharmacyDiscount: 0.2,
  meals: { sss: 23, market: 70 },
}

const fmt = (n) => `₹${n.toLocaleString('en-IN')}`

const SLIDERS = [
  {
    id: 'mriCount',
    label: 'MRI Scans / Year',
    min: 0,
    max: 12,
    step: 1,
    key: 'mri',
    format: (v) => (v === 1 ? '1 Scan' : `${v} Scans`),
    hint: `Market ₹${RATES.mri.market.toLocaleString('en-IN')} → SSS ₹${RATES.mri.sss.toLocaleString('en-IN')}`,
  },
  {
    id: 'dialysisCount',
    label: 'Dialysis Sessions / Year',
    min: 0,
    max: 156,
    step: 1,
    key: 'dialysis',
    format: (v) => (v === 1 ? '1 Session' : `${v} Sessions`),
    hint: `Market ₹${RATES.dialysis.market} → SSS ₹${RATES.dialysis.sss}`,
  },
  {
    id: 'pharmacyBill',
    label: 'Pharmacy Bill / Month (MRP)',
    min: 0,
    max: 20000,
    step: 500,
    key: 'pharma',
    format: (v) => `${fmt(v)}/mo`,
    hint: 'SSS: 20% flat discount on MRP',
  },
  {
    id: 'mealsCount',
    label: 'Canteen Meals / Month',
    min: 0,
    max: 90,
    step: 1,
    key: 'meals',
    format: (v) => (v === 1 ? '1 Meal' : `${v} Meals`),
    hint: `~₹${RATES.meals.sss} at SSS vs ~₹${RATES.meals.market} market`,
  },
]

export default function SavingsCalculator() {
  const [values, setValues] = useState({ mri: 0, dialysis: 0, pharma: 0, meals: 0 })

  const set = (key, val) => setValues((prev) => ({ ...prev, [key]: val }))

  const { marketTotal, sssTotal, saved, pct, sssBarPct, marketBarPct } = useMemo(() => {
    const { mri, dialysis, pharma, meals } = values
    const market =
      mri * RATES.mri.market +
      dialysis * RATES.dialysis.market +
      pharma * 12 +
      meals * RATES.meals.market * 12
    const sss =
      mri * RATES.mri.sss +
      dialysis * RATES.dialysis.sss +
      pharma * (1 - RATES.pharmacyDiscount) * 12 +
      meals * RATES.meals.sss * 12
    const save = market - sss
    return {
      marketTotal: market,
      sssTotal: sss,
      saved: save,
      pct: market > 0 ? Math.round((save / market) * 100) : 0,
      marketBarPct: market > 0 ? 100 : 0,
      sssBarPct: market > 0 ? Math.max(8, Math.min(100, Math.round((sss / market) * 100))) : 0,
    }
  }, [values])

  const pctFill = (key, min, max) => {
    const v = values[key]
    if (max === min) return 0
    return ((v - min) / (max - min)) * 100
  }

  return (
    <section id="calculator" className="calc-section section-pad">
      <div className="container">
        <div className="s-header text-center">
          <span className="s-label">Estimate Your Benefit</span>
          <h2 className="s-title">Subsidized Cost Savings Calculator</h2>
          <p className="s-desc">Compare market rates vs SSS subsidized pricing for common services.</p>
          <div className="s-divider" />
        </div>

        <div className="calc-shell">
          <div className="calc-inputs">
            <div className="calc-inputs-head">
              <h3>Your Annual Usage</h3>
              <p>Drag the sliders to estimate how much you can save with SSS.</p>
            </div>

            {SLIDERS.map((s) => (
              <div className="calc-field" key={s.id}>
                <div className="calc-field-head">
                  <label htmlFor={s.id}>{s.label}</label>
                  <span className="calc-field-value">{s.format(values[s.key])}</span>
                </div>
                <div className="calc-slider-wrap">
                  <input
                    id={s.id}
                    className="range-slider"
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={values[s.key]}
                    onChange={(e) => set(s.key, +e.target.value)}
                    style={{
                      background: `linear-gradient(to right, var(--primary) ${pctFill(s.key, s.min, s.max)}%, #e8ecee ${pctFill(s.key, s.min, s.max)}%)`,
                    }}
                  />
                </div>
                <span className="calc-field-hint">{s.hint}</span>
              </div>
            ))}
          </div>

          <div className="calc-results">
            <p className="results-eyebrow">Annual Comparison</p>

            <div className="cost-compare">
              <div className="cost-row">
                <div className="cost-row-top">
                  <span>Market Cost (Annual)</span>
                  <strong className="cost-val market">{fmt(marketTotal)}</strong>
                </div>
                <div className="cost-bar-track">
                  <div className="cost-bar market" style={{ width: `${marketBarPct}%` }} />
                </div>
              </div>

              <div className="cost-row">
                <div className="cost-row-top">
                  <span>SSS Cost (Annual)</span>
                  <strong className="cost-val sss">{fmt(sssTotal)}</strong>
                </div>
                <div className="cost-bar-track">
                  <div className="cost-bar sss" style={{ width: `${sssBarPct}%` }} />
                </div>
              </div>
            </div>

            <div className="sav-block">
              <div className="sav-label">You Save</div>
              <div className="sav-amount">{fmt(saved)}</div>
              <div className={`sav-pct${marketTotal > 0 ? ' active' : ''}`}>
                {marketTotal > 0 ? (
                  <>
                    You save <strong>{pct}%</strong> overall
                  </>
                ) : (
                  'Slide to calculate your savings'
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
