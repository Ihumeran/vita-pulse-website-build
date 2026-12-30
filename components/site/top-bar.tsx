import { SIMULATION_URL } from '@/lib/media-manifest'
import { PromptDrawer } from './prompt-drawer'
import { SynopsisButton } from './synopsis-button'

export function TopBar({ synopsisAvailable }: { synopsisAvailable: boolean }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3">
      <div className="glass flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border border-foreground/10 py-1.5 pl-5 pr-1.5">
        <a href="#introduction" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="size-2 rounded-full bg-telemetry" aria-hidden="true" />
          Vita Pulse
        </a>
        <a
          href={SIMULATION_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full border border-foreground/10 px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
        >
          <span className="size-1.5 animate-pulse rounded-full bg-clearance" aria-hidden="true" />
          vita-pulse-simulation-v2.ai.studio
        </a>
        <div className="flex items-center gap-1.5">
          <PromptDrawer />
          <SynopsisButton available={synopsisAvailable} />
        </div>
      </div>
    </header>
  )
}
