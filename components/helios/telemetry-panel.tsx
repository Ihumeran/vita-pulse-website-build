'use client'

import { Pause, Play } from 'lucide-react'
import { EcgTrace, type Rhythm } from '@/components/media/ecg-trace'
import type { Telemetry } from '@/lib/helios'
import { cn } from '@/lib/utils'

export const SCENARIOS: { id: Rhythm; label: string; telemetry: Omit<Telemetry, 'reservoir'> }[] = [
  { id: 'normal', label: 'Sinus', telemetry: { rhythm: 'normal', heartRate: 72, spo2: 98, impedance: 48 } },
  { id: 'af', label: 'AF', telemetry: { rhythm: 'af', heartRate: 128, spo2: 95, impedance: 46 } },
  { id: 'stemi', label: 'STEMI', telemetry: { rhythm: 'stemi', heartRate: 104, spo2: 93, impedance: 44 } },
  { id: 'vf', label: 'VF', telemetry: { rhythm: 'vf', heartRate: 0, spo2: 82, impedance: 41 } },
  { id: 'brady', label: 'Brady', telemetry: { rhythm: 'brady', heartRate: 38, spo2: 94, impedance: 49 } },
]

export function TelemetryPanel({
  telemetry,
  paused,
  onScenario,
  onTogglePause,
}: {
  telemetry: Telemetry
  paused: boolean
  onScenario: (id: Rhythm) => void
  onTogglePause: () => void
}) {
  const critical = telemetry.rhythm === 'vf' || telemetry.rhythm === 'stemi'
  const traceColor = critical ? 'oklch(0.66 0.2 22)' : 'oklch(0.76 0.12 215)'
  const vitals = [
    { label: 'HR', value: telemetry.rhythm === 'vf' ? '---' : String(telemetry.heartRate), unit: 'bpm' },
    { label: 'SpO₂', value: String(telemetry.spo2), unit: '%' },
    { label: 'Z', value: String(telemetry.impedance), unit: 'Ω' },
    { label: 'Reservoir', value: String(telemetry.reservoir), unit: '%' },
  ]

  return (
    <section aria-labelledby="telemetry-title" className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="telemetry-title" className="flex items-center gap-2 text-sm font-medium">
          <span className={cn('size-2 rounded-full', critical ? 'animate-pulse bg-occlusion' : 'bg-clearance')} aria-hidden="true" />
          PulseNode live telemetry
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">simulated</span>
        </h2>
        <div className="flex items-center gap-1.5">
          <div role="radiogroup" aria-label="Scenario" className="flex gap-1 rounded-full bg-white/5 p-1">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={telemetry.rhythm === s.id}
                onClick={() => onScenario(s.id)}
                className={cn(
                  'rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                  telemetry.rhythm === s.id ? 'bg-white text-obsidian' : 'text-white/60 hover:text-white',
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onTogglePause}
            className="inline-flex size-8 items-center justify-center rounded-full border border-white/10 text-white/70 hover:text-white"
          >
            {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
            <span className="sr-only">{paused ? 'Resume' : 'Pause'} stream</span>
          </button>
        </div>
      </div>
      <div className="rounded-2xl bg-black/30 p-2">
        <EcgTrace
          className="h-36 w-full"
          rhythm={telemetry.rhythm}
          bpm={Math.max(telemetry.heartRate, 30)}
          paused={paused}
          color={traceColor}
          lineWidth={1.8}
        />
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
        {vitals.map((v) => (
          <div key={v.label} className="flex flex-col gap-1 bg-obsidian p-4">
            <dt className="font-mono text-[10px] uppercase tracking-widest text-white/45">{v.label}</dt>
            <dd className="font-mono text-2xl tabular-nums">
              {v.value}
              <span className="ml-1 text-xs text-white/45">{v.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
