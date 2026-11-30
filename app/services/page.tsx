import type { Metadata } from 'next'
import { NewTabLink as Link } from '@/components/new-tab-link'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs, FaqList, JsonLd, PortfolioGrid, WhatsAppLink } from '@/components/site-chrome'
import { services } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Digital Marketing Services',
  description: 'Explore Digital Weavix services across paid media, SEO, AI search, conversion optimization and social media.',
  alternates: { canonical: '/services' },
}

const categories = ['Brand strategy', 'Paid media', 'Organic growth', 'AI search', 'Conversion', 'Social'] as const

export default function ServicesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Digital Weavix services',
    itemListElement: services.map((service, index) => ({ '@type': 'ListItem', position: index + 1, name: service.title, url: `/services/${service.slug}` })),
  }

  return (
    <main>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }]} />
      <JsonLd data={schema} />
      <section className="services-hero wrap">
        <p className="eyebrow">ONE CLEAR PLAN. THE RIGHT MIX OF WORK.</p>
        <h1>Services designed to <span>work together.</span></h1>
        <p className="lead">Choose the challenge you want to solve. We&apos;ll help you find the right starting point—without forcing every channel into the brief.</p>
        <WhatsAppLink>Tell us what you&apos;re working on</WhatsAppLink>
      </section>
      {categories.map((category) => {
        const items = services.filter((service) => service.category === category)
        return (
          <section className="service-category wrap" key={category}>
            <div className="service-category-heading"><div><p className="eyebrow">{category.toUpperCase()}</p><h2>{category === 'Brand strategy' ? 'Find your point of view.' : category === 'Paid media' ? 'Reach the right people.' : category === 'Organic growth' ? 'Build lasting discovery.' : category === 'AI search' ? 'Be understood in new search.' : category === 'Conversion' ? 'Make the next step easier.' : 'Show up with a point of view.'}</h2></div><span>{String(items.length).padStart(2, '0')} services</span></div>
            <div className="services-grid">{items.map((service) => <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}><span className="service-number">{String(services.indexOf(service) + 1).padStart(2, '0')}</span><h3>{service.title}</h3><p>{service.summary}</p><span className="card-link">Explore service <ArrowUpRight size={15} aria-hidden="true" /></span></Link>)}</div>
          </section>
        )
      })}
      <section className="section-block wrap portfolio-section">
        <div className="section-heading"><div><p className="eyebrow">ILLUSTRATIVE CREATIVE WORK</p><h2>Good thinking, made visible.</h2></div><p>These generated images are creative concepts only—not client case studies or performance claims.</p></div>
        <PortfolioGrid compact />
      </section>
      <section className="faq-section wrap">
        <div className="faq-intro"><p className="eyebrow">CHOOSING A STARTING POINT</p><h2>A few useful answers.</h2><p>Begin with the outcome you want, then choose the work that can move it.</p><WhatsAppLink>Ask us on WhatsApp</WhatsAppLink></div>
        <FaqList items={[
          { question: 'Do I need to use every Digital Weavix service?', answer: 'No. Choose only the work that fits your goals, audience and resources. We can start with one service and connect other channels when there is a clear reason.' },
          { question: 'Can I combine SEO, ads and landing-page work?', answer: 'Yes. A joined-up plan can connect those services, but we scope each part around the customer journey and agree what success means.' },
          { question: 'How do we decide which service to begin with?', answer: 'We start with a short conversation about your offer, audience and current challenge, then recommend a practical first step—not a pre-set package.' },
        ]} />
      </section>
      <section className="cta-band wrap"><div><p className="eyebrow">NOT SURE WHERE TO START?</p><h2>Start with the problem, not a package.</h2></div><WhatsAppLink>Talk to a strategist</WhatsAppLink></section>
    </main>
  )
}
