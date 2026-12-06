'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

/** The theme follows the system until the visitor picks one; the choice is remembered. */
function currentTheme(): Theme {
  const chosen = document.documentElement.getAttribute('data-theme')
  if (chosen === 'light' || chosen === 'dark') return chosen
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeToggle() {
  // The visible word ("Dark" / "Light") comes from CSS, so it is right before this runs.
  // Only the screen-reader label needs the real theme, which the server can't know.
  const [label, setLabel] = useState('Switch theme')

  useEffect(() => {
    const sync = () => setLabel(`Switch to ${currentTheme() === 'dark' ? 'light' : 'dark'} theme`)
    sync()
    const dark = matchMedia('(prefers-color-scheme: dark)')
    dark.addEventListener('change', sync)
    return () => dark.removeEventListener('change', sync)
  }, [])

  function toggle() {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private mode: the switch still works for this visit.
    }
    setLabel(`Switch to ${next === 'dark' ? 'light' : 'dark'} theme`)
  }

  return (
    <button className="text-btn theme-btn" type="button" aria-label={label} onClick={toggle}>
      <span className="to-dark">Dark</span>
      <span className="to-light">Light</span>
    </button>
  )
}
