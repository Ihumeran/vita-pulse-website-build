import type { ReactNode } from 'react'

export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="reveal flex flex-col gap-4 md:max-w-3xl">
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span className="text-telemetry">{index}</span>
        <span className="h-px w-8 bg-foreground/15" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      {children && <div className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{children}</div>}
    </div>
  )
}
