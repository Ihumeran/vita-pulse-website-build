'use client'

import { Component, Suspense, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Center, Environment, Lightformer, OrbitControls, RoundedBox, useGLTF } from '@react-three/drei'
import type { Group } from 'three'

export type FallbackShape = 'pill' | 'responder' | 'heart'

class ModelBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function LoadedModel({ src }: { src: string }) {
  const { scene } = useGLTF(src)
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}

function ProceduralModel({ shape }: { shape: FallbackShape }) {
  const ref = useRef<Group>(null)
  useFrame((state) => {
    if (!ref.current) return
    if (shape === 'heart') {
      const t = state.clock.elapsedTime
      const beat = 1 + Math.max(0, Math.sin(t * 7.5)) ** 8 * 0.08
      ref.current.scale.setScalar(beat)
    }
  })

  const metal = <meshStandardMaterial color="#c9ccd1" metalness={0.92} roughness={0.32} />

  if (shape === 'heart') {
    return (
      <group ref={ref}>
        <mesh position={[-0.35, 0.25, 0]}>
          <sphereGeometry args={[0.6, 48, 48]} />
          <meshStandardMaterial color="#b4434a" roughness={0.45} />
        </mesh>
        <mesh position={[0.35, 0.25, 0]}>
          <sphereGeometry args={[0.6, 48, 48]} />
          <meshStandardMaterial color="#b4434a" roughness={0.45} />
        </mesh>
        <mesh position={[0, -0.35, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.95, 0.95, 0.95]} />
          <meshStandardMaterial color="#a83a42" roughness={0.45} />
        </mesh>
      </group>
    )
  }

  if (shape === 'responder') {
    return (
      <group ref={ref} rotation={[-0.5, 0.4, 0]}>
        <RoundedBox args={[2.2, 1.55, 0.42]} radius={0.2} smoothness={6}>
          {metal}
        </RoundedBox>
        <mesh position={[-0.25, 0.05, 0.215]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 48]} />
          <meshStandardMaterial color="#9fb7c9" roughness={0.2} transparent opacity={0.85} />
        </mesh>
        <RoundedBox args={[0.55, 1.4, 0.38]} radius={0.15} position={[1.22, 0, 0]}>
          <meshPhysicalMaterial color="#e8eef3" transmission={0.8} roughness={0.1} thickness={0.3} />
        </RoundedBox>
      </group>
    )
  }

  return (
    <group ref={ref} rotation={[-0.5, 0.4, 0]}>
      <RoundedBox args={[2.4, 1.3, 0.34]} radius={0.17} smoothness={6}>
        {metal}
      </RoundedBox>
      <mesh position={[-0.35, 0, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 40]} />
        <meshStandardMaterial color="#1b2733" roughness={0.1} metalness={0.3} />
      </mesh>
      {[-0.85, 0.85].map((x) => (
        <RoundedBox key={x} args={[0.32, 0.85, 0.04]} radius={0.015} position={[x, 0, 0.17]}>
          <meshStandardMaterial color="#d7dadf" metalness={0.95} roughness={0.22} />
        </RoundedBox>
      ))}
    </group>
  )
}

export default function GlbStageInner({
  src,
  fallback,
  autoRotate = true,
}: {
  src: string | null
  fallback: FallbackShape
  autoRotate?: boolean
}) {
  const procedural = <ProceduralModel shape={fallback} />
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 38 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 3, 2]} scale={[6, 1, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[-4, 0, 1]} scale={[1, 4, 1]} />
        <Lightformer form="rect" intensity={1} color="#7fc4dd" position={[4, -1, 1]} scale={[1, 3, 1]} />
      </Environment>
      <Suspense fallback={procedural}>
        {src ? <ModelBoundary fallback={procedural}><LoadedModel src={src} /></ModelBoundary> : procedural}
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate={autoRotate} autoRotateSpeed={0.8} />
    </Canvas>
  )
}
