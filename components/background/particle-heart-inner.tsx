'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, type Group } from 'three'
import { beatPhase, nowSeconds, pulseEnvelope } from '@/lib/heartbeat'

const COUNT = 5200

function heartField(x: number, y: number, z: number) {
  const a = x * x + (9 / 4) * y * y + z * z - 1
  return a * a * a - x * x * z * z * z - (9 / 80) * y * y * z * z * z
}

function buildGeometry() {
  const positions = new Float32Array(COUNT * 3)
  let n = 0
  let tries = 0
  while (n < COUNT && tries < 2_000_000) {
    tries++
    const x = Math.random() * 3 - 1.5
    const y = Math.random() * 2 - 1
    const z = Math.random() * 3 - 1.5
    const f = heartField(x, y, z)
    const shell = f <= 0 && f > -0.035
    const interior = f <= 0 && Math.random() < 0.012
    if (!shell && !interior) continue
    positions.set([x, z, y * 0.9], n * 3)
    n++
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions.subarray(0, n * 3), 3))
  return geometry
}

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.55)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return new CanvasTexture(c)
}

function HeartPoints({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const geometry = useMemo(buildGeometry, [])
  const sprite = useMemo(glowTexture, [])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(() => {
    const g = group.current
    if (!g) return
    const t = nowSeconds()
    const beat = reduced ? 0 : pulseEnvelope(beatPhase(t))
    g.scale.setScalar(1 + beat * 0.07)
    const targetY = pointer.current.x * 0.45 + (reduced ? 0 : Math.sin(t * 0.25) * 0.15)
    const targetX = pointer.current.y * 0.25
    g.rotation.y += (targetY - g.rotation.y) * 0.04
    g.rotation.x += (targetX - g.rotation.x) * 0.04
  })

  return (
    <group ref={group}>
      <points geometry={geometry}>
        <pointsMaterial
          map={sprite}
          color="#e0455c"
          size={0.05}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  )
}

export default function ParticleHeartInner() {
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 40 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: false }}>
      <HeartPoints reduced={reduced} />
    </Canvas>
  )
}
