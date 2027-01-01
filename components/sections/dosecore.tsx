import { IMAGE_SLOTS } from '@/lib/media-manifest'
import { MODULE_A_LAYERS, MODULE_B_LAYERS } from '@/lib/content'
import { SectionHeading } from '@/components/site/section-heading'
import { SafeImage } from '@/components/media/safe-image'
import { ModulePanel } from './module-panel'
import { DataFlow } from './data-flow'

export function DoseCore({ moduleA, moduleB }: { moduleA: string | null; moduleB: string | null }) {
  return (
    <section aria-label="Hardware modules" className="px-5 py-20 md:px-8">
      <div id="pulsenode" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12">
        <SectionHeading index="06" eyebrow="Hardware" title="Two implants. One pocket. Built to fail safe.">
          <p>
            PulseNode (Module A) senses. DoseCore (Module B) responds. They share a subcutaneous pocket below the left
            clavicle and talk over a local encrypted link, so detection never depends on the cloud.
          </p>
        </SectionHeading>

        <ModulePanel
          code="PN-M01-A"
          name="PulseNode"
          tagline="Module A: ECG, dual-wavelength PPG/NIRS, bio-impedance, IMU and core temperature in a titanium capsule."
          modelSrc={moduleA}
          fallback="pill"
          product={IMAGE_SLOTS.moduleAProduct}
          breakdown={IMAGE_SLOTS.moduleABreakdown}
          placement={IMAGE_SLOTS.moduleAPlacement}
          layers={MODULE_A_LAYERS}
        />

        <DataFlow />
      </div>

      <div id="dosecore" className="mx-auto mt-12 flex max-w-6xl scroll-mt-24 flex-col gap-12">
        <ModulePanel
          code="DC-M02-B"
          name="DoseCore"
          tagline="Module B: refillable locked cartridge, piezo micro-pump, pacing capacitor and a dual-key hardware interlock."
          modelSrc={moduleB}
          fallback="responder"
          product={IMAGE_SLOTS.moduleBProduct}
          breakdown={IMAGE_SLOTS.moduleBBreakdown}
          placement={IMAGE_SLOTS.moduleBPlacement}
          layers={MODULE_B_LAYERS}
        />

        <figure className="glass-card flex flex-col gap-4 overflow-hidden rounded-3xl p-3">
          <SafeImage
            src={IMAGE_SLOTS.refillSteps.src}
            alt="Four-step DoseCore refill protocol: ultrasound targeting, RFID cartridge handshake, Huber needle insertion, post-refill telemetry sync"
            className="rounded-2xl bg-white"
            imgClassName="object-contain"
          />
          <figcaption className="flex flex-col gap-1 px-3 pb-2 md:flex-row md:items-baseline md:justify-between">
            <span className="font-medium">{IMAGE_SLOTS.refillSteps.title}</span>
            <span className="text-sm text-muted-foreground">
              In-clinic, every 180 days or on HELIOS-AI forecast. The RFID handshake blocks mismatched cartridges.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
