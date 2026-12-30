import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { auth } from '@clerk/nextjs/server'
import { HeliosSignIn } from '@/components/helios/helios-sign-in'
import { EcgTrace } from '@/components/media/ecg-trace'

export const metadata: Metadata = {
  title: 'HELIOS-AI · Clinician sign in',
  description: 'Secure access to the HELIOS-AI clinical reasoning workspace for Vita Pulse.',
}

const STEPS = ['Patient intake & condition matrix', 'Live PulseNode telemetry', 'HELIOS-AI risk analysis & logging']

export default async function HeliosGatePage() {
  const { userId } = await auth()
  if (userId) redirect('/helios-ai/workspace')

  return (
    <main className="min-h-dvh bg-obsidian text-white">
      <div className="mx-auto grid min-h-dvh max-w-6xl gap-10 px-5 py-8 md:grid-cols-[1.1fr_1fr] md:items-center md:px-8">
        <div className="flex flex-col gap-8">
          <Link href="/#helios" className="inline-flex w-fit items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Vita Pulse
          </Link>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[oklch(0.76_0.12_215)]">
              HELIOS-AI · Onboarding
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
              Sign in to the clinical reasoning workspace.
            </h1>
            <p className="max-w-lg text-pretty leading-relaxed text-white/60">
              Each analysis is stored against your account only. This is a research prototype: outputs are decision
              support for review, never autonomous treatment.
            </p>
          </div>
          <EcgTrace className="h-20 w-full max-w-lg" color="oklch(0.76 0.12 215)" />
          <ol className="flex flex-col gap-3">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-sm text-white/75">
                <span className="flex size-6 items-center justify-center rounded-full border border-white/15 font-mono text-[11px]">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="flex justify-center md:justify-end">
          <HeliosSignIn />
        </div>
      </div>
    </main>
  )
}
