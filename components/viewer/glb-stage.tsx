'use client'

import dynamic from 'next/dynamic'
import type { FallbackShape } from './glb-stage-inner'
import { cn } from '@/lib/utils'

const Inner = dynamic(() => import('./glb-stage-inner'), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse rounded-3xl bg-secondary" />,
})

export function GlbStage({
  src,
  fallback,
  label,
  className,
}: {
  src: string | null
  fallback: FallbackShape
  label: string
  className?: string
}) {
  return (
    <figure className={cn('relative flex flex-col', className)}>
      <div className="relative min-h-0 flex-1 cursor-grab active:cursor-grabbing" aria-label={`Interactive 3D view: ${label}`} role="img">
        <Inner src={src} fallback={fallback} />
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <span>{label}</span>
        <span>{src ? 'GLB · drag to orbit' : 'Procedural preview · drag to orbit'}</span>
      </figcaption>
    </figure>
  )
}
