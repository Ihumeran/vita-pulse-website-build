import { index, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const heliosAnalysis = pgTable(
  'helios_analysis',
  {
    id: text('id').primaryKey(),
    userId: text('user_id').notNull(),
    patientLabel: text('patient_label').notNull(),
    analysis: jsonb('analysis'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('helios_analysis_user_created_idx').on(table.userId, table.createdAt.desc())],
)
