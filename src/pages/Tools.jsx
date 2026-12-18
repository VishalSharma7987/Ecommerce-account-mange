import hero from '../assets/p4.jpg'
import { toolList } from '../data/tools.js'
import { Icon } from '../components/ui.jsx'
import { PageHero, FormSection } from '../components/blocks.jsx'
import Calculator from '../components/Calculator.jsx'
import RentAgreement from '../tools/RentAgreement.jsx'
import GstInvoice from '../tools/GstInvoice.jsx'
import { GstCalculator, EmiCalculator, GstInterest } from '../tools/Calculators.jsx'

const views = {
  'rent-agreement': RentAgreement,
  'gst-invoice': GstInvoice,
  'gst-calculator': GstCalculator,
  'emi-calculator': EmiCalculator,
  'gst-interest': GstInterest,
  'payout-calculator': Calculator,
}

export function ToolCards() {
  return (
    <div className="grid">
      {toolList.map((t) => (
        <a className="card tool-card" key={t.slug} href={`#/tools/${t.slug}`}>
          {t.tag && <em>{t.tag}</em>}
          <div className="icon"><Icon name={t.icon} /></div>
          <h3>{t.title}</h3>
          <p>{t.text}</p>
          <span>Use free tool →</span>
        </a>
      ))}
    </div>
  )
}

export function Tools() {
  return (
    <>
      <PageHero photo={hero} crumb="Tools" title="Free tools and calculators" text="Create documents and check numbers in minutes. No sign-up needed." />
      <section><div className="wrap"><ToolCards /></div></section>
      <FormSection />
    </>
  )
}

export function ToolPage({ tool }) {
  const View = views[tool.slug]
  return (
    <>
      <div className="tool-hero">
        <div className="wrap">
          <p className="crumb"><a href="#/">Home</a> / <a href="#/tools">Tools</a> / {tool.title}</p>
          <h1>{tool.title}</h1>
          <p>{tool.text}</p>
        </div>
      </div>
      <section className="tool-body">
        <div className="wrap tool-wrap"><View /></div>
      </section>
      <section className="tinted">
        <div className="wrap">
          <h2 className="preview-title">More free tools</h2>
          <ul className="tool-links">
            {toolList.filter((t) => t.slug !== tool.slug).map((t) => <li key={t.slug}><a href={`#/tools/${t.slug}`}>{t.title} →</a></li>)}
          </ul>
        </div>
      </section>
      <FormSection title="Need a professional to check it?" />
    </>
  )
}
