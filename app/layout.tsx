import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteFooter, SiteHeader, JsonLd } from '@/components/site-chrome'
import { siteUrl } from '@/lib/site-data'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || siteUrl),
  title: {
    default: 'Digital Weavix | Branding, Marketing & Search Growth',
    template: '%s | Digital Weavix',
  },
  description: 'Digital Weavix brings branding, digital marketing, paid media, SEO and AI search optimization together to help ambitious businesses grow with clarity.',
  applicationName: 'Digital Weavix',
  keywords: ['digital marketing', 'branding', 'SEO', 'paid media', 'AI search optimization', 'GEO', 'AEO'],
  openGraph: {
    type: 'website',
    locale: 'en',
    siteName: 'Digital Weavix',
    title: 'Digital Weavix | Branding, Marketing & Search Growth',
    description: 'Human-led strategy for brands ready to be found, trusted and chosen.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Weavix | Branding, Marketing & Search Growth',
    description: 'Human-led strategy for brands ready to be found, trusted and chosen.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0b100d',
  width: 'device-width',
  initialScale: 1,
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Digital Weavix',
  url: siteUrl,
  description: 'Branding and digital marketing agency offering paid media, SEO, social media and AI search optimization.',
  knowsAbout: ['Digital marketing', 'SEO', 'Google Ads', 'Meta Ads', 'Generative Engine Optimization', 'Answer Engine Optimization'],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={organizationSchema} />
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
