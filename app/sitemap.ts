import type { MetadataRoute } from 'next'
import { posts } from '@/content/posts'
import { site } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = posts[0].published.slice(0, 10)
  return [
    { url: `${site.url}/`, lastModified: newest },
    { url: `${site.url}/writing`, lastModified: newest },
    ...posts.map((post) => ({ url: `${site.url}/writing/${post.slug}`, lastModified: post.published.slice(0, 10) })),
  ]
}
