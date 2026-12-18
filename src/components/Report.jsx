import { useState } from 'react'
import { report } from '../data/site.js'
import { inr, SectionHead } from './ui.jsx'

const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0)
const margin = (row) => Math.round((row.contribution / row.sales) * 100)

export default function Report() {
  const [active, setActive] = useState('All channels')
  const rows = active === 'All channels' ? report : report.filter((r) => r.channel === active)
  const totals = { sales: sum(rows, 'sales'), fees: sum(rows, 'fees'), contribution: sum(rows, 'contribution') }

  return (
    <section className="dark">
      <div className="wrap">
        <SectionHead eyebrow="Sample monthly report" title="See which channel earns and which one only sells" text="Select a channel to view its numbers." />
        <div className="tabs" role="group" aria-label="Channel">
          {['All channels', ...report.map((r) => r.channel)].map((name) => (
            <button key={name} aria-pressed={active === name} onClick={() => setActive(name)}>{name}</button>
          ))}
        </div>
        <div className="stats">
          <div><span>Net sales</span><b>{inr(totals.sales)}</b></div>
          <div><span>Fees and shipping</span><b>{inr(totals.fees)}</b></div>
          <div><span>Contribution</span><b>{inr(totals.contribution)}</b></div>
          <div><span>Margin</span><b>{margin(totals)}%</b></div>
        </div>
        <div className="table-box">
          <table>
            <thead>
              <tr><th>Channel</th><th>Net sales</th><th>Fees and shipping</th><th>Contribution</th><th>Margin</th><th>Status</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.channel}>
                  <td>{r.channel}</td>
                  <td>{inr(r.sales)}</td>
                  <td>{inr(r.fees)}</td>
                  <td>{inr(r.contribution)}</td>
                  <td>
                    <span className="bar"><i style={{ width: `${margin(r) * 3}%` }} /></span>
                    {margin(r)}%
                  </td>
                  <td>
                    <span className={r.claims ? 'status warn' : 'status'}>{r.claims ? `${r.claims} claims open` : 'Matched'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">Sample figures for demonstration. Not client data.</p>
      </div>
    </section>
  )
}
