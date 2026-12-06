import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Newsreader } from 'next/font/google'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { site } from '@/content/site'
import './globals.css'

// Self-hosted by Next at build time: no request to Google from the visitor's browser.
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
})

/** Runs before the first paint, so a saved theme never flashes the wrong colours. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.title}, Nairobi`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  alternates: {
    types: { 'application/rss+xml': [{ url: '/writing/feed.xml', title: `${site.name} · Writing` }] },
  },
  openGraph: { type: 'website', images: site.ogImage },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f2ea' },
    { media: '(prefers-color-scheme: dark)', color: '#161512' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The theme script may set data-theme before React loads, so this element can differ from the server's.
    <html lang="en" className={`${newsreader.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
