import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={className ? `section ${className}` : 'section'}
      aria-labelledby={`${id}-title`}
    >
      <div className="section-head">
        <h2 className="section-title" id={`${id}-title`}>
          {title}
        </h2>
        <span className="section-rule" aria-hidden="true" />
      </div>
      <div className="section-body">{children}</div>
    </section>
  )
}
