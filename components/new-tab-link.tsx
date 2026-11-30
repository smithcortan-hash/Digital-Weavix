import type { ComponentProps } from 'react'
import Link from 'next/link'

export function NewTabLink({ rel, ...props }: ComponentProps<typeof Link>) {
  return <Link {...props} target="_blank" rel={rel ?? 'noopener noreferrer'} />
}
