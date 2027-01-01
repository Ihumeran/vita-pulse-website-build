import { IMAGE_SLOTS, type ImageSlot } from '@/lib/media-manifest'
import { SectionHeading } from '@/components/site/section-heading'
import { SafeImage } from '@/components/media/safe-image'

type Point = { label: string; detail: string }

const PULSENODE_POINTS: Point[] = [
  { label: 'Subcutaneous ECG vectors', detail: 'Flush platinum-iridium electrodes track rhythm and ST-segment trends beat by beat.' },
  { label: 'Bio-impedance array', detail: 'Measures tissue and fluid shifts that precede decompensation and shock.' },
  { label: 'Optical PPG / NIRS window', detail: 'Reads perfusion, oxygenation and pulse-wave surrogates for blood-flow velocity.' },
  { label: 'Tri-axial accelerometer', detail: 'Gates every reading by motion and posture so exercise never looks like a crisis.' },
]

const DOSECORE_POINTS: Point[] = [
  { label: 'Reservoir & septum', detail: 'A keyed cartridge behind a self-sealing silicone septum holds sealed nanocarriers.' },
  { label: 'Central venous delivery', detail: 'A micro-catheter releases the dose into the superior vena cava.' },
  { label: 'Transit to the coronaries', detail: 'Carriers pass through the heart and aorta, staying intact in normal flow.' },
  { label: 'Shear-activated release', detail: 'Only the high wall shear of a stenosis dissolves the carrier, releasing thrombolytic at the clot.' },
]

function HowPage({
  id,
  step,
  slot,
  heading,
  intro,
  points,
  footer,
}: {
  id: string
  step: string
  slot: ImageSlot
  heading: string
  intro: string
  points: Point[]
  footer: string
}) {
  return (
    <article id={id} className="reveal glass-card flex scroll-mt-24 flex-col gap-6 rounded-[2rem] p-3 md:p-4">
      <SafeImage
        src={slot.src}
        alt={slot.title}
        fallbackLabel={slot.title}
        className="aspect-[16/9] w-full rounded-3xl bg-background"
        imgClassName="object-contain"
      />
      <div className="grid gap-8 px-3 pb-4 md:grid-cols-[0.9fr_1.1fr] md:px-5">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-telemetry">{step}</p>
          <h3 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{heading}</h3>
          <p className="text-pretty leading-relaxed text-muted-foreground">{intro}</p>
          <p className="text-pretty text-sm leading-relaxed text-foreground">{footer}</p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {points.map((p, i) => (
            <li key={p.label} className="flex flex-col gap-1.5 rounded-2xl border border-foreground/10 bg-background/60 p-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{`Step ${i + 1}`}</span>
              <span className="font-medium">{p.label}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{p.detail}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 px-5 py-20 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <SectionHeading index="07" eyebrow="How it works" title="From a heartbeat reading to a cleared artery.">
          <p>Two pages, one loop: PulseNode senses and streams, HELIOS-AI verifies, DoseCore delivers only where it is needed.</p>
        </SectionHeading>
        <HowPage
          id="how-pulsenode"
          step="Page 1 · PulseNode sensing"
          slot={IMAGE_SLOTS.howPulseNode}
          heading="Four sensors under the left pectoral fascia, one encrypted stream."
          intro="PulseNode sits in the upper left pectoral pocket inside a brushed titanium shell. It fuses electrical, fluid, optical and motion signals into a single picture of cardiac and hemodynamic state."
          points={PULSENODE_POINTS}
          footer="Readings stream over encrypted near-field telemetry to the HELIOS-AI relay, which runs consensus before anything is escalated."
        />
        <HowPage
          id="how-dosecore"
          step="Page 2 · DoseCore targeted delivery"
          slot={IMAGE_SLOTS.howDoseCore}
          heading="Delivered systemically, activated only at the blockage."
          intro="DoseCore releases therapy into central venous circulation, yet the drug stays sealed until it meets the abnormal shear stress of a narrowed coronary artery."
          points={DOSECORE_POINTS}
          footer="Release stays hard-locked until PulseNode consensus, a rolling cryptographic key and clinician authorization all agree."
        />
      </div>
    </section>
  )
}
