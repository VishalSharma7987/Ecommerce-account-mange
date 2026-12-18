import photo from '../assets/p10.jpg'
import meeting from '../assets/p2.jpg'
import { why } from '../data/site.js'
import { SectionHead } from '../components/ui.jsx'
import { PageHero, Steps, Tools, FormSection } from '../components/blocks.jsx'

const values = [
  ['Integrity', 'We report what the books show, including the uncomfortable parts.'],
  ['Excellence', 'Checklists, review and root-cause fixes over quick patches.'],
  ['Growth', 'Processes designed to hold at several times your current volume.'],
  ['Teamwork', 'One team with yours, with shared trackers and open questions.'],
  ['Care', 'Deadlines, data and people are treated with attention.'],
]

export default function About() {
  return (
    <>
      <PageHero photo={photo} crumb="About" title="About us" text="We help Indian businesses run finance and operations with discipline, so owners can make decisions on reliable numbers." />
      <section>
        <div className="wrap split middle">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2>A process-first team for growing companies</h2>
            <p className="muted">Our work is built on written procedures, named owners and review before anything is filed or paid. Start with one process, and add more once you are comfortable.</p>
            <p className="muted">Our goal is simple: your books are current, your filings are on time, and your management report explains what changed and why.</p>
          </div>
          <img className="rounded" src={meeting} alt="Team meeting in an open office" />
        </div>
      </section>
      <section className="tinted">
        <div className="wrap">
          <SectionHead center eyebrow="Why choose us" title="How we protect the quality of your work" />
          <div className="grid four">
            {why.map(([title, text]) => <article className="card" key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <SectionHead center eyebrow="Our values" title="What we hold ourselves to" />
          <div className="grid five">
            {values.map(([title, text]) => <article className="industry" key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <Steps />
      <Tools />
      <FormSection />
    </>
  )
}
