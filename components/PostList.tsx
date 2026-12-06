import Link from 'next/link'
import { formatDate, type Post } from '@/content/posts'

/** One row per post: date and length in the margin, title and summary beside it. */
export function PostCard({ post, arrow = false, style }: { post: Post; arrow?: boolean; style?: React.CSSProperties }) {
  return (
    <Link className="post" href={`/writing/${post.slug}`} style={style}>
      <p className="mono">
        {formatDate(post.published)} · {post.minutes} min
      </p>
      <div>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
      </div>
      {arrow && (
        <span className="arrow" aria-hidden="true">
          →
        </span>
      )}
    </Link>
  )
}

export function PostList({ posts, arrows = false }: { posts: Post[]; arrows?: boolean }) {
  return (
    <div className="posts">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} arrow={arrows} />
      ))}
    </div>
  )
}
