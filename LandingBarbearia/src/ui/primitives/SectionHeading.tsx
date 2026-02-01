import type { PropsWithChildren } from 'react'

type SectionHeadingProps = PropsWithChildren<{
  eyebrow?: string
  title: string
  subtitle?: string
}>

export default function SectionHeading({ eyebrow, title, subtitle, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--gold))]" />
          {eyebrow}
        </div>
      ) : null}

      <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight md:text-3xl">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-7 text-pretty text-sm leading-relaxed text-white/70 md:text-base">
          {subtitle}
        </p>
      ) : null}

      {children}
    </div>
  )
}

