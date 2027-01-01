import { ChevronDown } from 'lucide-react'
import { SYNOPSIS, SYNOPSIS_HOOK } from '@/lib/synopsis'
import { SectionHeading } from '@/components/site/section-heading'

export function Synopsis() {
  return (
    <section id="synopsis" className="scroll-mt-24 px-5 py-20 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <SectionHeading index="09" eyebrow="Full synopsis" title="The A-to-Z blueprint, section by section.">
          <p>{SYNOPSIS_HOOK}</p>
        </SectionHeading>

        <div className="flex flex-col gap-3">
          {SYNOPSIS.map((group, gi) => (
            <details key={group.id} open={gi === 0} className="glass-card group/acc rounded-3xl">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-semibold tracking-tight md:text-xl">{group.title}</span>
                  <span className="text-sm text-muted-foreground">{group.summary}</span>
                </span>
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open/acc:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="flex flex-col gap-4 px-5 pb-6 md:px-6">
                {group.intro && <p className="text-pretty leading-relaxed text-muted-foreground">{group.intro}</p>}
                <ul className="grid gap-3 md:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item.title} className="flex flex-col gap-1.5 rounded-2xl border border-foreground/10 bg-background/60 p-4">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{item.body}</span>
                    </li>
                  ))}
                </ul>
                {group.note && <p className="text-xs leading-relaxed text-muted-foreground">{group.note}</p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
