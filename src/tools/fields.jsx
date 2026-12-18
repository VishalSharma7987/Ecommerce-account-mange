export function Field({ label, value, onChange, options, area, full, ...rest }) {
  const props = { value, onChange: (e) => onChange(e.target.value), ...rest }
  return (
    <label className={full ? 'field full' : 'field'}>
      {label}
      {options ? (
        <select {...props}>
          {options.map((o) => {
            const [v, text] = Array.isArray(o) ? o : [o, o]
            return <option key={v} value={v}>{text}</option>
          })}
        </select>
      ) : area ? (
        <textarea rows="3" {...props} />
      ) : (
        <input {...props} />
      )}
    </label>
  )
}

export function Panel({ title, children }) {
  return (
    <fieldset className="panel">
      <legend>{title}</legend>
      <div className="fields">{children}</div>
    </fieldset>
  )
}
