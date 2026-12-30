import { z } from 'zod'

export const CONDITION_KEYS = [
  'Hypertension',
  'Diabetes',
  'Prior MI',
  'Heart failure',
  'Atrial fibrillation',
  'Stroke / TIA',
  'Chronic kidney disease',
  'Bleeding disorder',
] as const

export const conditionStatus = z.enum(['yes', 'no', 'unknown'])

export const telemetrySchema = z.object({
  rhythm: z.enum(['normal', 'af', 'vf', 'stemi', 'brady']),
  heartRate: z.number().min(0).max(300),
  spo2: z.number().min(0).max(100),
  impedance: z.number().min(0).max(200),
  reservoir: z.number().min(0).max(100),
})

export const intakeSchema = z.object({
  patientLabel: z.string().trim().min(1).max(80),
  age: z.number().int().min(0).max(120),
  sex: z.enum(['female', 'male', 'other']),
  weightKg: z.number().min(1).max(400),
  currentDiagnosis: z.string().trim().max(1000),
  pastHistory: z.string().trim().max(2000),
  familyHistory: z.string().trim().max(1000),
  allergies: z.string().trim().max(500),
  medications: z.string().trim().max(1000),
  labs: z.string().trim().max(2000),
  attachments: z.array(z.string().max(200)).max(10),
  conditions: z.record(z.enum(CONDITION_KEYS), conditionStatus),
  telemetry: telemetrySchema,
})

export type Intake = z.infer<typeof intakeSchema>
export type Telemetry = z.infer<typeof telemetrySchema>

export const analysisSchema = z.object({
  riskLevel: z.enum(['low', 'moderate', 'high', 'critical']),
  summary: z.string(),
  suspectedConditions: z.array(z.object({ name: z.string(), likelihood: z.enum(['low', 'moderate', 'high']), rationale: z.string() })),
  doseCoreRecommendation: z.object({
    action: z.enum(['hold', 'standby', 'propose_release']),
    rationale: z.string(),
    contraindications: z.array(z.string()),
  }),
  clinicianActions: z.array(z.string()),
})

export type Analysis = z.infer<typeof analysisSchema>
