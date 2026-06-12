import type { ReactNode } from 'react'

export function Section({
  id,
  title,
  subtitle,
  children,
  variant = 'default',
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  variant?: 'default' | 'cream'
}) {
  return (
    <section
      id={id}
      className={[
        'scroll-mt-24 py-14 sm:py-20',
        variant === 'cream' ? 'bg-cream/30' : 'bg-transparent',
      ].join(' ')}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <header className="mb-8 sm:mb-10">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            <span className="text-navy">{title}</span>
          </h2>
          {subtitle ? (
            <p className="mt-2 max-w-3xl text-pretty text-sm leading-6 text-slate-600 sm:text-base">
              {subtitle}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  )
}

