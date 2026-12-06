// The writing index. Each post's body lives in content/writing/<slug>.mdx.
// Add a post: write the .mdx file, then add its entry here (newest first).

export type Post = {
  slug: string
  title: string
  /** Shown under the title on the article page. */
  dek: string
  /** Shown in lists, the RSS feed and link previews. */
  summary: string
  /** Search-engine description. */
  description: string
  topic: string
  /** ISO 8601 with time zone, so the RSS order is exact. */
  published: string
  minutes: number
  code?: string
}

export const posts: Post[] = [
  {
    slug: 'idempotent-loads-quality-gate',
    title: 'Loads you can re-run, and a quality gate that fails fast',
    dek: 'Two things I want from every pipeline: running any step twice changes nothing, and bad data never gets past the first layer. Here’s how my earthquake platform gets both, in about 100 lines of SQL and Python.',
    summary:
      'Keep the raw feed, upsert only newer revisions, stop bad batches before Silver, and swap Gold in one transaction. Every step safe to run twice.',
    description:
      "Idempotent data loads in PostgreSQL and Airflow: keep the raw feed, upsert only newer revisions, stop bad batches with a quality gate that doesn't retry, and swap Gold in one transaction.",
    topic: 'Data engineering',
    published: '2026-11-30T12:00:00+03:00',
    minutes: 8,
    code: 'https://github.com/Ambuso/rift-quake-platform',
  },
  {
    slug: 'airflow-3-kubernetes-argo-cd',
    title: 'Airflow 3 on Kubernetes, deployed by Argo CD',
    dek: 'How my earthquake platform is set up so that every deploy is one reviewed commit and every rollback is a git revert. All the manifests are in the repo.',
    summary:
      'An app of apps, the official chart with values from your repo, images pinned by digest, and the settings that change when Argo CD applies the chart instead of Helm.',
    description:
      'How to run Airflow 3 on Kubernetes with Argo CD: an app of apps, the official Helm chart with values from your repo, images pinned by digest, and the settings that change when Argo CD applies the chart.',
    topic: 'Platform',
    published: '2026-11-30T11:00:00+03:00',
    minutes: 10,
    code: 'https://github.com/Ambuso/rift-quake-platform',
  },
]

/** Oldest first is reading order: the second post follows on from the first. */
export const readingOrder = [...posts].sort((a, b) => a.published.localeCompare(b.published))

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

/** "30 Nov 2026", fixed to Nairobi time so the server and every reader agree. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(iso))
}
