export type Field = { label: string; value: string }
export type Report = { name: string; date: string; finding: string }
export type Finding = { condition: string; likelihood: 'Low' | 'Moderate' | 'High' }

export type TestSubject = {
  id: string
  name: string
  biometrics: { age: number; sex: string; heightCm: number; weightKg: number; bloodPressure: string; restingHr: string; spo2: string }
  pastHistory: string[]
  familyHistory: string[]
  symptoms: string[]
  diagnoses: string[]
  allergies: string[]
  medications: string[]
  reports: Report[]
  output: {
    risk: 'Low' | 'Moderate' | 'High' | 'Critical'
    summary: string
    findings: Finding[]
    doseCore: string
    cautions: string[]
    actions: string[]
  }
}

export const bmi = (s: TestSubject) => (s.biometrics.weightKg / (s.biometrics.heightCm / 100) ** 2).toFixed(1)

export const SUBJECTS: TestSubject[] = [
  {
    id: 'subject-1',
    name: 'Test Subject 1',
    biometrics: { age: 58, sex: 'Male', heightCm: 176, weightKg: 92, bloodPressure: '148/94 mmHg', restingHr: '84 bpm', spo2: '97%' },
    pastHistory: ['Hypertension for 8 years', 'Type 2 diabetes', 'Smoker, about 20 pack-years'],
    familyHistory: ['Father had a heart attack at 61'],
    symptoms: ['Chest tightness on exertion for 2 weeks, eases with rest', 'Breathless climbing two flights of stairs'],
    diagnoses: ['No formal cardiac diagnosis yet'],
    allergies: ['Penicillin (rash)'],
    medications: ['Metformin 1000 mg twice daily', 'Amlodipine 5 mg daily'],
    reports: [
      { name: 'Lipid panel', date: 'Nov 2026', finding: 'LDL 168 mg/dL, HDL 34 mg/dL' },
      { name: 'HbA1c', date: 'Nov 2026', finding: '7.9%' },
      { name: 'Resting ECG', date: 'Dec 2026', finding: 'Nonspecific T-wave flattening in V5–V6' },
    ],
    output: {
      risk: 'High',
      summary: 'Exertional chest tightness with several major risk factors points to stable angina from coronary artery disease until proven otherwise.',
      findings: [
        { condition: 'Stable angina / coronary artery disease', likelihood: 'High' },
        { condition: 'Uncontrolled hypertension', likelihood: 'Moderate' },
        { condition: 'Acute coronary syndrome (current)', likelihood: 'Low' },
      ],
      doseCore: 'Standby. Coronary-occlusion pathway armed; release stays locked without PulseNode consensus and clinician authorization.',
      cautions: ['Penicillin allergy on file', 'Diabetes can mask typical chest-pain symptoms'],
      actions: ['Stress test or CT coronary angiography', 'Clinician review of statin and antiplatelet therapy', 'Smoking cessation referral', 'Seek emergency care if pain occurs at rest'],
    },
  },
  {
    id: 'subject-2',
    name: 'Test Subject 2',
    biometrics: { age: 34, sex: 'Female', heightCm: 165, weightKg: 61, bloodPressure: '112/72 mmHg', restingHr: '104 bpm, irregular', spo2: '98%' },
    pastHistory: ['Hyperthyroidism diagnosed 6 months ago'],
    familyHistory: ['Mother has atrial fibrillation'],
    symptoms: ['Intermittent racing heartbeat', 'Light-headedness during episodes', 'Poor sleep and heat intolerance'],
    diagnoses: ['Hyperthyroidism (Graves’ disease suspected)'],
    allergies: ['Sulfa drugs (hives)'],
    medications: ['Methimazole 10 mg daily', 'Propranolol 20 mg as needed'],
    reports: [
      { name: 'Thyroid panel', date: 'Dec 2026', finding: 'TSH 0.02 mIU/L (low), free T4 elevated' },
      { name: '48-hour Holter', date: 'Dec 2026', finding: 'Paroxysmal atrial fibrillation, longest episode 42 minutes' },
    ],
    output: {
      risk: 'Moderate',
      summary: 'Palpitations match paroxysmal atrial fibrillation, most likely driven by an overactive thyroid that is not yet controlled.',
      findings: [
        { condition: 'Paroxysmal atrial fibrillation', likelihood: 'High' },
        { condition: 'Thyrotoxicosis as the trigger', likelihood: 'High' },
        { condition: 'Stroke risk requiring anticoagulation', likelihood: 'Low' },
      ],
      doseCore: 'Hold. No thrombolytic or shock indicated; rhythm monitoring only.',
      cautions: ['Sulfa allergy on file', 'Anticoagulation decision belongs to the clinician'],
      actions: ['Endocrinology follow-up to control thyroid levels', 'Cardiology review of rate control', 'Continue PulseNode rhythm monitoring'],
    },
  },
  {
    id: 'subject-3',
    name: 'Test Subject 3',
    biometrics: { age: 71, sex: 'Female', heightCm: 158, weightKg: 74, bloodPressure: '132/80 mmHg', restingHr: '46 bpm', spo2: '95%' },
    pastHistory: ['Heart attack in 2019, stent placed in the LAD', 'Chronic kidney disease, stage 3a'],
    familyHistory: ['Brother had a stroke at 68'],
    symptoms: ['Fatigue for 3 weeks', 'Two near-fainting episodes', 'Ankle swelling by evening'],
    diagnoses: ['Coronary artery disease', 'Chronic kidney disease'],
    allergies: ['Iodinated contrast (hives)'],
    medications: ['Aspirin 81 mg daily', 'Atorvastatin 40 mg daily', 'Bisoprolol 5 mg daily', 'Furosemide 20 mg daily'],
    reports: [
      { name: 'Echocardiogram', date: 'Oct 2026', finding: 'Ejection fraction 38%' },
      { name: 'ECG', date: 'Dec 2026', finding: '2:1 AV block' },
      { name: 'Blood panel', date: 'Dec 2026', finding: 'eGFR 52, BNP 640 pg/mL' },
    ],
    output: {
      risk: 'Critical',
      summary: 'Slow heart rate with near-fainting and a 2:1 AV block suggests a conduction problem on top of reduced heart pumping function.',
      findings: [
        { condition: 'High-grade AV block', likelihood: 'High' },
        { condition: 'Heart failure with reduced ejection fraction', likelihood: 'High' },
        { condition: 'Beta-blocker contributing to bradycardia', likelihood: 'Moderate' },
      ],
      doseCore: 'Armed for pacing support only. No drug release indicated.',
      cautions: ['Iodinated contrast allergy on file', 'Kidney function limits some medications', 'On aspirin: bleeding risk if procedures are needed'],
      actions: ['Urgent cardiology review', 'Clinician to reassess bisoprolol dose', 'Pacemaker evaluation', 'Call emergency services if fainting occurs'],
    },
  },
]

export const STEPS = [
  { n: 1, title: 'Biometrics' },
  { n: 2, title: 'Past & family history' },
  { n: 3, title: 'Symptoms & diagnoses' },
  { n: 4, title: 'Allergies & medications' },
  { n: 5, title: 'Reports & uploads' },
  { n: 6, title: 'HELIOS-AI output' },
] as const
