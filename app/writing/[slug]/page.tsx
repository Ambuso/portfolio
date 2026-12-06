import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { PostCard } from '@/components/PostList'
import { formatDate, getPost, posts, readingOrder } from '@/content/posts'
import { site } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ slug: string }> }

// Only the posts listed in content/posts.ts exist; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) return {}
  return pageMetadata({
    title: post.title,
    description: post.description,
    shareDescription: post.summary,
    path: `/writing/${post.slug}`,
    type: 'article',
    published: post.published,
  })
}

export default async function Article({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const { default: Body } = await import(`@/content/writing/${slug}.mdx`)

  // Posts read as a series: the older one points forward, the newer one points back.
  const index = readingOrder.findIndex((p) => p.slug === slug)
  const next = readingOrder[index + 1]
  const previous = readingOrder[index - 1]
  const neighbour = next ? { label: 'Next', post: next } : previous ? { label: 'Previous', post: previous } : null
  const day = post.published.slice(0, 10)

  return (
    <article className="article">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: post.title,
          datePublished: day,
          author: { '@type': 'Person', name: site.name, url: `${site.url}/` },
          mainEntityOfPage: `${site.url}/writing/${post.slug}`,
        }}
      />
      <header className="article-head">
        <p className="eyebrow">
          <Link href="/writing" style={{ textDecoration: 'none' }}>
            Writing
          </Link>{' '}
          · {post.topic}
        </p>
        <h1>{post.title}</h1>
        <p className="dek">{post.dek}</p>
        <p className="byline">
          <span>{site.name}</span>
          <time dateTime={day}>{formatDate(post.published)}</time>
          <span>{post.minutes} min read</span>
          {post.code && (
            <a href={post.code} target="_blank" rel="noopener">
              Code ↗
            </a>
          )}
        </p>
      </header>

      <div className="prose">
        <Body />
      </div>

      <footer className="article-foot">
        {neighbour && (
          <>
            <p className="mono">{neighbour.label}</p>
            <PostCard post={neighbour.post} arrow style={{ borderTop: '1px solid var(--line)' }} />
          </>
        )}
        <p className="muted">
          Questions or corrections? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </footer>
    </article>
  )
}
