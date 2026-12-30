'use client'

import { useEffect, useState } from 'react'
import { SectionHeading } from '@/components/site/section-heading'
import { cn } from '@/lib/utils'

type Reading = { label: string; value: number; unit: string; min: number; max: number; warnAt?: number; invert?: boolean }

const BASE: Reading[] = [
  { label: 'ECG signal quality', value: 94, unit: '%', min: 0, max: 100, warnAt: 70 },
  { label: 'PPG perfusion index', value: 3.1, unit: 'PI', min: 0, max: 8, warnAt: 1 },
  { label: 'BLE link strength', value: -62, unit: 'dBm', min: -100, max: -30, warnAt: -85 },
  { label: 'PulseNode battery', value: 87, unit: '%', min: 0, max: 100, warnAt: 20 },
  { label: 'DoseCore reservoir', value: 72, unit: '%', min: 0, max: 100, warnAt: 20 },
  { label: 'Thoracic impedance', value: 48, unit: 'Ω', min: 30, max: 70, warnAt: 40 },
]

const EVENTS = [
  'Edge sync with DoseCore · OK',
  'Motion artifact rejected (IMU)',
  'HELIOS-AI heartbeat acknowledged',
  'Encrypted uplink batch sent',
  'Core temp 36.9 °C within range',
  'Firmware integrity check passed',
]

export function Lusco() {
  const [readings, setReadings] = useState(BASE)
  const [log, setLog] = useState<string[]>(EVENTS.slice(0, 3))

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      setReadings((prev) =>
        prev.map((r, i) => {
          const jitter = (Math.random() - 0.5) * (r.max - r.min) * 0.02
          const next = Math.min(r.max, Math.max(r.min, BASE[i].value + jitter))
          return { ...r, value: Math.round(next * 10) / 10 }
        }),
      )
      setLog((prev) => [EVENTS[Math.floor(Math.random() * EVENTS.length)], ...prev].slice(0, 5))
    }, 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="lusco" className="scroll-mt-24 px-5 py-24 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading index="05" eyebrow="Lusco" title="The companion that keeps the system honest.">
          <p>
            Lusco is the patient-side gateway. It relays encrypted telemetry, watches device health, and flags degraded
            signals before they can mislead HELIOS-AI. Values below are a live demo stream.
          </p>
        </SectionHeading>

        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/10 md:grid-cols-3">
            {readings.map((r) => {
              const pct = ((r.value - r.min) / (r.max - r.min)) * 100
              const warn = r.warnAt !== undefined && r.value < r.warnAt
              return (
                <li key={r.label} className="flex flex-col gap-3 bg-background p-5">
                  <span className="text-xs text-muted-foreground">{r.label}</span>
                  <span className="font-mono text-2xl tabular-nums tracking-tight">
                    {r.value}
                    <span className="ml-1 text-xs text-muted-foreground">{r.unit}</span>
                  </span>
                  <span className="h-1 overflow-hidden rounded-full bg-foreground/10" aria-hidden="true">
                    <span
                      className={cn('block h-full rounded-full transition-all duration-700', warn ? 'bg-drift' : 'bg-clearance')}
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                </li>
              )
            })}
          </ul>
          <div className="flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-obsidian p-5 text-[oklch(0.9_0.003_240)]">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[oklch(0.65_0.01_250)]">
              <span>Event log</span>
              <span className="flex items-center gap-1.5 text-[oklch(0.74_0.14_160)]">
                <span className="size-1.5 animate-pulse rounded-full bg-[oklch(0.74_0.14_160)]" aria-hidden="true" />
                demo stream
              </span>
            </div>
            <ol className="flex flex-col gap-2 font-mono text-xs" aria-live="polite">
              {log.map((entry, i) => (
                <li key={`${entry}-${i}`} className={cn('flex gap-3', i > 0 && 'opacity-60')}>
                  <span className="text-[oklch(0.76_0.12_215)]">{'>'}</span>
                  {entry}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
