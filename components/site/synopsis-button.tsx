'use client'

import { Download } from 'lucide-react'
import { SYNOPSIS_PDF } from '@/lib/media-manifest'
import { cn } from '@/lib/utils'

export function SynopsisButton({
  available,
  className,
  label = 'Synopsis PDF',
}: {
  available: boolean
  className?: string
  label?: string
}) {
  const classes = cn(
    'inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85',
    className,
  )

  if (available) {
    return (
      <a href={SYNOPSIS_PDF} download="Vita-Pulse-Synopsis.pdf" className={classes}>
        <Download className="size-4" aria-hidden="true" />
        {label}
      </a>
    )
  }

  return (
    <button type="button" onClick={() => window.print()} className={classes}>
      <Download className="size-4" aria-hidden="true" />
      {label}
    </button>
  )
}
