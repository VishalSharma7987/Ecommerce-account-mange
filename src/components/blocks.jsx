import { useState } from 'react'
import { process, industries, tools } from '../data/site.js'
import { SectionHead } from './ui.jsx'
import LeadForm from './LeadForm.jsx'

export function PageHero({ photo, crumb, title, text }) {
  return (
    <div className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(11,31,58,.95), rgba(11,31,58,.6)), url(${photo})` }}>
      <div className="wrap">
        <p className="crumb"><a href="#/">Home</a> / {crumb}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <a href="#/contact" className="btn accent">Talk to us</a>
      </div>
    </div>
  )
}

export function Steps() {
  return (
    <section>
      <div className="wrap">
        <SectionHead center eyebrow="How we start" title="Three steps to start working with us" />
        <ol className="steps">
          {process.map(([title, text], i) => (
            <li key={title}>
              <span className="num">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function IndustryGrid() {
  return (
    <div className="grid">
      {industries.map(([title, text], i) => (
        <article className="industry" key={title}>
          <span>0{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  )
}

export function Tools() {
  return (
    <div className="platforms">
      <div className="wrap">
        <p>We work with the tools you already use</p>
        <ul>{tools.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  )
}

export function Faqs({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <section>
      <div className="wrap narrow">
        <SectionHead center eyebrow="FAQ" title="Questions we hear often" />
        {items.map(([question, answer], i) => (
          <div className="faq" key={question}>
            <h3>
              <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {question}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
              </button>
            </h3>
            <p id={`faq-${i}`} hidden={open !== i}>{answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FormSection({ title, text }) {
  return (
    <section className="dark">
      <div className="wrap split">
        <div className="head">
          <span className="eyebrow">Reimagine efficiency</span>
          <h2>{title || 'Tell us where the work is stuck'}</h2>
          <p>{text || 'Whether it is a late close, unmatched payments or a growing pile of invoices, we will review your situation and propose a clear scope.'}</p>
          <ul className="checks">
            <li>No obligation discussion</li>
            <li>Scope and quote in writing</li>
            <li>Your data handled confidentially</li>
          </ul>
        </div>
        <LeadForm />
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <div className="cta">
      <div className="wrap">
        <div>
          <h2>Struggling to keep finance and operations on track?</h2>
          <p>Give the routine work to a team with defined processes and review steps.</p>
        </div>
        <a href="#/contact" className="btn light">Contact us</a>
      </div>
    </div>
  )
}
