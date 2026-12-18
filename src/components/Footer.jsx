import { useState } from 'react'
import { brand } from '../data/site.js'
import { services, expertise } from '../data/services.js'
import { Logo } from './ui.jsx'

export default function Footer() {
  const [joined, setJoined] = useState(false)

  function subscribe(event) {
    event.preventDefault()
    event.target.reset()
    setJoined(true)
  }

  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p>{brand.tagline}</p>
            <ul>
              <li>{brand.phone}</li>
              <li>{brand.email}</li>
              <li>{brand.city}</li>
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{services.map((s) => <li key={s.slug}><a href={`#/services/${s.slug}`}>{s.title}</a></li>)}</ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><a href="#/about">About us</a></li>
              <li><a href="#/industries">Industries</a></li>
              {expertise.map((e) => <li key={e.slug}><a href={`#/expertise/${e.slug}`}>{e.title}</a></li>)}
              <li><a href="#/resources">Resources</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3>Newsletter</h3>
            <p>Monthly notes on accounting, tax due dates and process tips.</p>
            <form className="news" onSubmit={subscribe}>
              <input type="email" required placeholder="Email" aria-label="Email" />
              <button className="btn accent small" type="submit">Sign me up</button>
            </form>
            <p role="status">{joined && 'Demo only: your email was not stored.'}</p>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} {brand.name}. All rights reserved. Demo website. Product and platform names belong to their owners. Photos: Unsplash.</p>
      </div>
    </footer>
  )
}
