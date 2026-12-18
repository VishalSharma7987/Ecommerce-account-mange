import hero from '../assets/p12.jpg'
import { articles } from '../data/site.js'
import { PageHero, FormSection } from '../components/blocks.jsx'

export function ArticleCard({ article }) {
  return (
    <a className="photo-card" href={`#/resources/${article.slug}`}>
      <img src={article.photo} alt="" />
      <div>
        <small>{article.tag}</small>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
        <span>Read article →</span>
      </div>
    </a>
  )
}

export function Resources() {
  return (
    <>
      <PageHero photo={hero} crumb="Resources" title="Resources" text="Short, practical guides on accounting, tax and finance controls." />
      <section>
        <div className="wrap">
          <div className="grid">{articles.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>
      </section>
      <FormSection />
    </>
  )
}

export function Article({ article }) {
  return (
    <>
      <PageHero photo={article.photo} crumb={<><a href="#/resources">Resources</a> / {article.tag}</>} title={article.title} text={article.summary} />
      <section>
        <article className="wrap narrow prose">
          {article.sections.map(([title, text]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
          <p className="note">General information only, not professional advice. Check current law before acting.</p>
          <a href="#/resources" className="btn outline">← All resources</a>
        </article>
      </section>
      <FormSection />
    </>
  )
}
