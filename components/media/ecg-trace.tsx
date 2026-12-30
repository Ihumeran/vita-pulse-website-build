'use client'

import { useEffect, useRef } from 'react'

export type Rhythm = 'normal' | 'af' | 'vf' | 'stemi' | 'brady'

type EcgTraceProps = {
  className?: string
  rhythm?: Rhythm
  bpm?: number
  paused?: boolean
  color?: string
  lineWidth?: number
  speed?: number
}

function beatShape(t: number, rhythm: Rhythm): number {
  // t is phase within one beat, 0..1
  const g = (c: number, w: number, a: number) => a * Math.exp(-((t - c) ** 2) / (2 * w * w))
  const p = rhythm === 'af' ? 0 : g(0.16, 0.022, 0.12)
  const q = g(0.3, 0.008, -0.1)
  const r = g(0.33, 0.01, 1)
  const s = g(0.36, 0.01, -0.22)
  const stElevation = rhythm === 'stemi' && t > 0.37 && t < 0.52 ? 0.22 : 0
  const tw = g(0.56, 0.04, rhythm === 'stemi' ? 0.34 : 0.22)
  return p + q + r + s + stElevation + tw
}

export function EcgTrace({
  className,
  rhythm = 'normal',
  bpm = 72,
  paused = false,
  color = 'oklch(0.6 0.11 215)',
  lineWidth = 1.6,
  speed = 120,
}: EcgTraceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const state = useRef({ rhythm, bpm, paused, color })
  state.current = { rhythm, bpm, paused, color }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let raf = 0
    let x = 0
    let phase = 0
    let lastY = 0
    let last = performance.now()
    let nextBeatLength = 1

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      x = 0
      lastY = height / 2
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const sample = (dtSec: number) => {
      const { rhythm: r, bpm: b } = state.current
      if (r === 'vf') {
        phase += dtSec
        return (
          Math.sin(phase * 31) * 0.28 + Math.sin(phase * 47 + 1.3) * 0.18 + Math.sin(phase * 13) * 0.12
        )
      }
      const beatSec = (60 / b) * nextBeatLength
      phase += dtSec / beatSec
      if (phase >= 1) {
        phase -= 1
        nextBeatLength = r === 'af' ? 0.6 + Math.random() * 0.8 : 1
      }
      const fib = r === 'af' ? Math.sin(performance.now() / 23) * 0.03 : 0
      return beatShape(phase, r) + fib
    }

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!state.current.paused) {
        const steps = Math.max(1, Math.round(dt * speed))
        const stepDt = dt / steps
        ctx.lineWidth = lineWidth
        ctx.lineCap = 'round'
        ctx.strokeStyle = state.current.color
        for (let i = 0; i < steps; i++) {
          const v = sample(stepDt)
          const y = height * 0.62 - v * height * 0.42
          const nx = x + (speed * stepDt * width) / 600
          ctx.clearRect(nx, 0, 14, height)
          ctx.beginPath()
          ctx.moveTo(x, lastY)
          ctx.lineTo(nx, y)
          ctx.stroke()
          x = nx
          lastY = y
          if (x > width) {
            x = 0
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    if (reduceMotion) {
      // Draw one static strip instead of animating.
      ctx.strokeStyle = state.current.color
      ctx.lineWidth = lineWidth
      ctx.beginPath()
      for (let px = 0; px < width; px++) {
        const v = sample(1 / 240)
        const y = height * 0.62 - v * height * 0.42
        if (px === 0) ctx.moveTo(px, y)
        else ctx.lineTo(px, y)
      }
      ctx.stroke()
    } else {
      raf = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [lineWidth, speed])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
