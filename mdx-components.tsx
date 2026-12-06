import type { MDXComponents } from 'mdx/types'
import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

/** Site links go through Next's router; links to other sites open in a new tab. */
function SmartLink({ href = '', ...rest }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) return <Link href={href} {...rest} />
  return <a href={href} target="_blank" rel="noopener" {...rest} />
}

const components: MDXComponents = {
  a: SmartLink,
}

export function useMDXComponents(): MDXComponents {
  return components
}
