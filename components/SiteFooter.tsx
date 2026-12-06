import Link from 'next/link'
import { site } from '@/content/site'

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-block">
          <div className="fb fb-who">
            <Link className="fb-name" href="/">
              {site.name}
            </Link>
            <p>
              {site.title} · {site.place}
            </p>
          </div>
          <div className="fb">
            <p className="fb-l">Email</p>
            <a className="fb-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <div className="fb">
            <p className="fb-l">Elsewhere</p>
            <p className="fb-links">
              <a href={site.github} target="_blank" rel="noopener">
                GitHub
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a href={site.cv} target="_blank" rel="noopener">
                CV
              </a>
              <Link href="/writing">Writing</Link>
              <a href="/writing/feed.xml">RSS</a>
            </p>
          </div>
          <a className="fb fb-top" href="#top">
            Top <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="foot-note">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <p>Set in Newsreader and IBM Plex Mono. Built with Next.js and TypeScript.</p>
        </div>
      </div>
    </footer>
  )
}
