import type { Metadata } from 'next'
import { site } from '@/content/site'

/**
 * Title, description, canonical URL and link-preview card for one page.
 * Next replaces the layout's openGraph object per page instead of merging it, so the image is set here every time.
 */
export function pageMetadata({
  title,
  shareTitle = title,
  description,
  shareDescription = description,
  path,
  type = 'website',
  published,
}: {
  title?: string
  shareTitle?: string
  description: string
  shareDescription?: string
  path: string
  type?: 'website' | 'article'
  published?: string
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: shareTitle ?? `${site.name} · ${site.title}, Nairobi`,
      description: shareDescription,
      url: path,
      images: site.ogImage,
      ...(published ? { publishedTime: published } : {}),
    },
  }
}
