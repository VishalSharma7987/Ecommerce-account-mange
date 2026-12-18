import hero from '../assets/p1.jpg'
import warehouse from '../assets/p6.jpg'
import { faqs } from '../data/site.js'
import { services } from '../data/services.js'
import { SectionHead } from '../components/ui.jsx'
import { PageHero, Steps, IndustryGrid, Tools, Faqs, FormSection, CtaBand } from '../components/blocks.jsx'
import Calculator from '../components/Calculator.jsx'
import Report from '../components/Report.jsx'
import { ServiceCard } from './Home.jsx'

export function Services() {
  return (
    <>
      <PageHero photo={hero} crumb="Services" title="Our services" text="Finance, operations and technology support that you can take one at a time or together." />
      <section>
        <div className="wrap">
          <div className="grid">
            {services.map((s) => <ServiceCard key={s.slug} to={`#/services/${s.slug}`} item={s} />)}
          </div>
        </div>
      </section>
      <Steps />
      <Tools />
      <Faqs items={faqs} />
      <FormSection />
    </>
  )
}

function Offerings({ items }) {
  return (
    <div className="offerings">
      {items.map(([title, text]) => (
        <article className="card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  )
}

export function ServiceDetail({ service }) {
  return (
    <>
      <PageHero photo={service.photo} crumb={<><a href="#/services">Services</a> / {service.title}</>} title={service.title} text={service.intro} />
      <section>
        <div className="wrap detail">
          <div>
            <span className="eyebrow">What is included</span>
            <h2>Scope of work</h2>
            <Offerings items={service.offerings} />
          </div>
          <aside>
            <div className="side">
              <h3>What you receive</h3>
              <ul>{service.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
              <a href="#/contact" className="btn accent">Request a quote</a>
            </div>
            <nav className="side plain" aria-label="Other services">
              <h3>Other services</h3>
              {services.filter((s) => s.slug !== service.slug).map((s) => <a key={s.slug} href={`#/services/${s.slug}`}>{s.title} →</a>)}
            </nav>
          </aside>
        </div>
      </section>
      <CtaBand />
      <Steps />
      <FormSection title={`Discuss ${service.title}`} />
    </>
  )
}

export function Expertise({ item }) {
  const shop = item.slug === 'ecommerce'
  return (
    <>
      <PageHero photo={item.photo} crumb={item.title} title={item.title} text={item.intro} />
      <section>
        <div className="wrap">
          <SectionHead center eyebrow="Our offerings" title="What we take care of" />
          <div className="grid">
            {item.offerings.map(([title, text]) => <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <div className="platforms">
        <div className="wrap">
          <p>Platforms and systems</p>
          <ul>{item.platforms.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>
      {shop && (
        <>
          <section className="tinted">
            <div className="wrap split middle">
              <div>
                <span className="eyebrow">Try it yourself</span>
                <h2>Where does a marketplace sale go?</h2>
                <p className="muted">Move the slider to see how fees, returns and tax deductions change the amount that reaches your bank.</p>
              </div>
              <Calculator />
            </div>
          </section>
          <Report />
        </>
      )}
      <Steps />
      <FormSection />
    </>
  )
}

export function Industries() {
  return (
    <>
      <PageHero photo={warehouse} crumb="Industries" title="Industries we serve" text="Each industry has its own cost drivers, documents and compliance points. Our process notes reflect them." />
      <section><div className="wrap"><IndustryGrid /></div></section>
      <CtaBand />
      <Steps />
      <FormSection />
    </>
  )
}
