import 'server-only'
import { desc, eq } from 'drizzle-orm'
import { analysisSchema, type Analysis } from '@/lib/helios'
import { db } from '@/lib/db'
import { heliosAnalysis } from '@/lib/db/schema'

export type HistoryItem = { id: string; patientLabel: string; createdAt: string; analysis: Analysis | null }

const HISTORY_LIMIT = 25

// Every query is scoped to the Clerk user ID verified by the caller, so a
// clinician can only ever read or write their own analyses.
export async function getHistory(userId: string): Promise<HistoryItem[]> {
  const rows = await db
    .select()
    .from(heliosAnalysis)
    .where(eq(heliosAnalysis.userId, userId))
    .orderBy(desc(heliosAnalysis.createdAt))
    .limit(HISTORY_LIMIT)

  return rows.map((row) => {
    const parsed = analysisSchema.safeParse(row.analysis)
    return {
      id: row.id,
      patientLabel: row.patientLabel,
      createdAt: row.createdAt.toISOString(),
      analysis: parsed.success ? parsed.data : null,
    }
  })
}

export async function appendHistory(userId: string, item: HistoryItem): Promise<void> {
  await db.insert(heliosAnalysis).values({
    id: item.id,
    userId,
    patientLabel: item.patientLabel,
    analysis: item.analysis,
    createdAt: new Date(item.createdAt),
  })
}
