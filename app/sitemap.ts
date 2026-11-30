import type { MetadataRoute } from 'next'
import { services, siteUrl } from '@/lib/site-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/services', '/opportunities']
  const staticPages = pages.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const,
    priority: path === '' ? 1 : 0.75,
  }))
  const servicePages = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))
  return [...staticPages, ...servicePages]
}
