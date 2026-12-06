'use client'

import { useRef, useState } from 'react'

/** The address as a big mailto link, with a button that copies it. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'Copy' | 'Copied' | 'Selected'>('Copy')
  const link = useRef<HTMLAnchorElement>(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('Copied')
    } catch {
      // No clipboard access: select the address so the visitor can copy it by hand.
      if (link.current) {
        const range = document.createRange()
        range.selectNodeContents(link.current)
        const selection = getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      setState('Selected')
    }
    setTimeout(() => setState('Copy'), 1800)
  }

  return (
    <p className="email-line">
      <a ref={link} className="email-big" href={`mailto:${email}`}>
        {email}
      </a>
      <button className="copy-btn" type="button" onClick={copy}>
        {state}
      </button>
    </p>
  )
}
