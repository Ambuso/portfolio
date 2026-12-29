import { PostList } from '@/components/PostList'
import { posts } from '@/content/posts'
import { pageMetadata } from '@/lib/metadata'

const description =
  'Practical write-ups on data platforms, Airflow, Kubernetes and PostGIS by Dismas Mike, a data and infrastructure engineer in Nairobi.'

export const metadata = pageMetadata({ title: 'Writing', shareTitle: 'Writing · Dismas Mike', description, path: '/writing' })

export default function WritingIndex() {
  return (
    <section className="article" style={{ maxWidth: 900 }}>
      <header className="article-head">
        <p className="eyebrow">Writing</p>
        <h1>Notes from building in production</h1>
        <p className="dek">
          Practical write-ups of things I’ve built, with the code. I write them so the next person, often me, doesn’t
          have to work it out again.
        </p>
        <p className="byline">
          <a href="/writing/feed.xml">RSS feed</a>
        </p>
      </header>
      <PostList posts={posts} arrows />
    </section>
  )
}
