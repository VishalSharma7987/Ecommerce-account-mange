import { brand } from '../data/site.js'

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

const paths = {
  match: 'M4 7h13m0 0-3-3m3 3-3 3M20 17H7m0 0 3-3m-3 3 3 3',
  book: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Zm0 14a2 2 0 0 1 2-2h12M9 8h6',
  file: 'M7 3h7l5 5v13H7V3Zm7 0v5h5M10 14l2 2 4-4',
  shield: 'M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4',
  chart: 'M4 4v16h16M8 16v-4m4 4V8m4 8v-6',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',
}

export function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function Logo() {
  return (
    <a href="#/" className="logo">
      <span className="logo-mark">₹</span>
      {brand.name}
    </a>
  )
}

export function SectionHead({ eyebrow, title, text, center }) {
  return (
    <div className={center ? 'head center' : 'head'}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
