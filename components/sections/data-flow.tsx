'use client'

import { motion, useReducedMotion } from 'motion/react'

const STAGES = [
  { tag: 'Origin', name: 'PulseNode', detail: 'Samples ECG, PPG, impedance. Runs edge rhythm classifier.' },
  { tag: 'Transit', name: 'Lusco gateway', detail: 'Encrypted BLE/MICS relay; drops packets that fail integrity.' },
  { tag: 'Target', name: 'HELIOS-AI', detail: 'Fuses telemetry with EHR; proposes or withholds action.' },
]

export function DataFlow() {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-card p-5 md:p-6">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Module A data path</p>
      <ol className="relative grid gap-6 md:grid-cols-3 md:gap-4">
        <div className="absolute left-0 right-0 top-[9px] hidden h-px bg-foreground/15 md:block" aria-hidden="true">
          {!reduce && (
            <motion.span
              className="absolute -top-[3px] block size-[7px] rounded-full bg-telemetry"
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </div>
        {STAGES.map((s) => (
          <li key={s.name} className="relative flex flex-col gap-2">
            <span className="relative z-10 size-[19px] rounded-full border-4 border-background bg-foreground" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">{s.tag}</span>
            <span className="font-medium">{s.name}</span>
            <span className="text-sm leading-relaxed text-muted-foreground">{s.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
