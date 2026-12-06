import type { ReactNode } from 'react'

/** The page's one grid: a narrow margin column (labels, dates, metadata) beside a wide content column. */
export function Row({
  margin,
  children,
  className,
  as: Tag = 'div',
  id,
}: {
  margin?: ReactNode
  children?: ReactNode
  className?: string
  as?: 'div' | 'article'
  id?: string
}) {
  return (
    <Tag className={className ? `row ${className}` : 'row'} id={id}>
      <div className="m">{margin}</div>
      <div className="c">{children}</div>
    </Tag>
  )
}

/** A homepage section: an ink rule above, then rows. */
export function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section className="sec" id={id}>
      <div className="wrap">{children}</div>
    </section>
  )
}

/** The small uppercase label at the top of a section's margin. */
export function Label({ children }: { children: ReactNode }) {
  return <p className="lbl">{children}</p>
}

/** Label/value pairs in an entry's margin: status, stack, links. */
export function Meta({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="meta">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A link to another site, opening in a new tab. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  )
}
