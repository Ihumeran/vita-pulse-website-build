import { PROBLEMS, type Criticality } from '@/lib/content'
import { SafeImage } from '@/components/media/safe-image'
import { SectionHeading } from '@/components/site/section-heading'
import { cn } from '@/lib/utils'

const CRIT_STYLES: Record<Criticality, string> = {
  Critical: 'bg-occlusion/10 text-occlusion',
  High: 'bg-drift/15 text-[oklch(0.5_0.12_65)]',
  Elevated: 'bg-telemetry/10 text-telemetry',
}

export function Problem({ problemImages }: { problemImages: Record<string, string | null> }) {
  return (
    <section id="problem" className="scroll-mt-24 px-5 py-24 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading index="02" eyebrow="The problem" title="Twelve emergencies. One shared failure: time.">
          <p>
            Each of these conditions has a salvage window. Hospitals are good at treatment; the gap is the minutes and
            hours between onset and the first measurement.
          </p>
        </SectionHeading>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <li
              key={p.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-card transition-colors hover:border-foreground/20"
            >
              <SafeImage
                src={problemImages[p.slug] ?? null}
                alt={`Illustration of ${p.name}`}
                fallbackLabel={p.short}
                className="aspect-[16/9]"
              />
              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-pretty text-lg font-semibold leading-snug">{p.name}</h3>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest',
                      CRIT_STYLES[p.criticality],
                    )}
                  >
                    {p.criticality}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.mechanism}</p>
                <div className="mt-auto flex flex-col gap-2 border-t border-foreground/10 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Intervention window
                    </span>
                    <span className="font-mono text-sm tabular-nums">{p.window}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">ER gap — </span>
                    {p.erGap}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
