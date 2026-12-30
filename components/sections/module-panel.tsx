'use client'

import { useState } from 'react'
import { SafeImage } from '@/components/media/safe-image'
import { GlbStage } from '@/components/viewer/glb-stage'
import type { FallbackShape } from '@/components/viewer/glb-stage-inner'
import type { ImageSlot } from '@/lib/media-manifest'
import type { Layer } from '@/lib/content'
import { cn } from '@/lib/utils'

type View = 'model' | 'render' | 'breakdown' | 'placement'

export function ModulePanel({
  code,
  name,
  tagline,
  modelSrc,
  fallback,
  product,
  breakdown,
  placement,
  layers,
}: {
  code: string
  name: string
  tagline: string
  modelSrc: string | null
  fallback: FallbackShape
  product: ImageSlot
  breakdown: ImageSlot
  placement: ImageSlot
  layers: Layer[]
}) {
  const [view, setView] = useState<View>('model')
  const [layer, setLayer] = useState(0)
  const [layerModel, setLayerModel] = useState<string | null>(null)
  const stageSrc = layerModel ?? modelSrc
  const stageLabel = layerModel ? `${name} · ${layers[layer]?.name}` : `${name} · Full assembly`

  const inspectLayer = (i: number) => {
    setLayer(i)
    const model = layers[i]?.model
    if (model) {
      setLayerModel(model)
      setView('model')
    }
  }
  const views: { id: View; label: string }[] = [
    { id: 'model', label: '3D' },
    { id: 'render', label: 'Render' },
    { id: 'breakdown', label: 'Exploded' },
    { id: 'placement', label: 'Placement' },
  ]
  const image = view === 'render' ? product : view === 'breakdown' ? breakdown : placement

  return (
    <article className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col gap-3 rounded-3xl border border-foreground/10 bg-card p-3">
        <div className="flex items-center justify-between gap-3 px-2 pt-1">
          <div className="flex items-baseline gap-2">
            <h3 className="text-lg font-semibold">{name}</h3>
            <span className="font-mono text-xs text-muted-foreground">{code}</span>
          </div>
          <div role="tablist" aria-label={`${name} views`} className="flex gap-1 rounded-full bg-secondary p-1">
            {views.map((v) => (
              <button
                key={v.id}
                role="tab"
                type="button"
                aria-selected={view === v.id}
                onClick={() => setView(v.id)}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  view === v.id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[340px] overflow-hidden rounded-2xl bg-background md:h-[440px]">
          {view === 'model' ? (
            <div className="relative size-full">
              <GlbStage key={stageSrc ?? 'fallback'} src={stageSrc} fallback={fallback} label={stageLabel} className="size-full p-3" />
              {layerModel && (
                <button
                  type="button"
                  onClick={() => setLayerModel(null)}
                  className="absolute left-4 top-4 rounded-full border border-foreground/10 bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur-xl hover:bg-background"
                >
                  Show full assembly
                </button>
              )}
            </div>
          ) : (
            <SafeImage
              src={image.src}
              alt={image.caption}
              className="size-full"
              imgClassName={view === 'render' ? 'object-cover' : 'object-contain bg-white'}
            />
          )}
        </div>
        <p className="px-2 pb-1 text-sm leading-relaxed text-muted-foreground">
          {view === 'model' ? tagline : image.caption}
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-foreground/10 bg-card p-5">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Layer inspector</p>
          <p className="text-xs leading-relaxed text-muted-foreground">Select a layer to isolate its 3D part.</p>
        </div>
        <ol className="flex flex-col">
          {layers.map((l, i) => (
            <li key={l.name}>
              <button
                type="button"
                onClick={() => inspectLayer(i)}
                aria-expanded={layer === i}
                className={cn(
                  'flex w-full flex-col gap-1 border-t border-foreground/10 py-2.5 text-left transition-colors',
                  layer === i ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <span className="w-5 font-mono text-[10px] tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {l.name}
                </span>
                {layer === i && <span className="pl-8 text-sm leading-relaxed text-muted-foreground">{l.role}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}
