import type { ReactNode } from 'react'

interface CardProps {
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

export function Card({ title, description, children, className = '' }: CardProps) {
  return (
    <div className={`bg-bg-surface border border-border-default rounded-xl p-6 shadow-sm ${className}`}>
      <h3 className="text-lg font-semibold text-text-primary mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-text-secondary mb-4">{description}</p>
      )}
      {children}
    </div>
  )
}
