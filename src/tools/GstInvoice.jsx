import { useRef, useState } from 'react'
import { states } from '../data/tools.js'
import { money, rupeesInWords, niceDate, today, printDoc, downloadWord } from '../lib/docs.js'
import { Field, Panel } from './fields.jsx'

const rates = ['0', '0.25', '3', '5', '18', '40']
const newItem = () => ({ name: '', code: '', qty: '1', price: '', rate: '18' })
const newParty = () => ({ name: '', gstin: '', address: '', state: 'Haryana' })
const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100

export default function GstInvoice() {
  const [seller, setSeller] = useState(newParty)
  const [buyer, setBuyer] = useState(newParty)
  const [meta, setMeta] = useState({ number: 'INV-001', date: today() })
  const [items, setItems] = useState([newItem()])
  const preview = useRef(null)

  const same = seller.state === buyer.state
  const rows = items.map((it) => {
    const taxable = round(Math.max(0, Number(it.qty)) * Math.max(0, Number(it.price)))
    // Intra-state tax is split into two equal, separately rounded halves.
    const half = round((taxable * Number(it.rate)) / 200)
    const tax = same ? half * 2 : round((taxable * Number(it.rate)) / 100)
    return { ...it, taxable, half, tax, total: round(taxable + tax) }
  })
  const sum = (key) => round(rows.reduce((t, r) => t + r[key], 0))
  const total = sum('total')

  const party = (label, value, set) => (
    <Panel title={label}>
      <Field label="Business name" value={value.name} onChange={(v) => set({ ...value, name: v })} />
      <Field label="GSTIN" maxLength={15} value={value.gstin} onChange={(v) => set({ ...value, gstin: v.toUpperCase() })} />
      <Field label="Address" value={value.address} onChange={(v) => set({ ...value, address: v })} />
      <Field label="State" value={value.state} options={states} onChange={(v) => set({ ...value, state: v })} />
    </Panel>
  )
  const edit = (i, key) => (v) => setItems(items.map((it, n) => (n === i ? { ...it, [key]: v } : it)))
  const block = (p) => (
    <>
      <strong>{p.name || <mark>[business name]</mark>}</strong><br />
      {p.address}<br />
      GSTIN: {p.gstin || 'Unregistered'}<br />
      State: {p.state}
    </>
  )

  return (
    <>
      <p className="tool-intro">Add seller, buyer and items. Tax type is chosen from the two states: CGST and SGST (or UTGST) within a state, IGST between states.</p>
      {party('Seller', seller, setSeller)}
      {party('Buyer (state = place of supply)', buyer, setBuyer)}
      <Panel title="Invoice">
        <Field label="Invoice number" maxLength={16} value={meta.number} onChange={(v) => setMeta({ ...meta, number: v })} />
        <Field label="Invoice date" type="date" value={meta.date} onChange={(v) => setMeta({ ...meta, date: v })} />
      </Panel>
      <Panel title="Items">
        {items.map((it, i) => (
          <div className="fields full party items" key={i}>
            <Field label="Description" value={it.name} onChange={edit(i, 'name')} />
            <Field label="HSN / SAC" value={it.code} onChange={edit(i, 'code')} />
            <Field label="Quantity" type="number" min="0" value={it.qty} onChange={edit(i, 'qty')} />
            <Field label="Price (₹)" type="number" min="0" value={it.price} onChange={edit(i, 'price')} />
            <Field label="GST %" value={it.rate} options={rates} onChange={edit(i, 'rate')} />
            {items.length > 1 && <button type="button" className="link-btn" onClick={() => setItems(items.filter((_, n) => n !== i))}>Remove</button>}
          </div>
        ))}
        <button type="button" className="link-btn" onClick={() => setItems([...items, newItem()])}>+ Add item</button>
      </Panel>

      <div className="tool-actions">
        <button className="btn accent" onClick={() => printDoc(`Invoice ${meta.number}`, preview.current.innerHTML)}>Download PDF</button>
        <button className="btn primary" onClick={() => downloadWord('gst-invoice', preview.current.innerHTML)}>Download Word</button>
      </div>

      <h2 className="preview-title">Invoice preview</h2>
      <div className="paper" ref={preview}>
        <h2>Tax Invoice</h2>
        <table>
          <tbody>
            <tr><td>{block(seller)}</td><td>Invoice no: <strong>{meta.number}</strong><br />Date: {niceDate(meta.date)}<br />Place of supply: {buyer.state}</td></tr>
            <tr><td colSpan="2">Bill to:<br />{block(buyer)}</td></tr>
          </tbody>
        </table>
        <table>
          <thead>
            <tr>
              <th>Item</th><th>HSN/SAC</th><th className="num">Qty</th><th className="num">Price</th><th className="num">Taxable</th><th className="num">GST</th>
              {same ? <><th className="num">CGST</th><th className="num">SGST/UTGST</th></> : <th className="num">IGST</th>}
              <th className="num">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.name}</td><td>{r.code}</td><td className="num">{r.qty}</td><td className="num">{money(Number(r.price))}</td><td className="num">{money(r.taxable)}</td><td className="num">{r.rate}%</td>
                {same ? <><td className="num">{money(r.half)}</td><td className="num">{money(r.half)}</td></> : <td className="num">{money(r.tax)}</td>}
                <td className="num">{money(r.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Taxable value: {money(sum('taxable'))}<br />Total tax: {money(sum('tax'))}<br /><strong>Invoice total: {money(total)}</strong><br />{rupeesInWords(total)}</p>
        <p><br /><br />Authorised signatory</p>
      </div>
      <p className="note">A simple invoice draft. Check the fields required for your case (for example reverse charge, shipping address or e-invoicing) before issuing.</p>
    </>
  )
}
