'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { GlbStage } from '@/components/viewer/glb-stage'
import { MODEL_SLOTS, SIMULATION_URL, type ModelKey } from '@/lib/media-manifest'
import { cn } from '@/lib/utils'

const ANATOMY_KEYS: ModelKey[] = ['beatingHeart', 'anatomicalHeart', 'heart3d', 'circulatory', 'skeleton', 'upperLimb']

export function Simulation({ models }: { models: Record<ModelKey, string | null> }) {
  const [mode, setMode] = useState<'web' | 'local'>('web')
  const [selected, setSelected] = useState<ModelKey>('beatingHeart')

  return (
    <section id="simulation" className="scroll-mt-24 px-5 pb-40 pt-24 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading index="07" eyebrow="Simulation" title="Watch the loop close in 3D.">
          <p>
            The full web-sim runs a scripted emergency end to end. If it cannot load inside this page, open it full
            screen or explore the local anatomy models instead.
          </p>
        </SectionHeading>

        <div className="flex flex-col gap-3 rounded-[2rem] border border-foreground/10 bg-card p-3">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-1">
            <div role="tablist" aria-label="Simulation source" className="flex gap-1 rounded-full bg-secondary p-1">
              {(['web', 'local'] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  type="button"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                    mode === m ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {m === 'web' ? 'Web-sim' : 'Local models'}
                </button>
              ))}
            </div>
            <a
              href={SIMULATION_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              Launch full screen
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>

          {mode === 'web' ? (
            <div className="relative h-[480px] overflow-hidden rounded-2xl bg-obsidian md:h-[600px]">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-[oklch(0.75_0.01_250)]">
                <p className="text-sm">If the embedded simulation stays blank, the host blocks embedding.</p>
                <a href={SIMULATION_URL} target="_blank" rel="noreferrer" className="font-mono text-xs text-[oklch(0.76_0.12_215)] underline underline-offset-4">
                  {SIMULATION_URL}
                </a>
              </div>
              <iframe
                src={SIMULATION_URL}
                title="Vita Pulse 3D web simulation"
                className="relative size-full border-0"
                allow="fullscreen; xr-spatial-tracking"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-[1fr_220px]">
              <div className="h-[480px] overflow-hidden rounded-2xl bg-background md:h-[600px]">
                <GlbStage
                  key={selected}
                  src={models[selected]}
                  fallback="heart"
                  label={MODEL_SLOTS[selected].title}
                  className="size-full p-3"
                />
              </div>
              <ul className="flex gap-2 overflow-x-auto md:flex-col">
                {ANATOMY_KEYS.map((k) => (
                  <li key={k} className="shrink-0">
                    <button
                      type="button"
                      aria-pressed={selected === k}
                      onClick={() => setSelected(k)}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors',
                        selected === k
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-foreground/10 hover:border-foreground/25',
                      )}
                    >
                      {MODEL_SLOTS[k].title}
                      <span className="font-mono text-[10px] uppercase opacity-60">{models[k] ? 'glb' : 'demo'}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
