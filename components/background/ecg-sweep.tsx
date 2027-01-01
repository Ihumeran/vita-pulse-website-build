'use client'

import { useEffect, useRef } from 'react'
import { BEAT_SECONDS, beatPhase, ecgValue, nowSeconds } from '@/lib/heartbeat'

const SWEEP_SECONDS = BEAT_SECONDS * 4
const GAP_PX = 28

export function EcgSweep({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let ys = new Float32Array(0)
    let raf = 0

    const yFor = (v: number) => h * 0.68 - v * h * 0.55

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, Math.floor(canvas.clientWidth))
      h = Math.max(1, Math.floor(canvas.clientHeight))
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ys = new Float32Array(w).fill(Number.NaN)
      if (reduced) {
        for (let c = 0; c < w; c++) ys[c] = ecgValue(beatPhase((c / w) * SWEEP_SECONDS))
        draw(-1)
      }
    }

    const draw = (head: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = '#000000'
      ctx.globalAlpha = 0.42
      ctx.lineWidth = 1.6
      ctx.lineJoin = 'round'
      ctx.beginPath()
      let pen = false
      for (let c = 0; c < w; c++) {
        const v = ys[c]
        if (Number.isNaN(v)) {
          pen = false
          continue
        }
        if (pen) ctx.lineTo(c, yFor(v))
        else ctx.moveTo(c, yFor(v))
        pen = true
      }
      ctx.stroke()
      if (head >= 0 && !Number.isNaN(ys[head])) {
        ctx.globalAlpha = 0.8
        ctx.fillStyle = '#000000'
        ctx.beginPath()
        ctx.arc(head, yFor(ys[head]), 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let last = -1
    const frame = () => {
      const t = nowSeconds()
      const head = Math.floor(((t % SWEEP_SECONDS) / SWEEP_SECONDS) * w)
      if (last < 0) last = head
      const span = (head - last + w) % w
      for (let i = 1; i <= span; i++) {
        const c = (last + i) % w
        const back = ((head - c + w) % w) / w
        ys[c] = ecgValue(beatPhase(t - back * SWEEP_SECONDS))
      }
      for (let g = 1; g <= GAP_PX; g++) ys[(head + g) % w] = Number.NaN
      last = head
      draw(head)
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduced) raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
