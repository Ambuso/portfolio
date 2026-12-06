import Link from 'next/link'

export const metadata = {
  title: 'Page not found',
  description: "This page doesn't exist.",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <section className="lost wrap">
      <p className="eyebrow">Error 404</p>
      <h1>This page isn’t on the map.</h1>
      <p>
        The link may be old, or mistyped. Try the <Link href="/">home page</Link> or the{' '}
        <Link href="/writing">writing</Link>.
      </p>
    </section>
  )
}
