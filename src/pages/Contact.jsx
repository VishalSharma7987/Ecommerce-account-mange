import photo from '../assets/p11.jpg'
import { brand, faqs, process } from '../data/site.js'
import { PageHero, Faqs } from '../components/blocks.jsx'
import LeadForm from '../components/LeadForm.jsx'

export default function Contact() {
  return (
    <>
      <PageHero photo={photo} crumb="Contact" title="Get in touch with us" text="Tell us what you need help with. A short description is enough to begin." />
      <section className="tinted">
        <div className="wrap detail">
          <LeadForm title="Send us your requirement" />
          <aside>
            <div className="side">
              <h3>Contact details</h3>
              <p><strong>Phone (sales enquiry)</strong><br />{brand.phone}</p>
              <p><strong>Email</strong><br />{brand.email}</p>
              <p><strong>Location</strong><br />{brand.city}</p>
            </div>
            <div className="side plain">
              <h3>What happens next</h3>
              {process.map(([title], i) => <p key={title}>{i + 1}. {title}</p>)}
            </div>
          </aside>
        </div>
      </section>
      <Faqs items={faqs} />
    </>
  )
}
