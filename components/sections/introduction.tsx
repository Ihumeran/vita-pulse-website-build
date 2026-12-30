import { ArrowDown } from 'lucide-react'
import { EcgTrace } from '@/components/media/ecg-trace'
import { SafeImage } from '@/components/media/safe-image'
import { IMAGE_SLOTS } from '@/lib/media-manifest'
import { SynopsisButton } from '@/components/site/synopsis-button'

const STATS = [
  { label: 'Implant modules', value: '2' },
  { label: 'Sensing modalities', value: '6' },
  { label: 'Conditions screened', value: '12' },
  { label: 'Dose confirmations', value: '2-key' },
]

export function Introduction({ synopsisAvailable }: { synopsisAvailable: boolean }) {
  return (
    <section id="introduction" className="relative scroll-mt-24 px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <div className="flex flex-col gap-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Closed-loop cardiac sentinel · Concept by Mohammed Maaz Quadri
          </p>
          <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
            The emergency is detected before the patient feels it.
          </h1>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Vita Pulse pairs two subcutaneous implants with a clinical reasoning layer. PulseNode senses continuously;
            DoseCore can respond in minutes, but only after HELIOS-AI and a second independent confirmation agree.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#problem"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/5"
            >
              See the problem
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <SynopsisButton available={synopsisAvailable} label="Download synopsis" />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-card">
          <div className="grid md:grid-cols-[1.15fr_1fr]">
            <SafeImage
              src={IMAGE_SLOTS.dualPlacement.src}
              alt="Illustration of PulseNode and DoseCore nested together in the left subclavicular pocket"
              className="aspect-[4/3] md:aspect-auto md:h-[520px]"
              imgClassName="object-cover object-top"
            />
            <div className="flex flex-col justify-between gap-8 border-t border-foreground/10 p-6 md:border-l md:border-t-0 md:p-8">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  <span>Lead I · subcutaneous</span>
                  <span className="flex items-center gap-1.5 text-clearance">
                    <span className="size-1.5 animate-pulse rounded-full bg-clearance" aria-hidden="true" />
                    live
                  </span>
                </div>
                <EcgTrace className="h-28 w-full" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  A sinus rhythm streamed the way PulseNode would see it: sampled under the skin, filtered at the edge,
                  then reasoned over by HELIOS-AI.
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/10">
                {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col gap-1 bg-background p-4">
                    <dt className="text-xs text-muted-foreground">{s.label}</dt>
                    <dd className="font-mono text-2xl tabular-nums tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
