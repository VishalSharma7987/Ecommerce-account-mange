import { useState } from 'react'

export default function LeadForm({ title = 'Get in touch with us', text = 'Share a few details and we will suggest the next step.' }) {
  const [sent, setSent] = useState(false)

  function submit(event) {
    event.preventDefault()
    event.target.reset()
    setSent(true)
  }

  return (
    <form className="lead-form" onSubmit={submit} onChange={() => setSent(false)}>
      <div className="full">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <label>Full Name *<input name="fullName" required autoComplete="name" /></label>
      <label>Email Address *<input name="email" type="email" required autoComplete="email" /></label>
      <label>Company Name<input name="company" autoComplete="organization" /></label>
      <label>Phone *<input name="phone" type="tel" required pattern="[0-9+\s\-]{8,}" title="At least 8 digits" autoComplete="tel" /></label>
      <label className="full">Message<textarea name="message" rows="4" /></label>
      <button className="btn accent full" type="submit">Submit</button>
      <p className="full sent" role="status">{sent && 'Thank you. This is a demo, so your details were not sent anywhere.'}</p>
    </form>
  )
}
