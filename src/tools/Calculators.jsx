import { useState } from 'react'
import { money, emi } from '../lib/docs.js'
import { Field, Panel } from './fields.jsx'

const positive = (v) => Math.max(0, Number(v) || 0)

function Result({ rows }) {
  return (
    <div className="result-box" aria-live="polite">
      {rows.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <b>{value}</b>
        </div>
      ))}
    </div>
  )
}

export function GstCalculator() {
  const [amount, setAmount] = useState('10000')
  const [rate, setRate] = useState('18')
  const [mode, setMode] = useState('add')
  const value = positive(amount)
  const base = mode === 'add' ? value : (value * 100) / (100 + Number(rate))
  const tax = (base * Number(rate)) / 100

  return (
    <>
      <Panel title="GST calculator">
        <Field label="Amount (₹)" type="number" min="0" value={amount} onChange={setAmount} />
        <Field label="GST rate (%)" value={rate} onChange={setRate} options={['0.25', '3', '5', '18', '40']} />
        <Field full label="Amount is" value={mode} onChange={setMode} options={[['add', 'Before GST (add tax)'], ['remove', 'Including GST (take tax out)']]} />
      </Panel>
      <Result rows={[['Price before GST', money(base)], ['GST amount', money(tax)], ['CGST + SGST (each)', money(tax / 2)], ['Price with GST', money(base + tax)]]} />
    </>
  )
}

export function EmiCalculator() {
  const [amount, setAmount] = useState('1000000')
  const [rate, setRate] = useState('9')
  const [years, setYears] = useState('5')
  const principal = positive(amount)
  const months = Math.round(Math.min(40, positive(years)) * 12)
  const monthly = emi(principal, positive(rate), months)
  const paid = monthly * months

  return (
    <>
      <Panel title="Loan details">
        <Field label="Loan amount (₹)" type="number" min="0" value={amount} onChange={setAmount} />
        <Field label="Interest rate (% a year)" type="number" min="0" step="0.1" value={rate} onChange={setRate} />
        <Field full label="Tenure (years, up to 40)" type="number" min="1" max="40" value={years} onChange={setYears} />
      </Panel>
      <Result rows={[['Monthly EMI', money(monthly)], ['Total interest', money(Math.max(0, months ? paid - principal : 0))], ['Total payment', money(paid)]]} />
    </>
  )
}

export function GstInterest() {
  const [tax, setTax] = useState('50000')
  const [days, setDays] = useState('10')
  const interest = (positive(tax) * 0.18 * positive(days)) / 365

  return (
    <>
      <Panel title="Late payment">
        <Field label="Net tax paid late in cash (₹)" type="number" min="0" value={tax} onChange={setTax} />
        <Field label="Days after the due date" type="number" min="0" value={days} onChange={setDays} />
      </Panel>
      <Result rows={[['Interest at 18% a year', money(interest)], ['Tax plus interest', money(positive(tax) + interest)]]} />
      <p className="note">Estimate only. Late fee for filing a return late is separate, and special cases carry different rules.</p>
    </>
  )
}
