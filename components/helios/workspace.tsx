'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Loader2, LogOut, TriangleAlert } from 'lucide-react'
import { useClerk } from '@clerk/nextjs'
import { CONDITION_KEYS, type Analysis, type Intake, type Telemetry } from '@/lib/helios'
import type { Rhythm } from '@/components/media/ecg-trace'
import { SCENARIOS, TelemetryPanel } from './telemetry-panel'
import { AnalysisCard } from './analysis-card'
import { cn } from '@/lib/utils'

type HistoryItem = { id: string; patientLabel: string; createdAt: string; analysis: Analysis | null }
type ConditionStatus = 'yes' | 'no' | 'unknown'

const field =
  'w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-telemetry'

export function Workspace({ userName, history: initialHistory }: { userName: string; history: HistoryItem[] }) {
  const router = useRouter()
  const clerk = useClerk()
  const [telemetry, setTelemetry] = useState<Telemetry>({ ...SCENARIOS[0].telemetry, reservoir: 72 })
  const [paused, setPaused] = useState(false)
  const [conditions, setConditions] = useState<Record<string, ConditionStatus>>(
    Object.fromEntries(CONDITION_KEYS.map((k) => [k, 'unknown'])),
  )
  const [attachments, setAttachments] = useState<string[]>([])
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ analysis: Analysis; mode: 'live' | 'demo' } | null>(null)
  const [history, setHistory] = useState(initialHistory)

  const setScenario = (id: Rhythm) => {
    const s = SCENARIOS.find((x) => x.id === id)
    if (s) setTelemetry((t) => ({ ...s.telemetry, reservoir: t.reservoir }))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setPending(true)
    const f = new FormData(e.currentTarget)
    const text = (k: string) => String(f.get(k) ?? '')
    const intake: Intake = {
      patientLabel: text('patientLabel'),
      age: Number(text('age')),
      sex: text('sex') as Intake['sex'],
      weightKg: Number(text('weightKg')),
      currentDiagnosis: text('currentDiagnosis'),
      pastHistory: text('pastHistory'),
      familyHistory: text('familyHistory'),
      allergies: text('allergies'),
      medications: text('medications'),
      labs: text('labs'),
      attachments,
      conditions: conditions as Intake['conditions'],
      telemetry,
    }
    try {
      const res = await fetch('/api/helios/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(intake),
      })
      if (res.status === 401) {
        router.push('/helios-ai')
        return
      }
      if (!res.ok) throw new Error('Request failed')
      const data = (await res.json()) as { id: string; createdAt: string; analysis: Analysis; mode: 'live' | 'demo' }
      setResult({ analysis: data.analysis, mode: data.mode })
      setHistory((h) => [{ id: data.id, patientLabel: intake.patientLabel, createdAt: data.createdAt, analysis: data.analysis }, ...h].slice(0, 5))
    } catch {
      setError('Analysis could not be completed. Check the intake fields and try again.')
    } finally {
      setPending(false)
    }
  }

  const signOut = async () => {
    await clerk.signOut({ redirectUrl: '/helios-ai' })
  }

  return (
    <div className="min-h-dvh bg-obsidian text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-obsidian/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-white/50 hover:text-white">
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span className="sr-only">Back to Vita Pulse</span>
            </Link>
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="size-2 rounded-full bg-telemetry" aria-hidden="true" />
              HELIOS-AI
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/60">
            <span className="hidden sm:inline">{userName}</span>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs hover:text-white"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-5 px-5 py-6 md:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-5">
          <TelemetryPanel
            telemetry={telemetry}
            paused={paused}
            onScenario={setScenario}
            onTogglePause={() => setPaused((p) => !p)}
          />

          <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-sm font-medium">Patient intake</h2>
            <div className="grid gap-3 sm:grid-cols-4">
              <label className="flex flex-col gap-1.5 text-xs text-white/60 sm:col-span-2">
                Patient label
                <input name="patientLabel" required maxLength={80} className={field} placeholder="Patient 014 (de-identified)" />
              </label>
              <label className="flex flex-col gap-1.5 text-xs text-white/60">
                Age
                <input name="age" type="number" required min={0} max={120} className={field} defaultValue={58} />
              </label>
              <label className="flex flex-col gap-1.5 text-xs text-white/60">
                Weight (kg)
                <input name="weightKg" type="number" required min={1} max={400} step="0.1" className={field} defaultValue={82} />
              </label>
              <label className="flex flex-col gap-1.5 text-xs text-white/60">
                Sex
                <select name="sex" className={field} defaultValue="male">
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5 text-xs text-white/60 sm:col-span-3">
                Current diagnosis
                <input name="currentDiagnosis" maxLength={1000} className={field} placeholder="Stable angina, post-PCI 2024" />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { name: 'pastHistory', label: 'Past medical history', ph: 'Prior events, surgeries…' },
                { name: 'familyHistory', label: 'Family history', ph: 'Father MI at 52…' },
                { name: 'medications', label: 'Active medications', ph: 'Aspirin 75 mg, Atorvastatin 40 mg…' },
                { name: 'allergies', label: 'Allergies', ph: 'None known' },
              ].map((x) => (
                <label key={x.name} className="flex flex-col gap-1.5 text-xs text-white/60">
                  {x.label}
                  <textarea name={x.name} rows={2} className={cn(field, 'resize-none')} placeholder={x.ph} />
                </label>
              ))}
              <label className="flex flex-col gap-1.5 text-xs text-white/60 sm:col-span-2">
                Lab notes
                <textarea name="labs" rows={2} className={cn(field, 'resize-none')} placeholder="Troponin I 0.02 ng/mL, eGFR 74…" />
              </label>
              <label className="flex flex-col gap-1.5 text-xs text-white/60 sm:col-span-2">
                Lab / imaging files
                <input
                  type="file"
                  multiple
                  accept=".pdf,image/*,.dcm"
                  onChange={(e) => setAttachments(Array.from(e.target.files ?? []).slice(0, 10).map((f) => f.name.slice(0, 200)))}
                  className="text-xs text-white/60 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-white"
                />
                <span className="text-white/40">Only file names are recorded in this prototype; contents are not uploaded.</span>
              </label>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-xs text-white/60">Condition matrix</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {CONDITION_KEYS.map((k) => (
                  <div key={k} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 px-3 py-2">
                    <span className="text-sm">{k}</span>
                    <div role="radiogroup" aria-label={k} className="flex gap-0.5 rounded-full bg-white/5 p-0.5">
                      {(['yes', 'no', 'unknown'] as const).map((v) => (
                        <button
                          key={v}
                          type="button"
                          role="radio"
                          aria-checked={conditions[k] === v}
                          onClick={() => setConditions((c) => ({ ...c, [k]: v }))}
                          className={cn(
                            'rounded-full px-2 py-0.5 text-[11px] capitalize transition-colors',
                            conditions[k] === v
                              ? v === 'yes'
                                ? 'bg-occlusion text-white'
                                : 'bg-white text-obsidian'
                              : 'text-white/50 hover:text-white',
                          )}
                        >
                          {v === 'unknown' ? '?' : v}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>

            <label className="flex flex-col gap-2 text-xs text-white/60">
              <span className="flex justify-between">
                DoseCore reservoir level <span className="font-mono tabular-nums text-white">{telemetry.reservoir}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={telemetry.reservoir}
                onChange={(e) => setTelemetry((t) => ({ ...t, reservoir: Number(e.target.value) }))}
                className="accent-telemetry"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm text-occlusion">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {pending ? 'HELIOS-AI is reasoning…' : 'Run HELIOS-AI analysis'}
            </button>
          </form>
        </div>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-20 lg:self-start">
          <section aria-labelledby="analysis-title" className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 id="analysis-title" className="text-sm font-medium">Analysis</h2>
            {result?.mode === 'demo' && (
              <p className="flex items-start gap-2 rounded-xl bg-drift/10 p-3 text-xs leading-relaxed text-drift">
                <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                AI service unavailable. Showing a rule-based demo assessment.
              </p>
            )}
            <div aria-live="polite">
              {result ? (
                <AnalysisCard analysis={result.analysis} />
              ) : (
                <p className="text-sm leading-relaxed text-white/50">
                  Pick a telemetry scenario, complete the intake, then run the analysis. Results are decision support
                  for clinician review only.
                </p>
              )}
            </div>
          </section>

          <section aria-labelledby="history-title" className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 id="history-title" className="text-sm font-medium">Your recent analyses</h2>
            {history.length === 0 ? (
              <p className="text-sm text-white/50">No analyses yet.</p>
            ) : (
              <ul className="flex flex-col">
                {history.map((h) => (
                  <li key={h.id}>
                    <button
                      type="button"
                      disabled={!h.analysis}
                      onClick={() => h.analysis && setResult({ analysis: h.analysis, mode: 'live' })}
                      className="flex w-full items-center justify-between gap-3 border-t border-white/10 py-2.5 text-left text-sm hover:text-white"
                    >
                      <span className="truncate text-white/80">{h.patientLabel}</span>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase text-white/45">
                        {h.analysis?.riskLevel}
                        <time dateTime={h.createdAt}>{new Date(h.createdAt).toLocaleDateString()}</time>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </main>
    </div>
  )
}
