import type { Metadata } from 'next'
import { NewTabLink as Link } from '@/components/new-tab-link'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import { Breadcrumbs, FaqList, JsonLd, PortfolioGrid, WhatsAppLink } from '@/components/site-chrome'
import { broadKeywordClusters, siteUrl } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Search Opportunity Map',
  description: 'A transparent, broad-market review of agency search themes and keyword opportunities for Digital Weavix—without invented rankings or keyword metrics.',
  alternates: { canonical: '/opportunities' },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Digital Weavix search opportunity map',
  description: 'A category-level search opportunity map for a new digital marketing brand.',
  author: { '@type': 'Organization', name: 'Digital Weavix', url: siteUrl },
  publisher: { '@type': 'Organization', name: 'Digital Weavix', url: siteUrl },
  mainEntityOfPage: `${siteUrl}/opportunities`,
}

export default function OpportunitiesPage() {
  return (
    <main>
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Search opportunities', href: '/opportunities' }]} />
      <JsonLd data={schema} />
      <section className="opportunity-hero wrap">
        <p className="eyebrow"><Search size={15} aria-hidden="true" /> SEARCH OPPORTUNITY MAP</p>
        <h1>Build visibility where <span>search is going.</span></h1>
        <p className="lead">A starting-point keyword and content map for Digital Weavix—built for a new brand, with no borrowed rankings or made-up traffic numbers.</p>
        <div className="research-disclaimer"><Sparkles size={20} aria-hidden="true" /><p><strong>Scope note:</strong> This is a broad category-level scan of public agency search themes and service language. Digital Weavix has no supplied domain yet, so this is not a crawl, verified competitor-by-competitor content gap, search-volume report or local-market audit.</p></div>
      </section>

      <section className="section-block wrap">
        <div className="section-heading"><div><p className="eyebrow">WHAT THE SAMPLE SUGGESTS</p><h2>Room to be more specific.</h2></div><p>In the agency examples surfaced during research, traditional SEO, paid media and social services were easy to find. GEO, AEO and AI search also appear in newer positioning, but language and scope are still inconsistent across the category.</p></div>
        <div className="gap-grid">
          <article className="gap-card"><span>01</span><h3>Connect the service dots</h3><p>Many agency menus present channels as separate items. Digital Weavix can explain how search, media and landing-page work support one customer journey—with a clear page for each real service.</p></article>
          <article className="gap-card"><span>02</span><h3>Explain AI search plainly</h3><p>GEO, AEO and AI search optimization are often used loosely. Define what each service does, where they overlap and what can’t be promised; pair new terminology with familiar search language.</p></article>
          <article className="gap-card"><span>03</span><h3>Earn trust with evidence</h3><p>Use real project context, methodology, named experts and permissioned outcomes when available. Do not launch with invented client logos, rankings or performance claims.</p></article>
          <article className="gap-card"><span>04</span><h3>Make location content real</h3><p>Choose a primary market before targeting city terms. Create local pages only for places the team actually serves and can support with useful, accurate local detail.</p></article>
        </div>
      </section>

      <section className="section-block keyword-section">
        <div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">INITIAL KEYWORD CLUSTERS</p><h2>Match one clear page to one clear intent.</h2></div><p>These are topic directions and example queries, not promised rankings or measured search volumes. Confirm geography, competition and Search Console data before prioritising.</p></div>
          <div className="keyword-table-wrap">
            <table className="keyword-table">
              <thead><tr><th scope="col">Cluster</th><th scope="col">Search intent</th><th scope="col">Example queries</th><th scope="col">Start here</th></tr></thead>
              <tbody>{broadKeywordClusters.map((cluster) => <tr key={cluster.name}><th scope="row">{cluster.name}</th><td>{cluster.intent}</td><td>{cluster.examples.join(' · ')}</td><td><Link href={cluster.recommendedPage}>View page <ArrowRight size={14} aria-hidden="true" /></Link></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-block wrap portfolio-section">
        <div className="section-heading"><div><p className="eyebrow">ILLUSTRATIVE CREATIVE WORK</p><h2>Strategy deserves good craft.</h2></div><p>Concept imagery only—not client case studies, commissioned work or outcome claims.</p></div>
        <PortfolioGrid compact />
      </section>

      <section className="section-block wrap">
        <div className="roadmap-card">
          <div><p className="eyebrow">A PRACTICAL FIRST PASS</p><h2>Measure before you multiply.</h2><p>Once a domain and target market are live, the next pass should compare the actual search results and competitor pages, inspect Search Console and analytics, then refine priorities by intent, proof and business fit.</p></div>
          <ol className="roadmap-list"><li><span>01</span><p>Confirm domain, audience and service geography.</p></li><li><span>02</span><p>Benchmark real competitors and query-level page coverage.</p></li><li><span>03</span><p>Improve the highest-intent pages, then learn from real data.</p></li></ol>
        </div>
      </section>
      <section className="faq-section wrap">
        <div className="faq-intro"><p className="eyebrow">ABOUT THIS REVIEW</p><h2>Questions worth asking.</h2><p>This scan is a starting hypothesis for a brand with no live site yet.</p><WhatsAppLink>Discuss the next step</WhatsAppLink></div>
        <FaqList items={[
          { question: 'Is this a verified competitor keyword-gap report?', answer: 'No. Without a live Digital Weavix domain and target market, this is a broad category-level opportunity scan, not a crawl or query-by-query competitor comparison.' },
          { question: 'Are these keywords backed by search-volume data?', answer: 'No. They are example query themes based on service and search intent. Validate demand, local relevance and competition with Search Console and keyword research after launch.' },
          { question: 'Can you guarantee these pages will outrank competitors?', answer: 'No. Search visibility depends on relevance, quality, authority, technical health and evolving search systems. These pages provide a useful foundation, not a ranking guarantee.' },
        ]} />
      </section>
      <section className="cta-band wrap"><div><p className="eyebrow">READY TO MAKE IT YOURS?</p><h2>Let&apos;s turn the map into a plan.</h2></div><WhatsAppLink>Talk through your goals</WhatsAppLink></section>
    </main>
  )
}
