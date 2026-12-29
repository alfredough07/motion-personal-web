import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'
import { projects } from './data'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: WEBSITE_URL },
    ...projects.map(({ id }) => ({ url: `${WEBSITE_URL}/work/${id}` })),
  ]
}
