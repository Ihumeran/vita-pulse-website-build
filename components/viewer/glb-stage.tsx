'use client'

import { useRef } from 'react'
import dynamic from 'next/dynamic'
import { RotateCcw } from 'lucide-react'
import type { FallbackShape, OrbitControlsImpl } from './glb-stage-inner'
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
  const controlsRef = useRef<OrbitControlsImpl | null>(null)

  return (
    <figure className={cn('relative flex flex-col', className)}>
      <div
        className="relative min-h-0 flex-1 cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D view: ${label}`}
        role="img"
      >
        <Inner src={src} fallback={fallback} controlsRef={controlsRef} />
        <button
          type="button"
          onClick={() => controlsRef.current?.reset()}
          className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/70 px-3 py-1.5 text-xs font-medium backdrop-blur-2xl transition-colors hover:bg-background"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset view
        </button>
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        <span>{label}</span>
        <span>{src ? 'GLB · drag to orbit · scroll to zoom' : 'Procedural preview · drag to orbit'}</span>
      </figcaption>
    </figure>
  )
}
