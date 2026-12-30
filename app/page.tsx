import { MacDock } from '@/components/dock/mac-dock'
import { TopBar } from '@/components/site/top-bar'
import { Introduction } from '@/components/sections/introduction'
import { Problem } from '@/components/sections/problem'
import { Helios } from '@/components/sections/helios'
import { Vocaloid } from '@/components/sections/vocaloid'
import { Lusco } from '@/components/sections/lusco'
import { DoseCore } from '@/components/sections/dosecore'
import { Simulation } from '@/components/sections/simulation'
import { getMediaAvailability } from '@/lib/media-manifest.server'

export default function Page() {
  const media = getMediaAvailability()

  return (
    <>
      <TopBar synopsisAvailable={media.synopsisAvailable} />
      <main>
        <Introduction synopsisAvailable={media.synopsisAvailable} />
        <Problem problemImages={media.problemImages} />
        <Helios />
        <Vocaloid />
        <Lusco />
        <DoseCore moduleA={media.models.moduleA} moduleB={media.models.moduleB} />
        <Simulation models={media.models} />
      </main>
      <footer className="px-5 pb-36 text-center text-xs text-muted-foreground md:px-8">
        Vita Pulse is a research concept by Mohammed Maaz Quadri. Not a medical device. Not for clinical use.
      </footer>
      <MacDock />
    </>
  )
}
