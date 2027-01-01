import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { auth } from '@clerk/nextjs/server'
import { HeliosSignIn } from '@/components/helios/helios-sign-in'

export const metadata: Metadata = {
  title: 'HELIOS-AI · Clinician sign in',
  description: 'Secure access to the HELIOS-AI clinical reasoning workspace.',
}

export default async function HeliosSignInPage() {
  const { userId } = await auth()
  if (userId) redirect('/helios-ai/workspace')

  return (
    <main className="helios-ice flex min-h-dvh flex-col items-center justify-center gap-6 p-5">
      <Link href="/helios-ai" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to HELIOS-AI demo
      </Link>
      <HeliosSignIn />
    </main>
  )
}
