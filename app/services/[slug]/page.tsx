import type { Metadata } from 'next'
import Image from 'next/image'
import { NewTabLink as Link } from '@/components/new-tab-link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { Breadcrumbs, FaqList, JsonLd, PortfolioGrid, WhatsAppLink } from '@/components/site-chrome'
import { services, siteUrl } from '@/lib/site-data'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return { title: 'Service not found' }
  return {
    title: `${service.title} Services`,
    description: service.description,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} | Digital Weavix`, description: service.description, type: 'website' },
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()

  const related = services.filter((item) => item.category === service.category && item.slug !== service.slug).slice(0, 3)
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { '@type': 'Organization', name: 'Digital Weavix', url: siteUrl },
        url: `${siteUrl}/services/${service.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
      },
    ],
  }

  return (
    <main>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: service.title, href: `/services/${service.slug}` }]} />
      <JsonLd data={pageSchema} />
      <section className="service-hero wrap">
        <div className="service-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{service.category.toUpperCase()} <span className="eyebrow-divider">/</span> DIGITAL WEAVIX</p>
          <h1>{service.title}<span className="hero-period">.</span></h1>
          <p className="lead">{service.summary}</p>
          <p className="service-intro">{service.intro}</p>
          <div className="hero-actions"><WhatsAppLink>Let&apos;s talk about {service.title}</WhatsAppLink><a className="text-link" href="#how-we-work">How we work <ArrowRight size={16} aria-hidden="true" /></a></div>
          <p className="keyword-note"><span>SEARCH FOCUS</span> {service.primaryKeyword}</p>
        </div>
        <div className="service-hero-image">
          <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 47vw" />
          <div className="image-note"><Sparkles size={16} aria-hidden="true" /><span>Made to work together</span></div>
          <span className="service-image-ornament" aria-hidden="true">DW</span>
        </div>
      </section>

      <section className="service-intent-band"><div className="wrap intent-inner"><span>THE POINT</span><p>Make the value clear. Make the next step obvious. Keep learning.</p><span className="intent-mark" aria-hidden="true">✳</span></div></section>

      <section className="section-block wrap service-deliverables" id="how-we-work">
        <div className="section-heading"><div><p className="eyebrow">WHAT WE FOCUS ON</p><h2>A useful plan, built around your reality.</h2></div><p>{service.intro}</p></div>
        <div className="deliverable-grid">{service.deliverables.map((item, index) => <article className="deliverable-card" key={item}><span>{String(index + 1).padStart(2, '0')}</span><div><Check size={17} aria-hidden="true" /><p>{item}</p></div></article>)}</div>
      </section>

      <section className="section-block service-gallery-section">
        <div className="wrap"><div className="section-heading"><div><p className="eyebrow">A FEEL FOR THE WORK</p><h2>Good ideas deserve good craft.</h2></div><p>These are illustrative creative concepts created for this website—not client case studies or claims of completed engagements. Real work and results should be added with permission.</p></div><PortfolioGrid compact /></div>
      </section>

      <section className="service-approach wrap">
        <div className="approach-intro"><p className="eyebrow">OUR WORKING RHYTHM</p><h2>Clarity first.<br /><span>Momentum second.</span></h2><p>We keep the process direct: get close to the goal, agree the work and learn from what happens.</p></div>
        <ol className="approach-steps"><li><span>01</span><div><h3>Understand the brief</h3><p>We learn your audience, offer, existing data and constraints before we prescribe a channel or deliverable.</p></div></li><li><span>02</span><div><h3>Make a focused plan</h3><p>We set priorities, owners and measures so the work stays connected to the outcome you care about.</p></div></li><li><span>03</span><div><h3>Improve with evidence</h3><p>We review the signal, share what we learned and decide the next move together—without hiding behind jargon.</p></div></li></ol>
      </section>

      <section className="faq-section wrap">
        <div className="faq-intro"><p className="eyebrow">GOOD QUESTIONS</p><h2>Before we get started.</h2><p>Not seeing your question? A quick conversation is a good place to begin.</p><WhatsAppLink>Ask us directly</WhatsAppLink></div>
        <FaqList items={service.faqs} />
      </section>

      {related.length > 0 && <section className="related-section wrap"><div className="section-heading"><div><p className="eyebrow">RELATED SERVICES</p><h2>Connected work, when you need it.</h2></div><Link className="text-link" href="/services">All services <ArrowRight size={16} aria-hidden="true" /></Link></div><div className="related-links">{related.map((item) => <Link href={`/services/${item.slug}`} key={item.slug}><span>{item.title}</span><ArrowRight size={16} aria-hidden="true" /></Link>)}</div></section>}

      <section className="cta-band wrap"><div><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2>Tell us what you&apos;re trying to change.</h2></div><WhatsAppLink>Start a WhatsApp chat</WhatsAppLink></section>
    </main>
  )
}
