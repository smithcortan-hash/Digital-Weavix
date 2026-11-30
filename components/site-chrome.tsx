import Image from 'next/image'
import { NewTabLink as Link } from '@/components/new-tab-link'
import { ArrowUpRight, ChevronDown, Menu, MessageCircle } from 'lucide-react'
import { portfolioConcepts, services, siteUrl } from '@/lib/site-data'

export function WhatsAppLink({ className = '', children = 'Talk to us on WhatsApp' }: { className?: string; children?: React.ReactNode }) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '')
  const message = encodeURIComponent('Hi Digital Weavix, I would like to talk about growing my brand.')
  const href = number ? `https://wa.me/${number}?text=${message}` : `https://wa.me/?text=${message}`

  return (
    <a className={`whatsapp-link ${className}`} href={href} target="_blank" rel="noreferrer" aria-label="Start a WhatsApp conversation with Digital Weavix">
      <MessageCircle aria-hidden="true" size={18} />
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  )
}

function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Digital Weavix home">
      <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>digital<span className="wordmark-light">weavix</span></span>
    </Link>
  )
}

const serviceNavigationGroups = [
  {
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    links: [
      { title: 'Meta Ads', slug: 'meta-ads' },
      { title: 'Google Ads', slug: 'google-ads' },
      { title: 'SEO', slug: 'seo' },
      { title: 'SMO', slug: 'smo' },
      { title: 'Website Audit', slug: 'website-audit' },
    ],
  },
  {
    title: 'Meta Ads',
    slug: 'meta-ads',
    links: [
      { title: 'Facebook Ads', slug: 'facebook-ads' },
      { title: 'Instagram Ads', slug: 'instagram-ads' },
      { title: 'LinkedIn Ads', slug: 'linkedin-ads' },
    ],
  },
  {
    title: 'SEO',
    slug: 'seo',
    links: [
      { title: 'Programmatic SEO', slug: 'programmatic-seo' },
      { title: 'E-commerce SEO', slug: 'ecommerce-seo' },
      { title: 'Technical SEO', slug: 'technical-seo' },
      { title: 'AI Search Optimization', slug: 'ai-search-optimization' },
      { title: 'Local SEO AI', slug: 'local-seo-ai' },
      { title: 'Generative Engine Optimization (GEO)', slug: 'geo' },
      { title: 'Answer Engine Optimization (AEO)', slug: 'aeo' },
      { title: 'Landing Page Optimization', slug: 'landing-page-optimization' },
    ],
  },
  {
    title: 'Brand Strategy & Identity',
    slug: 'brand-strategy',
    links: [],
  },
] as const

function ServiceNavigationGroups() {
  return (
    <div className="service-navigation-groups">
      {serviceNavigationGroups.map((group) => (
        <section className="service-navigation-group" key={group.slug}>
          <h2><Link href={`/services/${group.slug}`}>{group.title}<ArrowUpRight size={13} aria-hidden="true" /></Link></h2>
          {group.links.length > 0 && (
            <ul>
              {group.links.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  )
}

function ServiceMenuPanel() {
  return (
    <div className="service-menu-panel">
      <div className="service-menu-top"><span>Explore by service</span><Link href="/services">View all services <ArrowRightIcon /></Link></div>
      <ServiceNavigationGroups />
    </div>
  )
}

function ArrowRightIcon() {
  return <ArrowUpRight size={14} aria-hidden="true" />
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <details className="nav-dropdown">
            <summary>Services <ChevronDown size={14} aria-hidden="true" /></summary>
            <ServiceMenuPanel />
          </details>
          <a href="/#approach">Our approach</a>
          <a href="/#work">Portfolio concepts</a>
          <Link href="/opportunities">Search opportunities</Link>
        </nav>
        <WhatsAppLink className="header-cta"><span className="cta-label">Let&apos;s talk</span></WhatsAppLink>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu"><Menu size={22} aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            <details className="mobile-services-dropdown">
              <summary>Services <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="mobile-service-panel">
                <Link className="mobile-all-services" href="/services">All services <ArrowUpRight size={14} aria-hidden="true" /></Link>
                <ServiceNavigationGroups />
              </div>
            </details>
            <a href="/#approach">Our approach</a>
            <a href="/#work">Portfolio concepts</a>
            <Link href="/opportunities">Search opportunities</Link>
            <WhatsAppLink>Chat on WhatsApp</WhatsAppLink>
          </nav>
        </details>
      </div>
    </header>
  )
}

export function SiteFooter() {
  const footerServices = services.filter((service) => ['brand-strategy', 'seo', 'google-ads', 'meta-ads', 'geo', 'ecommerce-seo', 'landing-page-optimization'].includes(service.slug))

  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-intro">
          <Wordmark />
          <p>Make your brand easier to find, easier to trust and easier to choose.</p>
          <WhatsAppLink className="footer-cta">Start a conversation</WhatsAppLink>
        </div>
        <div className="footer-links">
          <div>
            <h2>Explore</h2>
            <Link href="/services">All services</Link>
            <Link href="/opportunities">Search opportunities</Link>
            <a href="/#work">Portfolio concepts</a>
          </div>
          <div>
            <h2>Services</h2>
            {footerServices.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Digital Weavix</span>
        <span>Human strategy. Thoughtful growth. No magic-rank promises.</span>
        <Link href="/">Back to top <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </div>
    </footer>
  )
}

export function PortfolioGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`portfolio-grid${compact ? ' portfolio-grid-compact' : ''}`}>
      {portfolioConcepts.map((concept, index) => (
        <article className={`portfolio-card portfolio-card-${index + 1}`} key={concept.title}>
          <div className="portfolio-image">
            <Image src={concept.image} alt={concept.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            <span className="concept-label">Illustrative concept</span>
          </div>
          <div className="portfolio-copy"><span>{concept.discipline}</span><h3>{concept.title}</h3></div>
        </article>
      ))}
    </div>
  )
}

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details className="faq-item" key={item.question} open={index === 0}>
          <summary><span>{item.question}</span><span className="faq-plus" aria-hidden="true">+</span></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${siteUrl}${item.href}` })),
  }

  return (
    <>
      <nav className="breadcrumbs wrap" aria-label="Breadcrumb">
        {items.map((item, index) => <span key={item.href}>{index > 0 && <span className="breadcrumb-separator" aria-hidden="true">/</span>}{index === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.href}>{item.name}</Link>}</span>)}
      </nav>
      <JsonLd data={data} />
    </>
  )
}
