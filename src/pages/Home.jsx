import meeting from '../assets/p5.jpg'
import team from '../assets/p1.jpg'
import office from '../assets/p9.jpg'
import hero from '../assets/p2.jpg'
import { benefits, why, faqs, articles } from '../data/site.js'
import { services, expertise } from '../data/services.js'
import { Icon, SectionHead } from '../components/ui.jsx'
import { Steps, IndustryGrid, Tools, Faqs, FormSection, CtaBand } from '../components/blocks.jsx'
import Report from '../components/Report.jsx'
import { ArticleCard } from './Resources.jsx'
import { ToolCards } from './Tools.jsx'

export function ServiceCard({ to, item }) {
  return (
    <a className="photo-card" href={to}>
      <img src={item.photo} alt="" />
      <div>
        <h3>{item.title}</h3>
        <p>{item.short}</p>
        <span>Learn more →</span>
      </div>
    </a>
  )
}

export default function Home() {
  return (
    <>
      <div className="home-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(11,31,58,.96) 30%, rgba(11,31,58,.55)), url(${hero})` }}>
        <div className="wrap">
          <span className="pill-label">Accounting, GST and business support · Across India</span>
          <h1>Your partner for <span>scalable operations</span> in India.</h1>
          <p className="lead">From bookkeeping, GST and payroll to back-office processing, automation and customer support: one accountable team that grows with your business.</p>
          <div className="actions">
            <a href="#/contact" className="btn accent">Get a free quote</a>
            <a href="#/tools" className="btn ghost">Try free tools</a>
          </div>
          <ul className="ticks">
            <li>GST, TDS and payroll</li>
            <li>100% online process</li>
            <li>Free first discussion</li>
            <li>Free business tools</li>
          </ul>
        </div>
      </div>

      <div className="wrap benefits">
        {benefits.map(([icon, title, text]) => (
          <div key={title}>
            <div className="icon"><Icon name={icon} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <section>
        <div className="wrap split middle">
          <div className="collage">
            <img src={meeting} alt="Two colleagues celebrating at a desk" />
            <img src={team} alt="Team working around a table" />
          </div>
          <div>
            <span className="eyebrow">About the company</span>
            <h2>Accounting, compliance and back-office work under one roof</h2>
            <p className="muted">Growing businesses lose time when books, taxes and operations sit with different people who do not talk to each other. We bring them into one process with clear owners and dates.</p>
            <ul className="two-col">
              {why.map(([title, text]) => (
                <li key={title}><strong>{title}</strong>{text}</li>
              ))}
            </ul>
            <a href="#/about" className="btn primary">More about us</a>
          </div>
        </div>
      </section>

      <section className="tinted">
        <div className="wrap">
          <SectionHead center eyebrow="Our services" title="Services we handle" text="Choose a single process or hand over the whole function." />
          <div className="grid">
            {services.map((s) => <ServiceCard key={s.slug} to={`#/services/${s.slug}`} item={s} />)}
          </div>
        </div>
      </section>

      <CtaBand />

      <section className="tinted">
        <div className="wrap">
          <SectionHead center eyebrow="Free tools" title="Get work done right now" text="Create a rent agreement or GST invoice and check your numbers, free." />
          <ToolCards />
        </div>
      </section>

      <section>
        <div className="wrap">
          <SectionHead center eyebrow="Our focus" title="Specialist accounting for the way you work" />
          <div className="grid">
            {expertise.map((e) => <ServiceCard key={e.slug} to={`#/expertise/${e.slug}`} item={e} />)}
          </div>
        </div>
      </section>

      <Report />
      <Steps />

      <section className="tinted">
        <div className="wrap">
          <SectionHead center eyebrow="Industries" title="Industries we serve" />
          <IndustryGrid />
        </div>
      </section>

      <Tools />
      <FormSection />

      <section>
        <div className="wrap">
          <SectionHead center eyebrow="Insights" title="From our resource desk" />
          <div className="grid four">
            {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>

      <div className="banner" style={{ backgroundImage: `linear-gradient(rgba(11,31,58,.86), rgba(11,31,58,.86)), url(${office})` }}>
        <div className="wrap">
          <h2>Ready for a calmer month end?</h2>
          <a href="#/contact" className="btn accent">Start the conversation</a>
        </div>
      </div>

      <Faqs items={faqs} />
    </>
  )
}
