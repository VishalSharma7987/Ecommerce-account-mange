import { useState } from 'react'
import { inr } from './ui.jsx'

function breakdown(sales) {
  const commission = sales * 0.14
  const shipping = sales * 0.08
  const returns = sales * 0.1
  const taxable = (sales - returns) / 1.18
  return [
    ['Marketplace commission', commission],
    ['Shipping and handling', shipping],
    ['Returns and refunds', returns],
    ['GST on fees', (commission + shipping) * 0.18],
    ['TCS (GST)', taxable * 0.005],
    ['TDS (income tax)', taxable * 0.001],
  ].map(([label, value]) => [label, Math.round(value)])
}

export default function Calculator() {
  const [sales, setSales] = useState(1000000)
  const lines = breakdown(sales)
  const bank = sales - lines.reduce((total, [, value]) => total + value, 0)

  return (
    <div className="calc">
      <div className="calc-head">
        <strong>Payout calculator</strong>
        <span className="badge">Illustration</span>
      </div>
      <label htmlFor="sales">
        Monthly sales (incl. GST)<b>{inr(sales)}</b>
      </label>
      <input id="sales" type="range" min="100000" max="5000000" step="50000" value={sales} onChange={(e) => setSales(Number(e.target.value))} />
      <dl>
        {lines.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>− {inr(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="calc-total">
        <span>Expected in bank<small>{Math.round((bank / sales) * 100)}% of sales</small></span>
        <b>{inr(bank)}</b>
      </div>
      <p className="note">Assumes 14% commission, 8% shipping, 10% returns, 18% GST on goods and fees, 0.5% TCS and 0.1% TDS. Actual rates vary by platform and category.</p>
    </div>
  )
}
