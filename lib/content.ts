export type Criticality = 'Critical' | 'High' | 'Elevated'

export type Problem = {
  slug: string
  name: string
  short: string
  mechanism: string
  criticality: Criticality
  window: string
  windowMinutes: number
  erGap: string
}

export const PROBLEMS: Problem[] = [
  {
    slug: 'acute-mi',
    name: 'Acute Myocardial Infarction',
    short: 'Ruptured atheroma',
    mechanism: 'A plaque ruptures, a thrombus forms, and a coronary artery occludes. Downstream muscle begins dying.',
    criticality: 'Critical',
    window: '< 90 min',
    windowMinutes: 90,
    erGap: 'Symptoms are often dismissed; median symptom-to-door delay consumes most of the salvage window.',
  },
  {
    slug: 'ventricular-fibrillation',
    name: 'Ventricular Fibrillation',
    short: 'Electrical chaos',
    mechanism: 'Disorganized ventricular depolarization stops effective output. Circulation collapses within seconds.',
    criticality: 'Critical',
    window: '< 4 min',
    windowMinutes: 4,
    erGap: 'Survival falls with every minute without defibrillation; most arrests occur away from any AED.',
  },
  {
    slug: 'atrial-fibrillation',
    name: 'Atrial Fibrillation',
    short: 'Silent stroke source',
    mechanism: 'Irregular atrial activity allows stasis and clot formation in the left atrial appendage.',
    criticality: 'High',
    window: 'Hours–days',
    windowMinutes: 1440,
    erGap: 'Frequently paroxysmal and asymptomatic, so it is missed between clinic visits.',
  },
  {
    slug: 'cardiogenic-shock',
    name: 'Cardiogenic Shock',
    short: 'Pump failure',
    mechanism: 'Cardiac output falls below what organs need; hypoperfusion spirals into multi-organ injury.',
    criticality: 'Critical',
    window: '< 60 min',
    windowMinutes: 60,
    erGap: 'Early hemodynamic decline is subtle; recognition usually comes after lactate is already rising.',
  },
  {
    slug: 'hypertensive-crisis',
    name: 'Hypertensive Crisis',
    short: 'Pressure overload',
    mechanism: 'Severe pressure elevation damages vessel walls, brain, kidneys and myocardium.',
    criticality: 'High',
    window: '< 6 h',
    windowMinutes: 360,
    erGap: 'Episodic spikes rarely coincide with a cuff reading or a clinician present.',
  },
  {
    slug: 'heart-failure',
    name: 'Acute Heart Failure',
    short: 'Pulmonary edema',
    mechanism: 'Rising filling pressures push fluid into the lungs; thoracic impedance drops days before symptoms.',
    criticality: 'High',
    window: '1–14 days lead',
    windowMinutes: 2880,
    erGap: 'Patients arrive when breathless, after the early fluid-accumulation signal was never measured.',
  },
  {
    slug: 'dvt-pe',
    name: 'DVT / Pulmonary Embolism',
    short: 'Migrating thrombus',
    mechanism: 'A deep-vein clot dislodges and lodges in the pulmonary arteries, straining the right heart.',
    criticality: 'Critical',
    window: '< 60 min',
    windowMinutes: 60,
    erGap: 'Presentation mimics many benign conditions; diagnostic imaging takes time.',
  },
  {
    slug: 'heart-block',
    name: 'Bradyarrhythmia / Heart Block',
    short: 'Conduction failure',
    mechanism: 'Impulses fail to reach the ventricles; rate drops and syncope or arrest may follow.',
    criticality: 'High',
    window: 'Minutes',
    windowMinutes: 15,
    erGap: 'Intermittent block is invisible to a resting 12-lead taken hours later.',
  },
  {
    slug: 'takotsubo',
    name: 'Stress Cardiomyopathy',
    short: 'Takotsubo',
    mechanism: 'A catecholamine surge stuns the apex, mimicking infarction with sudden dysfunction.',
    criticality: 'Elevated',
    window: 'Hours',
    windowMinutes: 240,
    erGap: 'Indistinguishable from MI without angiography, delaying correct management.',
  },
  {
    slug: 'silent-ischemia',
    name: 'Silent Ischemia',
    short: 'Painless injury',
    mechanism: 'Oxygen supply falls short of demand without chest pain, common in diabetic neuropathy.',
    criticality: 'Elevated',
    window: 'Cumulative',
    windowMinutes: 10080,
    erGap: 'No symptom means no visit; injury accumulates undetected.',
  },
  {
    slug: 'restenosis',
    name: 'Post-PCI Restenosis',
    short: 'Re-narrowing',
    mechanism: 'Neointimal growth or stent thrombosis re-narrows a treated artery after intervention.',
    criticality: 'High',
    window: 'Weeks–months',
    windowMinutes: 43200,
    erGap: 'Follow-up is scheduled by calendar, not by physiology.',
  },
  {
    slug: 'drug-arrhythmia',
    name: 'Drug-Induced Arrhythmia',
    short: 'QT prolongation',
    mechanism: 'Interacting medications prolong repolarization and can trigger torsades de pointes.',
    criticality: 'High',
    window: 'Hours',
    windowMinutes: 180,
    erGap: 'Interaction checks happen at prescribing time, not continuously against live ECG.',
  },
]

export type Layer = { name: string; role: string; model?: string }

const BLOB = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com'

const PULSENODE_LAYER_MODELS: Record<number, string> = {
  1: `${BLOB}/PulseNode%20Layer%201%20%E2%80%94%20Titanium%20top%20casing-HJY0IboqHS3psX1Vg5LGlk8QQT0GBR.glb`,
  2: `${BLOB}/PulseNode%20Layer%202%20%E2%80%94%20ECG%20%26%20bio-impedance%20electrodes-U69zjfKHzZ6WcPZKyLgu5aj9bLHfLn.glb`,
  3: `${BLOB}/PulseNode%20Layer%203%20%E2%80%94%20Optical%20PPG%20NIRS%20window-1kRkNbSOMpRHBNhRJ1IcAiy4V6ermR.glb`,
  5: `${BLOB}/PulseNode%20Layer%205%20%E2%80%94%20Sensor%20PCB-cnIezGSlhnOK5AKBva4COUKrWoan0U.glb`,
  6: `${BLOB}/PulseNode%20Layer%206%20%E2%80%94%20MCU%20%26%20BLEMICS%20radio%20PCB-CNq58eZhb9uP5wNa4cTHiMRbzTuwXF.glb`,
  7: `${BLOB}/PulseNode%20Layer%207%20%E2%80%94%20Micro-battery%20%26%20harvester-KmAtt2hcoGe1g1umVA6bbGO4RQaUdz.glb`,
  8: `${BLOB}/PulseNode%20Layer%208%20%E2%80%94%20Titanium%20base%20casing-9t54NdcCgyB3l8Oti0pYxasE2mxgxI.glb`,
}

const DOSECORE_LAYER_MODELS: Record<number, string> = {
  1: `${BLOB}/DoseCore%20Layer%201%20%E2%80%94%20Titanium%20top%20casing-qy2shMf3CUT0iVNIHQFVcs2SZzsyBH.glb`,
  2: `${BLOB}/DoseCore%20Layer%202%20%E2%80%94%20Silicone%20septum%20refill%20port-dKmQOAjuCImt1ruPpKc8uzxWs1Zkb2.glb`,
  3: `${BLOB}/DoseCore%20Layer%203%20%E2%80%94%20Drug%20reservoir%20cartridge-qnX4MkPyCFpfqEbam2PDbJRJooYFQj.glb`,
  4: `${BLOB}/DoseCore%20Layer%204%20%E2%80%94%20Micro-pump%20%26%20check%20valve-5pdwa78pQNXjYI1D1QJgm2MQT3jMkU.glb`,
  5: `${BLOB}/DoseCore%20Layer%205%20%E2%80%94%20Watchdog%20%26%20capacitor%20PCB-J7Ix0WQTHipriIrCP9djHeAjR7j7i4.glb`,
  6: `${BLOB}/DoseCore%20Layer%206%20%E2%80%94%20Radio%20%26%20battery%20PCB-HFptYD0UNRpROKU0W9Ax3cmXaGX0qy.glb`,
  7: `${BLOB}/DoseCore%20Layer%207%20%E2%80%94%20Catheter%20header%20connector-D2wEVgVjHzLSh7enzxZ54E8Vt9XcGv.glb`,
  8: `${BLOB}/DoseCore%20Layer%208%20%E2%80%94%20Titanium%20base%20casing-2uxvrp7CBN81xnQfYWfbTxgIL24j7x.glb`,
}

const pn = (n: number) => PULSENODE_LAYER_MODELS[n]
const dc = (n: number) => DOSECORE_LAYER_MODELS[n]

export const MODULE_A_LAYERS: Layer[] = [
  { name: 'Titanium casing (top)', role: 'Biocompatible hermetic shell; bears the laser-etched device ID.', model: pn(1) },
  { name: 'Bio-impedance electrodes', role: 'Track thoracic fluid shifts as an early heart-failure marker.', model: pn(2) },
  { name: 'Subcutaneous ECG electrodes', role: 'Continuous single-lead rhythm capture for arrhythmia and ST analysis.', model: pn(2) },
  { name: 'Sapphire optical window', role: 'Dual-wavelength 660 / 850 nm PPG + NIRS for SpO₂ and perfusion.', model: pn(3) },
  { name: '3-axis IMU', role: 'Separates motion artifact from real events; detects falls and posture.', model: pn(5) },
  { name: 'Core temperature sensor', role: 'Context for fever, infection and metabolic stress.', model: pn(5) },
  { name: 'MCU + encrypted BLE / MICS radio', role: 'Edge inference, local sync to DoseCore, encrypted uplink.', model: pn(6) },
  { name: 'Solid-state micro-battery', role: 'Long-life primary power with conservative duty cycling.', model: pn(7) },
  { name: 'Piezoelectric harvester', role: 'Recovers kinetic energy from motion to extend service life.', model: pn(7) },
  { name: 'Titanium base + glass-to-metal feedthroughs', role: 'Hermetic closure with sealed electrical paths through the titanium base.', model: pn(8) },
]

export const MODULE_B_LAYERS: Layer[] = [
  { name: 'Titanium casing (top)', role: 'Sealed housing; 55 × 38 × 10 mm envelope.', model: dc(1) },
  { name: 'Self-sealing septum port', role: 'Transcutaneous refill access with a non-coring Huber needle.', model: dc(2) },
  { name: 'Locked drug cartridge', role: 'Swappable 1.5 mL micro-reservoir bound to a single patient.', model: dc(3) },
  { name: 'Mechanical + crypto ID key', role: 'Prevents cartridge mix-ups; verified at every refill.', model: dc(3) },
  { name: 'Piezo micro-pump + check valve', role: 'Precise, one-way metered delivery into the catheter.', model: dc(4) },
  { name: 'Pacing / defibrillation capacitor', role: 'Stores charge for electrical rescue therapy.', model: dc(5) },
  { name: 'Dual-domain interlock PCB', role: 'Hardware watchdog requires two independent confirmations to dose.', model: dc(5) },
  { name: 'Telemetry radio + battery', role: 'Encrypted link to PulseNode and HELIOS-AI.', model: dc(6) },
  { name: 'Catheter header connector', role: 'Routes to the micro-catheter and pacing lead.', model: dc(7) },
  { name: 'Titanium casing (base)', role: 'Hermetic closure and suture anchors.', model: dc(8) },
]

export const HELIOS_CAPABILITIES = [
  {
    title: 'Refill forecasting',
    body: 'Projects reservoir depletion from dosing history and schedules in-clinic refills before levels run low.',
  },
  {
    title: 'Dose & payload eligibility',
    body: 'Checks that the loaded payload, weight, renal function and recent doses allow a safe release.',
  },
  {
    title: 'Contraindication screening',
    body: 'Cross-references allergies, active medications and interactions against every proposed action.',
  },
  {
    title: 'Longitudinal EHR synthesis',
    body: 'Combines family history, prior diagnoses and imaging into one patient-specific risk profile.',
  },
  {
    title: 'Supervised learning loop',
    body: 'Learns from published hospital scans and labs, with a full audit trail and clinician sign-off.',
  },
]
