import { useEffect, useState } from 'react'
import { brand } from '../data/site.js'
import { services, expertise } from '../data/services.js'
import { toolList } from '../data/tools.js'
import { Logo } from './ui.jsx'

const menu = [
  { label: 'Home', to: '' },
  { label: 'About', to: 'about' },
  { label: 'Services', to: 'services', children: services.map((s) => [`services/${s.slug}`, s.title]) },
  { label: 'Expertise', children: expertise.map((e) => [`expertise/${e.slug}`, e.title]) },
  { label: 'Industries', to: 'industries' },
  { label: 'Tools & Calculators', to: 'tools', children: toolList.map((t) => [`tools/${t.slug}`, t.title]) },
  { label: 'Blog', to: 'resources' },
  { label: 'Contact', to: 'contact' },
]

export default function Header({ path }) {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(null)

  useEffect(() => {
    setOpen(false)
    setDrop(null)
  }, [path])

  const active = (item) =>
    item.children ? item.children.some(([to]) => to === path) || (item.to && path === item.to) : item.to ? path.startsWith(item.to) : path === ''

  return (
    <>
      <div className="masthead">
      <div className="topbar">
        <div className="wrap">
          <span>Finance, accounting and process support for Indian businesses</span>
          <a href="#/about">Know more →</a>
        </div>
      </div>
      <div className="wrap infobar">
        <Logo />
        <div><i>📞</i><span><b>{brand.phone}</b>Any queries? Call us</span></div>
        <div><i>📍</i><span><b>{brand.city}</b>Serving clients online</span></div>
        <div><i>✉️</i><span><b>{brand.email}</b>Write to us</span></div>
        <a href="#/contact" className="btn outline">Contact us</a>
      </div>
      </div>
      <header className="header">
      <div className="wrap header-row">
        <span className="mobile-logo"><Logo /></span>
        <nav id="menu" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {menu.map((item) => (
            <div
              key={item.label}
              className="nav-item"
              onMouseLeave={() => setDrop(null)}
              onKeyDown={(e) => e.key === 'Escape' && setDrop(null)}
            >
              {item.children ? (
                <button
                  className={active(item) ? 'nav-link on' : 'nav-link'}
                  aria-expanded={drop === item.label}
                  onMouseEnter={() => setDrop(item.label)}
                  onClick={() => setDrop(drop === item.label ? null : item.label)}
                >
                  {item.label} <span aria-hidden="true">▾</span>
                </button>
              ) : (
                <a className={active(item) ? 'nav-link on' : 'nav-link'} href={`#/${item.to}`}>{item.label}</a>
              )}
              {item.children && drop === item.label && (
                <div className="dropdown">
                  {item.to && <a href={`#/${item.to}`} onClick={() => setDrop(null)}>All {item.label.toLowerCase()}</a>}
                  {item.children.map(([to, label]) => (
                    <a key={to} href={`#/${to}`} onClick={() => setDrop(null)}>{label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <a href="#/contact" className="btn accent small header-cta">Get a free quote</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
    </>
  )
}
