import { clerkClient } from '@clerk/nextjs/server'
import { analysisSchema, type Analysis } from '@/lib/helios'
import { z } from 'zod'

export type HistoryItem = { id: string; patientLabel: string; createdAt: string; analysis: Analysis | null }

const MAX_HISTORY = 5

const historySchema = z.array(
  z.object({
    id: z.string(),
    patientLabel: z.string(),
    createdAt: z.string(),
    analysis: analysisSchema.nullable(),
  }),
)

// Clerk private metadata is server-only and scoped to the signed-in user, so each
// clinician only ever reads and writes their own recent analyses.
export async function getHistory(userId: string): Promise<HistoryItem[]> {
  const client = await clerkClient()
  const user = await client.users.getUser(userId)
  const parsed = historySchema.safeParse(user.privateMetadata?.heliosHistory)
  return parsed.success ? parsed.data : []
}

export async function appendHistory(userId: string, item: HistoryItem): Promise<void> {
  const current = await getHistory(userId)
  const client = await clerkClient()
  await client.users.updateUserMetadata(userId, {
    privateMetadata: { heliosHistory: [item, ...current].slice(0, MAX_HISTORY) },
  })
}
