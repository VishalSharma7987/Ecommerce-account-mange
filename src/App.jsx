import { useEffect } from 'react'
import { useRoute } from './router.js'
import { brand, articles } from './data/site.js'
import { services, expertise } from './data/services.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import { Services, ServiceDetail, Industries, Expertise } from './pages/Services.jsx'
import { Resources, Article } from './pages/Resources.jsx'
import Contact from './pages/Contact.jsx'
import { Tools, ToolPage } from './pages/Tools.jsx'
import FloatingWidgets from './components/FloatingWidgets.jsx'
import { toolList } from './data/tools.js'

function resolve([page, slug]) {
  if (!page) return [null, <Home />]
  if (page === 'about') return ['About us', <About />]
  if (page === 'contact') return ['Contact', <Contact />]
  if (page === 'industries') return ['Industries', <Industries />]
  if (page === 'services') {
    const service = services.find((s) => s.slug === slug)
    return service ? [service.title, <ServiceDetail key={slug} service={service} />] : ['Services', <Services />]
  }
  if (page === 'expertise') {
    const item = expertise.find((e) => e.slug === slug)
    if (item) return [item.title, <Expertise key={slug} item={item} />]
  }
  if (page === 'tools') {
    const tool = toolList.find((t) => t.slug === slug)
    return tool ? [tool.title, <ToolPage key={slug} tool={tool} />] : ['Tools', <Tools />]
  }
  if (page === 'resources') {
    const article = articles.find((a) => a.slug === slug)
    return article ? [article.title, <Article article={article} />] : ['Resources', <Resources />]
  }
  return [null, <Home />]
}

export default function App() {
  const route = useRoute()
  const [title, page] = resolve(route)

  useEffect(() => {
    document.title = title ? `${title} | ${brand.name}` : `${brand.name} | Finance and Accounting Partner`
  }, [title])

  return (
    <>
      <Header path={route.join('/')} />
      <main>{page}</main>
      <Footer />
      <FloatingWidgets />
    </>
  )
}
