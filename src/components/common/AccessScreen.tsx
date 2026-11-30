import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import Card from '../ui/Card'
import Logo from './Logo'

export default function AccessScreen({ title, code, children, wide = false }: {
  title: string
  code?: string
  wide?: boolean
  children: ReactNode
}) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [title])

  return (
    <main className={`grid min-h-dvh grid-cols-[minmax(0,1fr)] bg-background px-4 py-8 ${wide ? 'place-items-start justify-items-center' : 'place-items-center'}`}>
      <Card className={`w-full space-y-5 [overflow-wrap:anywhere] sm:p-8 ${wide ? 'max-w-5xl' : 'max-w-md'}`}>
        <Logo />
        {code && <p className="text-muv-display font-bold text-primary">{code}</p>}
        <h1 ref={titleRef} tabIndex={-1} className={wide ? 'text-muv-h2 font-bold sm:text-muv-h1' : 'text-muv-h1 font-bold'}>{title}</h1>
        {children}
      </Card>
    </main>
  )
}
