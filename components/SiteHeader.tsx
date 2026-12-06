'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { sections, site } from '@/content/site'
import { ThemeToggle } from './ThemeToggle'

/**
 * On the homepage the links jump to sections and underline the one in view.
 * On other pages they lead back to those sections, and Writing is marked as the current place.
 */
export function SiteHeader() {
  const pathname = usePathname()
  const onHome = pathname === '/'
  const inWriting = pathname.startsWith('/writing')
  const [menuOpen, setMenuOpen] = useState(false)
  const [inView, setInView] = useState<string | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  const href = (id: string) => {
    if (onHome) return `#${id}`
    return id === 'writing' ? '/writing' : `/#${id}`
  }
  const isActive = (id: string) => (onHome ? inView === id : id === 'writing' && inWriting)

  // Underline the section in view (homepage only).
  useEffect(() => {
    if (!onHome || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setInView(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const { id } of sections) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [onHome])

  // Escape closes the menu; widening the window past the mobile layout closes it too.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const wide = matchMedia('(min-width: 821px)')
    const onWide = (e: MediaQueryListEvent) => e.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [menuOpen])

  // Close the menu after any navigation.
  useEffect(() => setMenuOpen(false), [pathname])

  const links = sections.map(({ id, label }) => (
    <Link
      key={id}
      href={href(id)}
      className={isActive(id) ? 'active' : undefined}
      aria-current={!onHome && isActive(id) ? 'page' : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  ))

  return (
    <header className="top" id="top">
      <div className="top-inner">
        <Link className="name" href={onHome ? '#top' : '/'} aria-label={`${site.name}, ${onHome ? 'back to top' : 'home'}`}>
          {site.name}
        </Link>
        <nav className="top-links" aria-label={onHome ? 'Sections' : 'Site'}>
          {links}
        </nav>
        <div className="top-tools">
          <a href={site.cv} target="_blank" rel="noopener">
            CV
          </a>
          <ThemeToggle />
          <button
            ref={menuButton}
            className="text-btn menu-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <nav className="mobile-nav" id="mobile-nav" aria-label={onHome ? 'Sections' : 'Site'} hidden={!menuOpen}>
        {links}
      </nav>
    </header>
  )
}
