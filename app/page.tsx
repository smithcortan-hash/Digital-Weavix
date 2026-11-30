import Image from 'next/image'
import { NewTabLink as Link } from '@/components/new-tab-link'
import { ArrowRight, ArrowUpRight, Compass, Search, Sparkles } from 'lucide-react'
import { FaqList, JsonLd, PortfolioGrid, WhatsAppLink } from '@/components/site-chrome'
import { services, siteUrl } from '@/lib/site-data'

const homeFaqs = [
  { question: 'What kind of businesses does Digital Weavix work with?', answer: 'We work with teams that want a clearer brand and a more considered digital growth plan. A first conversation helps us understand the audience, goals and practical scope.' },
  { question: 'Can I work with Digital Weavix on just one service?', answer: 'Yes. Start with the problem you need to solve. We can scope a focused service or connect work across channels when there is a clear reason to do so.' },
  { question: 'Do you guarantee Google rankings or AI citations?', answer: 'No. Search rankings and AI answers are controlled by third-party platforms. We focus on sound strategy, useful content, technical quality and transparent reporting.' },
]

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'Digital Weavix',
      url: siteUrl,
      description: 'Branding and digital marketing agency offering paid media, SEO, social media and AI search optimization.',
      serviceType: services.map((service) => service.title),
    },
    {
      '@type': 'FAQPage',
      mainEntity: homeFaqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
  ],
}

const featuredServices = ['brand-strategy', 'digital-marketing', 'google-ads', 'meta-ads', 'seo', 'programmatic-seo', 'ai-search-optimization', 'ecommerce-seo', 'technical-seo', 'local-seo-ai', 'landing-page-optimization', 'website-audit', 'smo', 'geo', 'aeo', 'facebook-ads', 'instagram-ads', 'linkedin-ads'].map((slug) => services.find((service) => service.slug === slug)!)

export default function HomePage() {
  return (
    <main>
      <JsonLd data={organizationSchema} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> BRANDING × DIGITAL GROWTH</p>
            <h1>Be the brand<br />people <span>find & choose.</span></h1>
            <p className="lead">Digital Weavix brings smart strategy, thoughtful creative and measurable marketing together—so your next stage of growth feels a little less guesswork.</p>
            <div className="hero-actions"><WhatsAppLink>Tell us what you&apos;re building</WhatsAppLink><Link className="text-link" href="/services">Explore our services <ArrowRight size={16} aria-hidden="true" /></Link></div>
            <p className="hero-note"><span aria-hidden="true">✓</span> Clear thinking. Real work. No magic-rank promises.</p>
          </div>
          <div className="hero-visual">
            <div className="hero-image"><Image src="/images/dw-hero.png" alt="Illustrative creative studio desk with campaign planning and search analytics" fill priority sizes="(max-width: 760px) 100vw, 48vw" /></div>
            <div className="hero-sticker">MAKE<br />GOOD<br />THINGS<br />GROW</div>
            <div className="hero-caption"><small>THE DIGITAL WEAVIX WAY</small><strong>Strategy with a pulse.</strong></div>
            <span className="hero-corner-mark" aria-hidden="true">dw</span>
          </div>
        </div>
      </section>

      <section className="proof-strip" aria-label="How we work">
        <div className="wrap proof-inner"><span>A partner for your next chapter.</span><div className="proof-items"><span><i /> Human-led strategy</span><span><i /> Joined-up channels</span><span><i /> Honest measurement</span></div></div>
      </section>

      <section className="section-block wrap" id="services">
        <div className="section-heading"><div><p className="eyebrow">THE RIGHT WORK, NOT MORE NOISE</p><h2>One clear thread<br />through every channel.</h2></div><p>From brand discovery to the moment someone says yes, we help your marketing feel connected. Pick a starting point—or let&apos;s find it together.</p></div>
        <div className="service-grid">{featuredServices.map((service, index) => <Link className="service-tile" href={`/services/${service.slug}`} key={service.slug}><div className="service-tile-top"><span>{service.category}</span><span><ArrowUpRight size={14} aria-hidden="true" /></span></div><h3>{service.title}</h3><p>{service.summary}</p></Link>)}</div>
        <div className="all-services-link"><Link className="text-link" href="/services">See all 17 services <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </section>

      <section className="dark-panel">
        <div className="wrap dark-panel-grid">
          <div className="dark-panel-copy"><p className="eyebrow">THE SEARCH LANDSCAPE IS WIDENING</p><h2>From Google results to <span>AI answers.</span></h2><p>People discover brands through classic search, social platforms and increasingly answer-led experiences. We build the clear, useful foundations that help your business show up consistently—without pretending anyone can control the algorithm.</p><Link className="text-link" href="/opportunities">See the search opportunity map <ArrowRight size={16} aria-hidden="true" /></Link></div>
          <div className="signal-list"><Link className="signal-item" href="/services/seo"><span>01</span><div><h3>Search engine optimization</h3><p>Useful pages. Sound technical foundations. Clear intent.</p></div><ArrowUpRight className="signal-arrow" size={17} aria-hidden="true" /></Link><Link className="signal-item" href="/services/geo"><span>02</span><div><h3>Generative Engine Optimization</h3><p>Make your expertise easier to understand and reference.</p></div><ArrowUpRight className="signal-arrow" size={17} aria-hidden="true" /></Link><Link className="signal-item" href="/services/aeo"><span>03</span><div><h3>Answer Engine Optimization</h3><p>Direct answers that help real people make progress.</p></div><ArrowUpRight className="signal-arrow" size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="section-block wrap portfolio-section" id="work">
        <div className="section-heading"><div><p className="eyebrow">A LITTLE CREATIVE ENERGY</p><h2>Good strategy should<br />look like something.</h2></div><p>A few visual directions to show our point of view across product, retail and B2B. These generated images are illustrative concepts—not client work or performance claims.</p></div>
        <PortfolioGrid />
        <p className="disclaimer-note">Concept imagery is illustrative. We&apos;ll add verified client work and permissioned results as the portfolio grows.</p>
      </section>

      <section className="approach-section" id="approach">
        <div className="wrap approach-grid">
          <div className="approach-intro"><p className="eyebrow">A GOOD WAY TO WORK</p><h2>Thoughtful by design.<br /><span>Practical by default.</span></h2><p>No bloated process, no mystery dashboards. We get close to the real challenge and make the next move clear.</p></div>
          <ol className="approach-steps"><li><span>01</span><div><h3>Listen for the real problem</h3><p>We start with your customers, offer, market and what you have already tried.</p></div></li><li><span>02</span><div><h3>Choose the work that matters</h3><p>We build a focused plan across brand, search, ads and conversion—not a kitchen-sink retainer.</p></div></li><li><span>03</span><div><h3>Learn, share, improve</h3><p>We track meaningful signals, explain what changed and decide the next step together.</p></div></li></ol>
        </div>
      </section>

      <section className="section-block wrap">
        <div className="section-heading"><div><p className="eyebrow">A THOUGHTFUL FIRST STEP</p><h2>Don&apos;t buy a bigger list.<br />Find the right opportunity.</h2></div><p>Our broad launch-stage search review maps where agency buyers are looking and where the category can say something more useful. It is a starting hypothesis, not a substitute for a live domain audit.</p></div>
        <div className="signal-list light-signals"><Link className="signal-item" href="/opportunities"><span><Search size={17} aria-hidden="true" /></span><div><h3>Service-by-service search intent</h3><p>Specific landing pages for each real service and customer need.</p></div><ArrowUpRight className="signal-arrow" size={17} aria-hidden="true" /></Link><Link className="signal-item" href="/opportunities"><span><Compass size={17} aria-hidden="true" /></span><div><h3>AI search, explained without hype</h3><p>Clear GEO and AEO definitions, evidence and realistic expectations.</p></div><ArrowUpRight className="signal-arrow" size={17} aria-hidden="true" /></Link><Link className="signal-item" href="/opportunities"><span><Sparkles size={17} aria-hidden="true" /></span><div><h3>Proof before big promises</h3><p>Earn trust with transparent work, real expertise and honest reporting.</p></div><ArrowUpRight className="signal-arrow" size={17} aria-hidden="true" /></Link></div>
      </section>

      <section className="faq-section wrap">
        <div className="faq-intro"><p className="eyebrow">A FEW THINGS PEOPLE ASK</p><h2>Good work starts with good questions.</h2><p>Get the straight answer before we talk about a plan.</p><WhatsAppLink>Ask us on WhatsApp</WhatsAppLink></div>
        <FaqList items={homeFaqs} />
      </section>

      <section className="cta-band wrap"><div><p className="eyebrow">NO FORM. NO PRESSURE.</p><h2>Tell us what you want to make happen.</h2></div><WhatsAppLink>Start a WhatsApp conversation</WhatsAppLink></section>
    </main>
  )
}
