import { useEffect, useRef, useState } from 'react'
import { brand } from '../data/site.js'

// Scripted demo assistant. It does not call any server or AI model.
const answers = {
  Services: ['We handle accounting, GST, TDS, payroll, back office, analytics, automation and IT support.', '#/services', 'See services'],
  Pricing: ['Pricing depends on volume and scope. Share your details and you get a fixed quote.', '#/contact', 'Request a quote'],
  'Rent agreement': ['You can draft one free and download it as PDF or Word.', '#/tools/rent-agreement', 'Open generator'],
  'GST invoice': ['Our free generator works out CGST, SGST or IGST for you.', '#/tools/gst-invoice', 'Create invoice'],
  'Talk to an expert': ['Leave your name and number on the contact page and the team will call you.', '#/contact', 'Contact page'],
}

function reply(text) {
  const t = text.toLowerCase()
  const key = /rent|agreement|lease/.test(t) ? 'Rent agreement'
    : /invoice|bill/.test(t) ? 'GST invoice'
    : /price|cost|fee|charge|quote/.test(t) ? 'Pricing'
    : /service|gst|account|payroll|tax|tds/.test(t) ? 'Services'
    : /call|expert|human|contact/.test(t) ? 'Talk to an expert'
    : null
  return key ? answers[key] : ['I am a demo assistant, so I can only answer a few topics. Please pick one below.']
}

const hello = { from: 'bot', text: `Hi! Welcome to ${brand.name}. How can I help you today?` }

export default function FloatingWidgets() {
  const [open, setOpen] = useState(false)
  const [waNote, setWaNote] = useState(false)
  const [messages, setMessages] = useState([hello])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const log = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, typing, open])

  function ask(text, answer = reply(text)) {
    if (typing || !text.trim()) return
    const [body, href, label] = answer
    setMessages((m) => [...m, { from: 'me', text }])
    setDraft('')
    setTyping(true)
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: body, href, label }])
      setTyping(false)
    }, 700)
  }

  const waIcon = (
    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.2 19L4 20Z" />
      <path d="M9 8.5c-.5 3 2.8 6.7 6 6.5.7 0 1.2-.8 1-1.4l-2-.9-.9 1c-1.3-.5-2.3-1.5-2.8-2.8l1-.9-.9-2c-.6-.2-1.3.1-1.4.5Z" />
    </svg>
  )

  return (
    <div className="floating">
      {open && (
        <div className="chat" role="dialog" aria-label="Demo chat assistant" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          <div className="chat-head">
            <div><strong>Assistant</strong><small>Demo chatbot</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>
          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                {m.text}
                {m.href && <a href={m.href} onClick={() => setOpen(false)}>{m.label} →</a>}
              </div>
            ))}
            {typing && <div className="msg bot">Typing…</div>}
          </div>
          <div className="chat-chips">
            {Object.keys(answers).map((k) => <button key={k} onClick={() => ask(k, answers[k])}>{k}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(draft) }}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your question" aria-label="Message" />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      {waNote && <div className="wa-note" role="status">Demo: add a WhatsApp number in the settings to start real chats.</div>}
      {brand.whatsapp ? (
        <a className="fab wa" href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">{waIcon}</a>
      ) : (
        <button className="fab wa" aria-label="Chat on WhatsApp" onClick={() => { setWaNote(!waNote); setOpen(false) }}>{waIcon}</button>
      )}
      <button className="fab bot" aria-label={open ? 'Close chat assistant' : 'Open chat assistant'} aria-expanded={open} onClick={() => { setOpen(!open); setWaNote(false) }}>
        {open ? '✕' : '💬'}
      </button>
    </div>
  )
}
