import { posts } from '@/content/posts'
import { site } from '@/content/site'

// Built once per deploy: the feed only changes when a post is added.
export const dynamic = 'force-static'

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** RFC 822 dates in Nairobi time, as RSS readers expect: "Mon, 30 Nov 2026 12:00:00 +0300". */
function rssDate(iso: string): string {
  const d = new Date(new Date(iso).getTime() + 3 * 3600_000)
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()]
  const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()]
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${day}, ${pad(d.getUTCDate())} ${month} ${d.getUTCFullYear()} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} +0300`
}

export function GET() {
  const items = posts
    .map((post) => {
      const link = `${site.url}/writing/${post.slug}`
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${rssDate(post.published)}</pubDate>
      <description>${escape(post.summary)}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)} · Writing</title>
    <link>${site.url}/writing</link>
    <atom:link href="${site.url}/writing/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Practical write-ups on data platforms, Airflow, Kubernetes and PostGIS.</description>
    <language>en</language>
    <lastBuildDate>${rssDate(posts[0].published)}</lastBuildDate>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
