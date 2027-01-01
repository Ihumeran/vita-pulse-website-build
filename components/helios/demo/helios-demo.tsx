'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, LogIn } from 'lucide-react'
import { STEPS, SUBJECTS } from '@/lib/helios-subjects'
import { StepPanel } from './step-panel'

export function HeliosDemo() {
  const [subjectIndex, setSubjectIndex] = useState(0)
  const [step, setStep] = useState(1)
  const subject = SUBJECTS[subjectIndex]
  const current = STEPS[step - 1]

  return (
    <div className="helios-ice min-h-dvh font-sans">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 p-4 md:flex-row md:items-start md:gap-6 md:p-6">
        <nav
          aria-label="HELIOS-AI demo"
          className="ice-glass flex flex-col gap-6 rounded-3xl p-4 md:sticky md:top-6 md:w-64 md:shrink-0 md:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-lg font-semibold tracking-tight">HELIOS-AI</span>
            <Link href="/#helios" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Vita Pulse
            </Link>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Real survey details collected from 3 individuals for demonstration — showing how HELIOS-AI analyzes their
            inputs.
          </p>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Subjects</span>
            <div className="flex gap-2 md:flex-col">
              {SUBJECTS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSubjectIndex(i)
                    setStep(1)
                  }}
                  aria-pressed={i === subjectIndex}
                  className={`flex-1 rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                    i === subjectIndex
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card hover:bg-secondary'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Questions</span>
            <div className="grid grid-cols-6 gap-2 md:grid-cols-3">
              {STEPS.map((s) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setStep(s.n)}
                  aria-pressed={s.n === step}
                  aria-label={`${s.n}. ${s.title}`}
                  title={s.title}
                  className={`flex aspect-square items-center justify-center rounded-xl border font-mono text-sm transition-colors ${
                    s.n === step
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card hover:bg-secondary'
                  }`}
                >
                  {s.n === 6 ? 'AI' : s.n}
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/helios-ai/workspace"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm hover:bg-secondary"
          >
            <LogIn className="size-4" aria-hidden="true" />
            Clinician workspace
          </Link>
        </nav>

        <main className="ice-glass flex min-h-[70dvh] flex-1 flex-col gap-6 rounded-3xl p-5 md:p-8">
          <header className="flex flex-col gap-2 border-b border-border pb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-telemetry">
              {`${subject.name} · Step ${step} of ${STEPS.length}`}
            </p>
            <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{current.title}</h1>
          </header>

          <StepPanel subject={subject} step={step} />

          <div className="mt-auto flex justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm hover:bg-secondary disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
              disabled={step === STEPS.length}
              className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground hover:opacity-90 disabled:opacity-40"
            >
              {step === STEPS.length - 1 ? 'Run HELIOS-AI' : 'Next'}
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
