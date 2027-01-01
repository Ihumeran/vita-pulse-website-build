import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth, currentUser } from '@clerk/nextjs/server'
import { Workspace } from '@/components/helios/workspace'
import { getHistory } from '@/lib/helios-history'

export const metadata: Metadata = {
  title: 'HELIOS-AI · Workspace',
  description: 'Patient intake, live telemetry and HELIOS-AI analysis.',
}

export default async function WorkspacePage() {
  const { userId } = await auth()
  if (!userId) redirect('/helios-ai/sign-in')

  const [user, history] = await Promise.all([currentUser(), getHistory(userId)])
  const userName =
    user?.fullName || user?.username || user?.primaryEmailAddress?.emailAddress || 'Clinician'

  return <Workspace userName={userName} history={history} />
}
