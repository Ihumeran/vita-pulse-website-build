export const BPM = 66
export const BEAT_SECONDS = 60 / BPM

export const nowSeconds = () => performance.now() / 1000

export const beatPhase = (t: number) => (t % BEAT_SECONDS) / BEAT_SECONDS

const gauss = (t: number, center: number, width: number, amp: number) =>
  amp * Math.exp(-((t - center) ** 2) / (2 * width * width))

export function ecgValue(phase: number) {
  return (
    gauss(phase, 0.16, 0.022, 0.12) +
    gauss(phase, 0.3, 0.008, -0.1) +
    gauss(phase, 0.33, 0.01, 1) +
    gauss(phase, 0.36, 0.01, -0.22) +
    gauss(phase, 0.56, 0.04, 0.22)
  )
}

export function pulseEnvelope(phase: number) {
  return gauss(phase, 0.36, 0.035, 1) + gauss(phase, 0.5, 0.05, 0.35)
}
