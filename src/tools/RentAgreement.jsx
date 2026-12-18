import { useRef, useState } from 'react'
import { states } from '../data/tools.js'
import { rupeesInWords, endDate, niceDate, today, printDoc, downloadWord } from '../lib/docs.js'
import { Field, Panel } from './fields.jsx'

const partyTypes = ['Individual', 'Private or public company', 'LLP', 'Partnership firm', 'HUF', 'Sole proprietorship', 'Trust or society']
const newParty = () => ({ type: 'Individual', name: '', relative: '', address: '', signatory: '' })

const blank = () => ({
  format: 'rent', use: 'Residential', place: '', date: today(), state: '',
  owners: [newParty()], tenants: [newParty()],
  property: '', description: '', furnishing: 'Unfurnished', fittings: '', business: '',
  start: today(), months: '11', rent: '', dueDay: '5', deposit: '', maintenance: 'included', maintenanceAmount: '',
  increase: '5', notice: '1', lockin: '0', mode: 'Bank transfer, UPI or cheque', stampBy: 'Tenant',
  pets: false, repaint: false, police: true, lateFee: false, lateAmount: '100', stampSpace: false, extra: '',
  witness1: '', witness2: '',
})

const sample = () => ({
  ...blank(), place: 'Faridabad', state: 'Haryana',
  owners: [{ ...newParty(), name: 'Ramesh Kumar', relative: 'Suresh Kumar', address: 'House 12, Sector 15, Faridabad' }],
  tenants: [{ ...newParty(), name: 'Anita Sharma', relative: 'Vijay Sharma', address: '45, Civil Lines, Jaipur' }],
  property: 'Flat 302, Green Heights, Sector 21, Faridabad', description: '2 BHK flat on the third floor with one covered parking',
  furnishing: 'Semi-furnished', fittings: '4 ceiling fans\n2 geysers\nModular kitchen', rent: '18000', deposit: '36000',
  witness1: 'Mohit Verma, Sector 16, Faridabad', witness2: 'Pooja Singh, Sector 21, Faridabad',
})

const Blank = ({ v, hint }) => (v ? v : <mark>[{hint}]</mark>)

function Party({ p }) {
  const entity = p.type !== 'Individual'
  return (
    <>
      <strong><Blank v={p.name} hint="name" /></strong>
      {entity ? (
        <>, a {p.type === 'LLP' || p.type === 'HUF' ? p.type : p.type.toLowerCase()}, having its address at <Blank v={p.address} hint="address" />, represented by <Blank v={p.signatory} hint="authorised signatory" /></>
      ) : (
        <>, son / daughter / spouse of <Blank v={p.relative} hint="relative's name" />, residing at <Blank v={p.address} hint="address" /></>
      )}
    </>
  )
}

function PartyFields({ title, list, onChange }) {
  const update = (i, key, value) => onChange(list.map((p, n) => (n === i ? { ...p, [key]: value } : p)))
  return (
    <Panel title={title}>
      {list.map((p, i) => (
        <div className="party full fields" key={i}>
          <Field label="Type" value={p.type} options={partyTypes} onChange={(v) => update(i, 'type', v)} />
          <Field label={p.type === 'Individual' ? 'Full name' : 'Entity name'} value={p.name} onChange={(v) => update(i, 'name', v)} />
          {p.type === 'Individual' ? (
            <Field label="Son / daughter / spouse of" value={p.relative} onChange={(v) => update(i, 'relative', v)} />
          ) : (
            <Field label="Authorised signatory and designation" value={p.signatory} onChange={(v) => update(i, 'signatory', v)} />
          )}
          <Field label="Address" value={p.address} onChange={(v) => update(i, 'address', v)} />
          {list.length > 1 && <button type="button" className="link-btn" onClick={() => onChange(list.filter((_, n) => n !== i))}>Remove</button>}
        </div>
      ))}
      <button type="button" className="link-btn" onClick={() => onChange([...list, newParty()])}>+ Add another</button>
    </Panel>
  )
}

export default function RentAgreement() {
  const [f, setF] = useState(blank)
  const [note, setNote] = useState('')
  const preview = useRef(null)
  const set = (key) => (value) => setF((old) => ({ ...old, [key]: value }))
  const check = (key, label) => (
    <label className="check">
      <input type="checkbox" checked={f[key]} onChange={(e) => set(key)(e.target.checked)} />
      {label}
    </label>
  )

  const licence = f.format === 'licence'
  const owner = licence ? 'Licensor' : 'Landlord'
  const tenant = licence ? 'Licensee' : 'Tenant'
  const rentWord = licence ? 'licence fee' : 'rent'
  const title = licence ? 'Leave and Licence Agreement' : `${f.use === 'Residential' ? 'Residential' : 'Commercial'} Rent Agreement`
  const rent = Number(f.rent)
  const deposit = Number(f.deposit)
  const months = Number(f.months)
  const end = endDate(f.start, months)
  const amount = (n, hint) => (n > 0 ? `₹${n.toLocaleString('en-IN')} (${rupeesInWords(n)})` : <mark>[{hint}]</mark>)
  const lines = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean)

  const clauses = [
    ['Premises', <><Blank v={f.property} hint="property address" />{f.description && `, being ${f.description}`}, {f.furnishing.toLowerCase()}{f.state && `, in the State / UT of ${f.state}`}.</>],
    ['Term', <>{months > 0 ? months : <mark>[months]</mark>} months, from <Blank v={niceDate(f.start)} hint="start date" /> to <Blank v={niceDate(end)} hint="end date" />. {licence && 'This is a licence to use the premises and creates no tenancy or other interest in the property.'}</>],
    [licence ? 'Licence fee' : 'Rent', <>The {tenant} shall pay {amount(rent, `monthly ${rentWord}`)} per month, on or before day {f.dueDay || <mark>[day]</mark>} of each month, by {f.mode.toLowerCase()}.</>],
    ['Security deposit', <>The {tenant} has paid or shall pay an interest-free refundable deposit of {amount(deposit, 'deposit')}{rent > 0 && deposit > 0 && `, equal to ${+(deposit / rent).toFixed(1)} months of ${rentWord}`}. It shall be refunded when vacant possession is returned, after deducting unpaid dues and damage beyond normal wear and tear.</>],
    ['Maintenance and utilities', <>{f.maintenance === 'included' && `Society maintenance is included in the ${rentWord}.`}{f.maintenance === 'tenant' && `The ${tenant} shall pay society maintenance directly to the society.`}{f.maintenance === 'fixed' && <>The {tenant} shall pay {amount(Number(f.maintenanceAmount), 'maintenance amount')} per month towards maintenance.</>} Electricity, water, gas and internet charges are paid by the {tenant} as per actual bills.</>],
    ['Use of premises', f.use === 'Residential' ? <>The premises shall be used only for residence. No unlawful activity and no sub-letting is permitted.</> : <>The premises shall be used only for <Blank v={f.business} hint="business activity" />. Sub-letting is not permitted without written consent.</>],
    ['Repairs and alterations', <>The {tenant} shall keep the premises in good condition and bear minor day-to-day repairs. Major structural repairs are the responsibility of the {owner}. No structural change shall be made without written consent.</>],
    ['Inspection', <>The {owner} may inspect the premises at a reasonable time after giving prior notice.</>],
    ['Notice and termination', <>Either party may end this agreement by giving {f.notice || <mark>[months]</mark>} month(s) written notice.{Number(f.lockin) > 0 && ` Neither party shall terminate it during the first ${f.lockin} months, except for a material breach.`}</>],
    ['Renewal', <>The agreement may be renewed by mutual written consent{Number(f.increase) > 0 && `, with the ${rentWord} increased by ${f.increase}%`}.</>],
    ['Stamp duty and registration', <>Stamp duty and registration charges shall be borne {f.stampBy === 'Both equally' ? 'equally by both parties' : `by the ${f.stampBy === 'Tenant' ? tenant : owner}`}.</>],
    f.pets && ['Pets', <>The {tenant} may keep pets, subject to society rules, and is responsible for any damage they cause.</>],
    f.repaint && ['Repainting', <>On vacating, the {tenant} shall bear the cost of repainting.</>],
    f.police && ['Police verification', <>The {tenant} shall provide identity documents and cooperate with police verification.</>],
    f.lateFee && ['Late payment', <>A late charge of ₹{f.lateAmount || 0} per day applies to {rentWord} paid after the due date.</>],
    ...lines(f.extra).map((t, i) => [`Additional term ${i + 1}`, t]),
  ].filter(Boolean)

  const signers = [...f.owners.map((p) => [owner, p]), ...f.tenants.map((p) => [tenant, p])]
  const output = () => (f.stampSpace ? '<div class="stamp-space"></div>' : '') + preview.current.innerHTML

  async function copy() {
    try {
      await navigator.clipboard.writeText(preview.current.innerText)
      setNote('Agreement text copied.')
    } catch {
      setNote('Copy was blocked by the browser. Use Download Word instead.')
    }
  }

  return (
    <>
      <p className="tool-intro">Fill in the details, check the live draft below, then download. Everything stays in your browser and nothing is uploaded.</p>

      <Panel title="Agreement type">
        <Field label="Format" value={f.format} onChange={set('format')} options={[['rent', 'Rent agreement'], ['licence', 'Leave and licence']]} />
        <Field label="Property use" value={f.use} onChange={set('use')} options={['Residential', 'Commercial / office']} />
        <Field label="Place of signing" value={f.place} onChange={set('place')} />
        <Field label="Date of signing" type="date" value={f.date} onChange={set('date')} />
        <Field full label="State where the property is located" value={f.state} onChange={set('state')} options={[['', 'Select state'], ...states]} />
      </Panel>

      <PartyFields title={`${owner} (owner)`} list={f.owners} onChange={set('owners')} />
      <PartyFields title={tenant} list={f.tenants} onChange={set('tenants')} />

      <Panel title="Property">
        <Field full label="Full property address" value={f.property} onChange={set('property')} />
        <Field label="Description" value={f.description} onChange={set('description')} />
        <Field label="Furnishing" value={f.furnishing} onChange={set('furnishing')} options={['Unfurnished', 'Semi-furnished', 'Fully furnished']} />
        {f.use !== 'Residential' && <Field full label="Business to be run" value={f.business} onChange={set('business')} />}
        <Field full area label="Fittings and fixtures (one per line, optional)" value={f.fittings} onChange={set('fittings')} />
      </Panel>

      <Panel title="Rent and terms">
        <Field label="Start date" type="date" value={f.start} onChange={set('start')} />
        <Field label="Duration (months)" type="number" min="1" max="120" value={f.months} onChange={set('months')} />
        <Field label={`Monthly ${rentWord} (₹)`} type="number" min="0" max="99999999" value={f.rent} onChange={set('rent')} />
        <Field label="Due by (day of month)" type="number" min="1" max="31" value={f.dueDay} onChange={set('dueDay')} />
        <Field label="Security deposit (₹)" type="number" min="0" max="999999999" value={f.deposit} onChange={set('deposit')} />
        <Field label="Maintenance" value={f.maintenance} onChange={set('maintenance')} options={[['included', 'Included in rent'], ['tenant', 'Paid by tenant to society'], ['fixed', 'Fixed amount extra']]} />
        {f.maintenance === 'fixed' && <Field label="Maintenance per month (₹)" type="number" min="0" value={f.maintenanceAmount} onChange={set('maintenanceAmount')} />}
        <Field label="Increase on renewal (%)" type="number" min="0" value={f.increase} onChange={set('increase')} />
        <Field label="Notice period (months)" type="number" min="0" value={f.notice} onChange={set('notice')} />
        <Field label="Lock-in period (months)" type="number" min="0" value={f.lockin} onChange={set('lockin')} />
        <Field label="Payment mode" value={f.mode} onChange={set('mode')} options={['Bank transfer, UPI or cheque', 'Bank transfer or UPI only', 'Cheque', 'Cash against receipt']} />
        <Field label="Stamp duty paid by" value={f.stampBy} onChange={set('stampBy')} options={['Tenant', 'Landlord', 'Both equally']} />
      </Panel>

      <Panel title="Optional clauses">
        {check('pets', 'Pets allowed')}
        {check('repaint', 'Tenant pays for repainting on leaving')}
        {check('police', 'Police verification of tenant')}
        {check('lateFee', 'Late payment charge')}
        {check('stampSpace', 'Leave blank space at top of page 1 for stamp paper')}
        {f.lateFee && <Field label="Late charge per day (₹)" type="number" min="0" value={f.lateAmount} onChange={set('lateAmount')} />}
        <Field full area label="Any other terms (one per line)" value={f.extra} onChange={set('extra')} />
      </Panel>

      <Panel title="Witnesses (optional)">
        <Field label="Witness 1 name and address" value={f.witness1} onChange={set('witness1')} />
        <Field label="Witness 2 name and address" value={f.witness2} onChange={set('witness2')} />
      </Panel>

      <div className="tool-actions">
        <button className="btn accent" onClick={() => printDoc(title, output())}>Download PDF</button>
        <button className="btn primary" onClick={() => downloadWord('rent-agreement', output())}>Download Word</button>
        <button className="btn outline" onClick={copy}>Copy text</button>
        <button className="btn outline" onClick={() => setF(sample())}>Fill sample data</button>
        <button className="btn outline" onClick={() => setF(blank())}>Clear form</button>
        <span role="status">{note}</span>
      </div>

      <h2 className="preview-title">Agreement preview</h2>
      <div className="paper" ref={preview}>
        <h2>{title}</h2>
        <p>This agreement is made at <Blank v={f.place} hint="place" /> on <Blank v={niceDate(f.date)} hint="date" /> between:</p>
        {f.owners.map((p, i) => <p key={i}><Party p={p} /> (the &ldquo;{owner}&rdquo;);</p>)}
        <p>and</p>
        {f.tenants.map((p, i) => <p key={i}><Party p={p} /> (the &ldquo;{tenant}&rdquo;).</p>)}
        <p>The {owner} agrees to give, and the {tenant} agrees to take, the premises described below on these terms.</p>
        {clauses.map(([head, body], i) => <p key={head}><strong>{i + 1}. {head}.</strong> {body}</p>)}
        {lines(f.fittings).length > 0 && (
          <>
            <h3>Schedule of fittings and fixtures</h3>
            <ul>{lines(f.fittings).map((t, i) => <li key={i}>{t}</li>)}</ul>
          </>
        )}
        <h3>Signatures</h3>
        <table>
          <tbody>
            {signers.map(([role, p], i) => (
              <tr key={i}>
                <td>{role}: <Blank v={p.name} hint="name" />{p.type !== 'Individual' && p.signatory && <><br />By {p.signatory}</>}</td>
                <td>Signature:<br /><br /></td>
              </tr>
            ))}
            {[f.witness1, f.witness2].map((w, i) => (
              <tr key={`w${i}`}>
                <td>Witness {i + 1}: {w}</td>
                <td>Signature:<br /><br /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">This is a general draft, not legal advice. Stamp duty and registration rules differ by state. A lease longer than 11 months generally needs registration, and some states, such as Maharashtra, require it for every leave and licence. Get the draft checked before signing.</p>
    </>
  )
}
