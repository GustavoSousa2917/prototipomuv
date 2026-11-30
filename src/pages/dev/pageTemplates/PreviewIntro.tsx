import type { ReactNode, Ref } from 'react'

import './previewComposition.css'

export function PageIntro({ title, description, headingRef, children }: {
  title: string
  description?: string
  headingRef?: Ref<HTMLHeadingElement>
  children?: ReactNode
}) {
  return <header className="pt-intro">
    <div>
      <h1 ref={headingRef} tabIndex={-1}>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    {children}
  </header>
}
