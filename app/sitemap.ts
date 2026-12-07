import type { MetadataRoute } from 'next'
import { attrazioni } from '../data/attrazioni'
import { BASE_URL } from '../lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const oggi = new Date()
  return [
    { url: `${BASE_URL}/`, lastModified: oggi, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/toro-meccanico`, lastModified: oggi, changeFrequency: 'weekly', priority: 1 },
    ...attrazioni.map((a) => ({
      url: `${BASE_URL}/noleggio/${a.slug}`,
      lastModified: oggi,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
