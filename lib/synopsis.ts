export type SynopsisItem = { title: string; body: string }
export type SynopsisGroup = { id: string; title: string; summary: string; intro?: string; items: SynopsisItem[]; note?: string }

export const SYNOPSIS_HOOK =
  'Most sudden deaths do not happen because medicine lacks treatments. They happen because the body collapses faster than an ambulance can find you, a bystander can act, or an emergency room can pull your history. VITA-PULSE closes every gap in that survival chain at once: sensing danger inside the body, verifying it with physics-informed AI, locking in the single fastest hospital, alerting nearby responders, and delivering only safe, consensus-verified rescue therapy.'

export const SYNOPSIS: SynopsisGroup[] = [
  {
    id: 'problem',
    title: '1. The problem: why people die too late',
    summary: 'Six systemic failures that drive preventable sudden deaths.',
    intro: 'Across emergency medicine, the decisive enemy is time-to-intervention.',
    items: [
      { title: 'Delayed recognition of silent or acute cardiac events', body: 'Sudden cardiac arrest and acute coronary occlusion strike rapidly; survival falls sharply with every minute of untreated pulselessness or delayed defibrillation and reperfusion.' },
      { title: 'Ambulance and ER arrival delays', body: 'Traffic, rural distances and address confusion stretch pre-hospital response far beyond the critical first window, especially when a victim collapses alone and cannot call for help.' },
      { title: 'Intake blind spots and redundant ER testing', body: 'With an unconscious patient, clinicians lose minutes reconstructing allergies, active infections, recent illnesses, medications, substance history and baseline vitals before they can treat safely.' },
      { title: 'Duplicate or uncoordinated hospital dispatch', body: 'Without a shared atomic dispatch lock, several facilities can scramble for the same incident while other emergencies sit unserved.' },
      { title: 'False alarms and unverified intervention risk', body: 'A device that shocks or releases clot-busters on a single noisy reading risks catastrophic harm, especially intracranial hemorrhage or conflicting shock and bleed treatment.' },
      { title: 'Dead zones and battery-replacement barriers', body: 'Connected monitors fail when the phone dies or loses signal, and traditional implants need repeat replacement surgeries every few years, raising infection risk, trauma and lifetime cost.' },
    ],
    note: 'Methodological note: this blueprint deliberately avoids invented statistics. Verified national registry figures (local EMS response times, cardiac-arrest survival) should be inserted before investor submission.',
  },
  {
    id: 'origin',
    title: '2. Origin and personal vision',
    summary: 'Why reaction time became the design target.',
    items: [
      { title: 'The cruel variable', body: 'Survival in a heart attack or cardiac arrest depends on reaction time. Reaching a nearby hospital is hard, panic slows bystanders, and doctors have to guess what is wrong before they can act.' },
      { title: 'A smarter approach', body: 'Separate sensing from intervention, use fluid-dynamics thinking to recognise disturbed blood flow and physiological collapse immediately, and connect the patient directly to rescue.' },
      { title: 'From arm sensor to platform', body: 'Through iterative engineering critique, an arm-sensor concept evolved into a mass-producible two-module implant system (PulseNode and DoseCore), an external AI brain (HELIOS-AI) and a non-surgical patch tier (PulseNode-Lite).' },
    ],
  },
  {
    id: 'architecture',
    title: '3. Complete system architecture',
    summary: 'Four components. The AI stays outside the body.',
    intro: 'Keeping heavy computing outside the body prevents battery drain and tissue heating, simplifies safety certification, and lets every patient share a standardised hardware base.',
    items: [
      { title: 'PulseNode (Module A · implant)', body: 'Loop-recorder-scale titanium can in the left subclavicular pocket. Platinum-iridium ECG electrodes, optical PPG/NIRS window, bio-impedance electrodes, 3D accelerometer/gyroscope, temperature sensor and an optional perivascular Doppler sleeve over the left subclavian artery. Continuously captures rhythm, wave-reflection surrogates, perfusion, motion and thermal baselines.' },
      { title: 'PulseNode-Lite (non-surgical patch)', body: 'Breathable adhesive sticker on the upper left chest, disposable over 7–30 days. Dry-gel single-lead ECG, optical PPG, thermistor, 3D motion sensor and a BLE micro-radio on a thin cell. Serves post-discharge monitoring, lower-cost markets and safe real-world training of HELIOS-AI.' },
      { title: 'DoseCore (Module B · responder)', body: 'Titanium/polymer shell anchored in the right upper chest or inner upper arm with a refillable needle-septum port. Isolated pacing/defibrillation lead, keyed single-use micro-reservoir cartridges, optional silicone micro-catheter to the SVC, dual-clock hardware watchdog and cryptographic lock. Executes only profile-locked, consensus-verified rescues.' },
      { title: 'HELIOS-AI (external intelligence)', body: 'Paired edge node (phone or hub) synced to an encrypted hospital cloud. Reduced-order hemodynamic surrogate engine, longitudinal digital twin, FHIR medical vault and atomic dispatch orchestrator. Detects pre-crisis drift hours early, runs multi-layer consensus, sends A–Z hospital packets and coordinates responders.' },
    ],
  },
  {
    id: 'lite',
    title: '4. How PulseNode-Lite works',
    summary: 'A peel-and-stick tier for patients who do not need surgery.',
    items: [
      { title: 'Form', body: 'Medical-grade silicone hydrocolloid patch, roughly credit-card width and 3–4 mm thin, placed diagonally below the left collarbone on clean, dry skin.' },
      { title: 'Inside the sticker', body: 'Flexible serpentine copper-polymer traces link two hydrogel ECG pads, a skin-facing PPG window, a 3-axis accelerometer and a low-power encrypted transmitter. No needles, no drug reservoir.' },
      { title: 'How it connects', body: 'Streams the same waveform format to HELIOS-AI and triggers the identical FHIR packet, atomic ambulance claim lock and bystander alert. Ideal for 30-day post-MI recovery, elderly home monitoring and low-income clinics.' },
    ],
  },
  {
    id: 'helios',
    title: '5. How HELIOS-AI learns from scans and labs',
    summary: 'A living, personalised clinical twin.',
    items: [
      { title: 'Live physiological stream', body: 'Rolling ECG morphology, pulse-wave velocity proxies, impedance shifts, heart-rate recovery, posture and skin/core temperature baselines from PulseNode or PulseNode-Lite.' },
      { title: 'Longitudinal medical vault', body: 'X-rays, CT scans, echocardiograms, blood panels, allergy updates and pathology reports are ingested into an encrypted FHIR record, viewable instantly in an emergency. New results adjust personal risk weights, for example fluid-shift thresholds after an echo or arrhythmia risk after a flu diagnosis.' },
      { title: 'Shadow-mode calibration', body: 'For the first weeks HELIOS-AI runs silently, learning exercise, sleep and posture patterns to drive false alarms toward zero before any autonomous action is unlocked.' },
    ],
  },
  {
    id: 'matrix',
    title: '6. Emergency matrix',
    summary: 'Tailored pathways so opposing treatments can never collide.',
    intro: 'Blood thinners are strictly locked out whenever a bleed or stroke is suspected.',
    items: [
      { title: 'Cardiac arrest / VF', body: 'Subcutaneous ECG and 3D motion (electrophysiology, impulse timing). Pacing/defibrillation output coil. Immediate automated pacing or low-energy defibrillation, instant EMS atomic dispatch and bystander CPR/AED alert. No drug needed.' },
      { title: 'Acute coronary occlusion (heart attack)', body: 'ECG ST trends, PPG/NIRS and impedance with Navier-Stokes wall-shear and wave-reflection surrogates. Optional SVC micro-catheter. Shear-activated biodegradable nanocarriers (low-dose thrombolytic/antiplatelet) stay inert until high shear at a blockage; hard-locked unless strict consensus plus clinician authorization holds. Tier-1 alert and A–Z FHIR cath-lab packet.' },
      { title: 'Severe hypoglycemia', body: 'Integrated CGM port plus HRV/motion (compartmental kinetics, autonomic lag). Isolated subcutaneous reservoir in the right upper arm. Haptic/audio alarm and caregiver ping; reversible glucagon micro-dose only if unresponsive and the CGM confirms a sharp drop.' },
      { title: 'Severe anaphylaxis / shock', body: 'PPG/NIRS, bio-impedance and temperature (vasodilation, resistance drop). Dedicated epinephrine micro-pump isolated from clot lines. Metered micro-bolus only after multi-signal vasodilation plus hypotension consensus.' },
      { title: 'Ischemic / hemorrhagic stroke', body: 'Impedance/perfusion plus fall detection (hemodynamic asymmetry). Telemetry only: zero autonomous drugs. Instant stroke-centre routing; blind clot-busters physically blocked until CT rules out bleeding.' },
      { title: 'Internal bleed / trauma shock', body: 'Bio-impedance, NIRS and posture (volume depletion, perfusion collapse). Telemetry only, anticoagulants hard-locked out. Trauma-centre dispatch, bystander video triage and GPS beacon.' },
    ],
  },
  {
    id: 'workflow',
    title: '7. Closed-loop workflow and atomic dispatch',
    summary: 'Dual-track encrypted HL7 FHIR R4 packets, with SMS/satellite fallback.',
    items: [
      { title: 'Predict and sense', body: 'PulseNode or PulseNode-Lite plus the FHIR vault detect pre-crisis drift hours early, or acute collapse in seconds.' },
      { title: 'Dual-track dispatch (0–5 s)', body: 'Nearby phones receive a critical alert with AED map and zero private records. The top three capable hospitals receive the full encrypted A–Z FHIR packet: vitals, height, weight, BP, allergies, infections, medications, substance context and live waveform delta.' },
      { title: 'Atomic hospital dispatch lock', body: 'The first hospital to press ACCEPT & DISPATCH acquires a cryptographic lock; the others switch to CLAIMED. The lock auto-releases if the claiming unit stalls for more than 90 seconds.' },
      { title: 'Verified on-body rescue', body: 'Reversible pacing/defibrillation or an approved micro-dose executes only after local physiological consensus plus a rolling cryptographic key pass.' },
      { title: 'Zero-minute handoff and learning loop', body: 'Optional bystander live video previews the patient for ER doctors. Discharge scans and outcomes update the digital twin and trigger DoseCore refill.' },
    ],
  },
  {
    id: 'safety',
    title: '8. Double-mechanism safety assurances',
    summary: 'Six reinforcing safeguards with no single point of failure.',
    items: [
      { title: 'Dual-clock hardware watchdog', body: 'A non-AI timer inside DoseCore blocks release if telemetry drops, leads drift, or conflicting shock and bleed signatures appear.' },
      { title: 'Cyber-physical air-gap lock', body: 'No remote command can open the valve alone. Actuation needs local PulseNode consensus plus a single-use rolling key, backed by a mechanical one-way valve.' },
      { title: 'Physical cartridge keying', body: 'Colour- and chip-coded refill ports stop the wrong drug cartridge from being loaded.' },
      { title: 'Dead-zone mesh and voice bystander guide', body: 'If the phone is dead, PulseNode broadcasts an encrypted distress beacon to any nearby compatible device, triggering voice CPR/AED prompts.' },
      { title: 'Kinetic energy harvesting', body: 'A piezoelectric micro-harvester, duty-cycled radio and inductive backup charging extend implant life and reduce replacement surgeries.' },
      { title: 'Immutable audit ledger and green-wave routing', body: 'Every DoseCore event is timestamped for intake and regulatory review; claiming ambulances can feed priority routes into smart traffic signals where supported.' },
    ],
  },
  {
    id: 'business',
    title: '9. Phased business plan and investor roadmap',
    summary: 'Monetise software and the patch first; fund the implant through milestones.',
    items: [
      { title: 'Phase 1 · Validate (months 0–12)', body: 'Benchtop silicone artery phantom, CFD/surrogate software prototype, FHIR packet simulator and atomic dispatch app MVP. Funded by grants, university R&D partnerships and pilot hospital LOIs. Seed budget $150K–$350K.' },
      { title: 'Phase 2 · Launch Lite (years 1–3)', body: 'Commercial PulseNode-Lite rollout plus the HELIOS-AI dispatch and scan-learning dashboard. Hospital SaaS seats, per-patch consumables and patient/insurer subscriptions. Series A / regulatory $2M–$6M.' },
      { title: 'Phase 3 · Implant (years 3–7)', body: 'Pre-clinical animal studies, human safety trials and regulatory approval for PulseNode and DoseCore. Implant kits, recurring refill cartridges and reimbursement codes. Series B+ clinical $15M–$50M+.' },
      { title: 'Dual revenue engine', body: 'Hospitals pay for HELIOS-AI and Lite patches early, generating recurring SaaS cash flow and longitudinal data long before the implant clears trials.' },
      { title: 'Insurance and health-system ROI', body: 'Fewer repeat ICU admissions, no duplicate ambulance dispatches and shorter door-to-treatment times align with payer incentives.' },
      { title: 'Defensible moat', body: 'Proprietary waveform-plus-imaging data, hospital FHIR network effects and dual-key safety IP.' },
    ],
    note: 'Indicative planning ranges only, not audited vendor quotes. Update with supplier RFQs before formal fundraising.',
  },
  {
    id: 'next',
    title: '10. Immediate 90-day next steps',
    summary: 'Software twin, benchtop validation, clinical advisors.',
    items: [
      { title: 'Build the software twin', body: 'Prototype the HL7 FHIR emergency packet schema and the 3-hospital atomic claim-lock dashboard.' },
      { title: 'Benchtop validation', body: 'Run a silicone vessel and pulsatile pump testbed comparing naive threshold alarms against physics-informed wave/shear anomaly detection under noise.' },
      { title: 'Secure clinical advisors', body: 'Partner with one cardiologist and one ER dispatch lead to refine the safety lockout matrix and validate the PulseNode-Lite pilot protocol.' },
    ],
  },
]
