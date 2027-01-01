export type ImageSlot = {
  id: string
  src: string
  title: string
  caption: string
}

export type ModelSlot = {
  id: string
  src: string
  title: string
}

export const IMAGE_SLOTS = {
  moduleAProduct: {
    id: 'module-a-product',
    src: '/uploads/images/module-a-product.png',
    title: 'PulseNode — PN-M01-A',
    caption: 'Module A production render. Brushed titanium shell, sapphire optical window, paired ECG electrodes.',
  },
  moduleABreakdown: {
    id: 'module-a-breakdown',
    src: '/uploads/images/module-a-breakdown.png',
    title: 'PulseNode — Exploded Assembly',
    caption: 'Ten-layer stack from titanium casing to hermetic glass-to-metal feedthroughs.',
  },
  moduleAPlacement: {
    id: 'module-a-placement',
    src: '/uploads/images/module-a-placement.png',
    title: 'PulseNode — Left Subclavicular Pocket',
    caption: 'Subcutaneous placement below the left clavicle, outside blood vessels.',
  },
  moduleBProduct: {
    id: 'module-b-product',
    src: '/uploads/images/module-b-product.png',
    title: 'DoseCore — DC-M02-B',
    caption: 'Module B production render with transcutaneous septum and clear catheter header.',
  },
  moduleBBreakdown: {
    id: 'module-b-breakdown',
    src: '/uploads/images/module-b-breakdown.png',
    title: 'DoseCore — Exploded Assembly',
    caption: 'Locked cartridge, piezo micro-pump, dual-domain interlock and pacing capacitor.',
  },
  moduleBPlacement: {
    id: 'module-b-placement',
    src: '/uploads/images/module-b-placement.png',
    title: 'DoseCore — Anatomical Placement',
    caption: '55 × 38 × 10 mm responder with micro-catheter routed toward the SVC.',
  },
  dualPlacement: {
    id: 'dual-placement',
    src: '/uploads/images/dual-placement.png',
    title: 'Dual-Module Pocket',
    caption: 'PulseNode and DoseCore nested in the left subclavicular pocket with a local sync link.',
  },
  refillSteps: {
    id: 'refill-steps',
    src: '/uploads/images/refill-steps.png',
    title: 'Transcutaneous Refill Protocol',
    caption: 'Ultrasound targeting, RFID handshake, Huber needle refill, telemetry sync.',
  },
  howPulseNode: {
    id: 'how-pulsenode',
    src: '/uploads/images/how-it-works/pulsenode-sensing.png',
    title: 'PulseNode (Module A) — Physiological Sensing Architecture',
    caption: 'Subcutaneous multi-sensor array for continuous hyperacute cardiac and hemodynamic monitoring.',
  },
  howDoseCore: {
    id: 'how-dosecore',
    src: '/uploads/images/how-it-works/dosecore-delivery.png',
    title: 'DoseCore (Module B) — Targeted Arterial Delivery',
    caption: 'Reservoir to SVC, transit through the heart, shear-activated release at a coronary blockage.',
  },
} satisfies Record<string, ImageSlot>

export const MODEL_SLOTS = {
  moduleA: { id: 'module-a', src: '/uploads/models/module-a.glb', title: 'PulseNode' },
  moduleB: { id: 'module-b', src: '/uploads/models/module-b.glb', title: 'DoseCore' },
  beatingHeart: { id: 'beating-heart', src: '/uploads/models/Beating heart.glb', title: 'Beating Heart' },
  circulatory: { id: 'circulatory', src: '/uploads/models/CirculatorySystem.glb', title: 'Circulatory System' },
  anatomicalHeart: {
    id: 'anatomical-heart',
    src: '/uploads/models/anatomical-human-heart.glb',
    title: 'Anatomical Heart',
  },
  heart3d: { id: 'heart-3d', src: '/uploads/models/human_heart_3d_model.glb', title: 'Human Heart' },
  skeleton: { id: 'skeleton', src: '/uploads/models/overview-skeleton.glb', title: 'Skeleton Overview' },
  upperLimb: { id: 'upper-limb', src: '/uploads/models/upper-limb.glb', title: 'Upper Limb' },
} satisfies Record<string, ModelSlot>

export type ModelKey = keyof typeof MODEL_SLOTS

export const SYNOPSIS_PDF = '/docs/Vita-Pulse-Synopsis.pdf'
export const SIMULATION_URL = 'https://vita-pulse-simulation-v2.ai.studio/'

export const problemImageSrc = (slug: string) => `/uploads/images/problems/${slug}.jpg`

export const VISUAL_PROMPTS = [
  {
    target: 'Intro atmospheric backdrop',
    tool: 'Nano Banana',
    prompt:
      'Ultra-minimal clinical studio backdrop, soft alabaster seamless sweep, faint cyan light catching brushed titanium edge out of focus, Apple product photography, 16:9, no text.',
  },
  {
    target: 'Module A flow diagram',
    tool: 'Nano Banana',
    prompt:
      'Clean editorial infographic: PulseNode implant (origin) → encrypted BLE relay to phone/edge gateway (transit) → HELIOS-AI cloud reasoning (target). White background, thin slate lines, cyan data packets, labeled stages, no gradients.',
  },
  {
    target: 'Placement & dressing',
    tool: 'Nano Banana',
    prompt:
      'Medical illustration of a transparent post-procedure dressing patch over the left subclavicular region, subtle skin tones, cross-section inset of subcutaneous dual-module pocket, editorial textbook style.',
  },
  {
    target: 'Hero motion loop',
    tool: 'Veo',
    prompt:
      'Slow 8-second macro dolly across a brushed titanium implant on a white plinth, soft rim light, a thin cyan ECG trace reflects across the metal, seamless loop, 24fps.',
  },
  {
    target: 'Problem card — Acute MI',
    tool: 'Nano Banana',
    prompt:
      'Editorial medical illustration of a ruptured atherosclerotic plaque forming a thrombus inside a coronary artery, muted crimson and slate palette, white background, textbook clarity.',
  },
  {
    target: 'Problem card — Ventricular Fibrillation',
    tool: 'Nano Banana',
    prompt:
      'Minimal clinical illustration of chaotic ventricular electrical activity, heart silhouette with fragmented conduction lines, slate and crimson on white.',
  },
] as const
