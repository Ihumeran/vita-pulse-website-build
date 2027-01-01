import { FileText } from 'lucide-react'
import { bmi, type TestSubject } from '@/lib/helios-subjects'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{title}</h3>
      {children}
    </div>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((i) => (
        <li key={i} className="rounded-xl border border-border bg-card px-4 py-3 leading-relaxed">
          {i}
        </li>
      ))}
    </ul>
  )
}

const RISK_STYLE: Record<TestSubject['output']['risk'], string> = {
  Low: 'bg-secondary text-foreground',
  Moderate: 'bg-[oklch(0.93_0.07_85)] text-[oklch(0.35_0.08_70)]',
  High: 'bg-[oklch(0.92_0.06_30)] text-[oklch(0.4_0.14_28)]',
  Critical: 'bg-[oklch(0.45_0.16_25)] text-primary-foreground',
}

export function StepPanel({ subject, step }: { subject: TestSubject; step: number }) {
  const b = subject.biometrics

  if (step === 1) {
    const fields = [
      ['Age', `${b.age}`],
      ['Sex', b.sex],
      ['Height', `${b.heightCm} cm`],
      ['Weight', `${b.weightKg} kg`],
      ['BMI', bmi(subject)],
      ['Blood pressure', b.bloodPressure],
      ['Resting heart rate', b.restingHr],
      ['SpO₂', b.spo2],
    ]
    return (
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {fields.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1 rounded-xl border border-border bg-card p-4">
            <dt className="text-xs text-muted-foreground">{k}</dt>
            <dd className="text-lg font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    )
  }

  if (step === 2)
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <Block title="Past medical history"><List items={subject.pastHistory} /></Block>
        <Block title="Family history"><List items={subject.familyHistory} /></Block>
      </div>
    )

  if (step === 3)
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <Block title="Current symptoms"><List items={subject.symptoms} /></Block>
        <Block title="Existing diagnoses"><List items={subject.diagnoses} /></Block>
      </div>
    )

  if (step === 4)
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <Block title="Allergies"><List items={subject.allergies} /></Block>
        <Block title="Current medications"><List items={subject.medications} /></Block>
      </div>
    )

  if (step === 5)
    return (
      <ul className="flex flex-col gap-3">
        {subject.reports.map((r) => (
          <li key={r.name} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
            <FileText className="mt-0.5 size-5 shrink-0 text-telemetry" aria-hidden="true" />
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-medium">{r.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{r.date}</span>
              </div>
              <span className="leading-relaxed text-muted-foreground">{r.finding}</span>
            </div>
          </li>
        ))}
      </ul>
    )

  const o = subject.output
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
        <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${RISK_STYLE[o.risk]}`}>{`${o.risk} risk`}</span>
        <p className="text-pretty text-lg leading-relaxed">{o.summary}</p>
      </div>
      <Block title="Suspected conditions">
        <ul className="flex flex-col gap-2">
          {o.findings.map((f) => (
            <li key={f.condition} className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-4 py-3">
              <span>{f.condition}</span>
              <span className="font-mono text-xs text-muted-foreground">{f.likelihood}</span>
            </li>
          ))}
        </ul>
      </Block>
      <div className="grid gap-6 md:grid-cols-2">
        <Block title="DoseCore status"><List items={[o.doseCore]} /></Block>
        <Block title="Safety cautions"><List items={o.cautions} /></Block>
      </div>
      <Block title="Recommended clinician actions"><List items={o.actions} /></Block>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Decision support for clinician review only. HELIOS-AI never treats autonomously.
      </p>
    </div>
  )
}
