'use client'

import { useEffect, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export function Button({
  children,
  variant = 'primary',
  icon: Icon,
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
  icon?: LucideIcon
}) {
  return (
    <button type={type} className={`dm-button dm-button--${variant} ${className}`} {...props}>
      {Icon && <Icon aria-hidden="true" data-icon="inline-start" />}
      {children}
    </button>
  )
}

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
}) {
  return (
    <div className="dm-page-heading">
      <div>
        {eyebrow && <p className="dm-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="dm-page-description">{description}</p>}
      </div>
      {actions && <div className="dm-heading-actions">{actions}</div>}
    </div>
  )
}

export function Panel({
  title,
  description,
  action,
  children,
  className = '',
}: {
  title?: string
  description?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`dm-panel ${className}`}>
      {(title || description || action) && (
        <div className="dm-panel-heading">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {action && <div className="dm-panel-action">{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: string }) {
  return <span className={`dm-badge dm-badge--${tone.toLowerCase().replaceAll(' ', '-')}`}>{children}</span>
}

export function Avatar({
  initials,
  color = 'lilac',
  size = 'regular',
}: {
  initials: string
  color?: string
  size?: 'small' | 'regular' | 'large'
}) {
  return <span className={`dm-avatar dm-avatar--${color} dm-avatar--${size}`} aria-hidden="true">{initials}</span>
}

export function MetricCard({
  label,
  value,
  change,
  detail,
  icon: Icon,
  tone = 'violet',
}: {
  label: string
  value: string
  change: string
  detail: string
  icon: LucideIcon
  tone?: string
}) {
  return (
    <article className="dm-metric-card">
      <div className={`dm-metric-icon dm-metric-icon--${tone}`}><Icon aria-hidden="true" /></div>
      <p className="dm-metric-label">{label}</p>
      <div className="dm-metric-value-row"><strong>{value}</strong><span className="dm-change">{change}</span></div>
      <p className="dm-metric-detail">{detail}</p>
    </article>
  )
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div className="dm-progress-wrap">
      {label && <span className="dm-progress-label">{label}</span>}
      <div className="dm-progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  )
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="dm-empty-state">
      <div className="dm-empty-mark"><span /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  )
}

export function Modal({
  titleId,
  eyebrow,
  title,
  description,
  onClose,
  footer,
  footerStart,
  children,
}: {
  titleId: string
  eyebrow?: string
  title: string
  description?: string
  onClose: () => void
  footer?: ReactNode
  footerStart?: ReactNode
  children?: ReactNode
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="dm-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="dm-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <header className="dm-dialog-header">
          <div>
            {eyebrow && <p className="dm-eyebrow">{eyebrow}</p>}
            <h2 id={titleId}>{title}</h2>
            {description && <p className="dm-dialog-description">{description}</p>}
          </div>
          <button className="dm-modal-close" aria-label="Close dialog" onClick={onClose}><X aria-hidden="true" /></button>
        </header>
        {children && <div className="dm-dialog-body">{children}</div>}
        {(footer || footerStart) && (
          <footer className="dm-dialog-footer">
            {footerStart && <div className="dm-dialog-footer-start">{footerStart}</div>}
            {footer && <div className="dm-dialog-footer-end">{footer}</div>}
          </footer>
        )}
      </section>
    </div>
  )
}

export function TableSearch({
  value,
  onChange,
  placeholder = 'Search...',
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <label className="dm-search-input">
      <span className="sr-only">{placeholder}</span>
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="8.8" cy="8.8" r="5.7" /><path d="m13 13 4 4" /></svg>
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  )
}
