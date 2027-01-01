import { PROBLEMS, type Criticality } from '@/lib/content'
import { PROBLEM_IMAGE_CREDITS } from '@/lib/image-credits'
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
              className="glass-card group flex flex-col overflow-hidden rounded-3xl p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_rgb(15_23_42/0.45)]"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <SafeImage
                  src={problemImages[p.slug] ?? null}
                  alt={`Medical image related to ${p.name}`}
                  fallbackLabel={p.short}
                  className="aspect-[16/9] bg-secondary"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-foreground/55 to-transparent px-3 pb-2 pt-8">
                  <span className="rounded-full border border-background/30 bg-background/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-background backdrop-blur-md">
                    {p.short}
                  </span>
                </div>
                {PROBLEM_IMAGE_CREDITS[p.slug] && (
                  <a
                    href={PROBLEM_IMAGE_CREDITS[p.slug].source}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute right-2 top-2 rounded-full bg-foreground/45 px-2 py-0.5 text-[10px] text-background opacity-0 backdrop-blur-md transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
                  >
                    {`Wikimedia · ${PROBLEM_IMAGE_CREDITS[p.slug].license}`}
                  </a>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-4 p-4">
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
