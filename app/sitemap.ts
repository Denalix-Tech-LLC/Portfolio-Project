import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://prasannakumar.denalixtech.com'

export default function sitemap(): MetadataRoute.Sitemap {
  // Single-page portfolio — the homepage is the only indexable URL.
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
