'use client'

import { useState } from 'react'
import { Pause, Play, VolumeX } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { cn } from '@/lib/utils'

const SCRIPTS = [
  {
    id: 'af',
    trigger: 'Irregular rhythm detected',
    tone: 'telemetry',
    line: 'Your heart rhythm has been irregular for twelve minutes. Please sit down and rest. Your cardiology team has been notified.',
  },
  {
    id: 'mi',
    trigger: 'ST elevation + HELIOS concurrence',
    tone: 'occlusion',
    line: 'A possible heart attack has been detected. Emergency services are on the way. DoseCore has released your prescribed medication. Unlock your front door if you can, and lie down.',
  },
  {
    id: 'refill',
    trigger: 'Reservoir below 20 percent',
    tone: 'drift',
    line: 'Your DoseCore reservoir is getting low. A refill appointment has been suggested for next Tuesday at ten a.m.',
  },
] as const

const TONE_CLASS = {
  telemetry: 'bg-telemetry',
  occlusion: 'bg-occlusion',
  drift: 'bg-drift',
} as const

export function Vocaloid() {
  const [speaking, setSpeaking] = useState<string | null>(null)
  const [unsupported, setUnsupported] = useState(false)

  const speak = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      setUnsupported(true)
      return
    }
    window.speechSynthesis.cancel()
    if (speaking === id) {
      setSpeaking(null)
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.onend = () => setSpeaking(null)
    utterance.onerror = () => setSpeaking(null)
    setSpeaking(id)
    window.speechSynthesis.speak(utterance)
  }

  return (
    <section id="vocaloid" className="scroll-mt-24 px-5 py-24 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading index="04" eyebrow="Vocaloid" title="Calm, specific instructions in the patient's ear.">
          <p>
            Alarms cause panic. Vocaloid turns HELIOS-AI decisions into short spoken guidance on the paired phone or
            hearing device, so the patient knows exactly what is happening and what to do next.
          </p>
        </SectionHeading>

        {unsupported && (
          <p className="flex items-center gap-2 rounded-2xl border border-foreground/10 bg-secondary px-4 py-3 text-sm text-muted-foreground">
            <VolumeX className="size-4" aria-hidden="true" />
            This browser does not support speech synthesis. The transcripts below show what would be spoken.
          </p>
        )}

        <ul className="grid gap-4 md:grid-cols-3">
          {SCRIPTS.map((s) => {
            const active = speaking === s.id
            return (
              <li key={s.id} className="flex flex-col gap-5 rounded-3xl border border-foreground/10 bg-card p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span className={cn('size-1.5 rounded-full', TONE_CLASS[s.tone])} aria-hidden="true" />
                  {s.trigger}
                </div>
                <blockquote className="flex-1 text-pretty text-lg leading-relaxed">{`“${s.line}”`}</blockquote>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => speak(s.id, s.line)}
                    className="inline-flex size-10 items-center justify-center rounded-full bg-foreground text-background transition-opacity hover:opacity-85"
                  >
                    {active ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                    <span className="sr-only">{active ? 'Stop' : 'Play'} voice prompt</span>
                  </button>
                  <div className="flex h-6 flex-1 items-center gap-[3px]" aria-hidden="true">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <span
                        key={i}
                        className={cn(
                          'w-full rounded-full bg-foreground/15 transition-all',
                          active && 'animate-pulse bg-foreground/60',
                        )}
                        style={{ height: `${Math.round(20 + Math.abs(Math.sin(i * 1.7)) * 80)}%`, animationDelay: `${i * 40}ms` }}
                      />
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
