import Link from 'next/link'
import { ArrowUpRight, Lock } from 'lucide-react'
import { HELIOS_CAPABILITIES } from '@/lib/content'
import { SectionHeading } from '@/components/site/section-heading'

export function Helios() {
  return (
    <section id="helios" className="scroll-mt-24 px-5 py-24 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-3 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">The solution</p>
          <div className="mx-auto h-12 w-px bg-foreground/15" aria-hidden="true" />
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-obsidian text-[oklch(0.96_0.003_240)]">
          <div className="grid gap-10 p-6 md:grid-cols-[1fr_1fr] md:p-12">
            <div className="flex flex-col gap-6">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[oklch(0.7_0.01_250)]">
                <span className="text-[oklch(0.76_0.12_215)]">03</span>
                <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                HELIOS-AI
              </p>
              <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                A reasoning layer that knows the patient, not just the signal.
              </h2>
              <p className="text-pretty leading-relaxed text-[oklch(0.75_0.01_250)]">
                HELIOS-AI combines live PulseNode telemetry with the full clinical record. Before DoseCore can act,
                HELIOS must recommend it and an independent hardware interlock must agree. Every decision is logged for
                clinician review.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/helios-ai"
                  className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.96_0.003_240)] px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90"
                >
                  Try HELIOS-AI
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/helios-ai"
                  className="text-sm text-[oklch(0.75_0.01_250)] underline-offset-4 hover:text-white hover:underline"
                >
                  I do here
                </Link>
              </div>
              <p className="flex items-center gap-2 text-xs text-[oklch(0.65_0.01_250)]">
                <Lock className="size-3.5" aria-hidden="true" />
                Requires a clinician account. Sessions are verified on the server.
              </p>
            </div>
            <ol className="flex flex-col divide-y divide-white/10 rounded-3xl border border-white/10">
              {HELIOS_CAPABILITIES.map((c) => (
                <li key={c.title} className="flex flex-col gap-1.5 p-5">
                  <h3 className="font-medium">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-[oklch(0.72_0.01_250)]">{c.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <SectionHeading index="" eyebrow="Safety principle" title="No single system can release a dose.">
          <p>
            HELIOS-AI proposes; the DoseCore dual-domain interlock verifies against raw PulseNode data independently.
            Both keys must turn. A clinician can override or halt from the workspace at any time.
          </p>
        </SectionHeading>
      </div>
    </section>
  )
}
