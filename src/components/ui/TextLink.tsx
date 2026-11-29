import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

const styles = 'inline-flex min-h-6 min-w-0 items-center gap-2 font-semibold text-primary underline underline-offset-4 hover:text-primary-dark'

type TextLinkProps = LinkProps | (AnchorHTMLAttributes<HTMLAnchorElement> & { to?: never })

export default function TextLink(props: TextLinkProps) {
  const className = `${styles} ${props.className ?? ''}`
  if ('to' in props && props.to !== undefined) return <Link {...props} className={className} />
  return <a {...props} className={className} />
}
