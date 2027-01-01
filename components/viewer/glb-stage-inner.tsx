'use client'

import { Component, Suspense, useMemo, useRef, type ComponentRef, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox, useGLTF } from '@react-three/drei'
import { Box3, Vector3, type Group } from 'three'

export type FallbackShape = 'pill' | 'responder' | 'heart'
export type OrbitControlsImpl = ComponentRef<typeof OrbitControls>

const TARGET_SIZE = 2.4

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
  const { object, scale, offset } = useMemo(() => {
    const clone = scene.clone(true)
    const box = new Box3().setFromObject(clone)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const maxDim = Math.max(size.x, size.y, size.z) || 1
    return { object: clone, scale: TARGET_SIZE / maxDim, offset: center.multiplyScalar(-1) }
  }, [scene])

  return (
    <group scale={scale}>
      <primitive object={object} position={offset} />
    </group>
  )
}

function ProceduralModel({ shape }: { shape: FallbackShape }) {
  const ref = useRef<Group>(null)
  useFrame((state) => {
    if (!ref.current || shape !== 'heart') return
    const beat = 1 + Math.max(0, Math.sin(state.clock.elapsedTime * 7.5)) ** 8 * 0.08
    ref.current.scale.setScalar(beat)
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

  return (
    <group ref={ref} rotation={[-0.5, 0.4, 0]}>
      <RoundedBox args={shape === 'responder' ? [2.2, 1.55, 0.42] : [2.4, 1.3, 0.34]} radius={0.18} smoothness={6}>
        {metal}
      </RoundedBox>
    </group>
  )
}

export default function GlbStageInner({
  src,
  fallback,
  autoRotate = true,
  controlsRef,
}: {
  src: string | null
  fallback: FallbackShape
  autoRotate?: boolean
  controlsRef?: RefObject<OrbitControlsImpl | null>
}) {
  const procedural = <ProceduralModel shape={fallback} />
  return (
    <Canvas camera={{ position: [0, 0.6, 4.6], fov: 36 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 5]} intensity={1.8} />
      <directionalLight position={[-5, 2, -3]} intensity={0.7} color="#dfe9f2" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[8, 1.5, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 0, 1]} scale={[1, 5, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[5, 0, 1]} scale={[1, 5, 1]} />
        <Lightformer form="circle" intensity={1} color="#bcd9ea" position={[0, -3, 3]} scale={2} />
      </Environment>
      <Suspense fallback={procedural}>
        {src ? (
          <ModelBoundary fallback={procedural}>
            <LoadedModel src={src} />
          </ModelBoundary>
        ) : (
          procedural
        )}
      </Suspense>
      <ContactShadows position={[0, -1.45, 0]} opacity={0.28} scale={7} blur={2.6} far={3} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableZoom
        enableDamping
        dampingFactor={0.08}
        minDistance={2.2}
        maxDistance={9}
        autoRotate={autoRotate}
        autoRotateSpeed={0.7}
      />
    </Canvas>
  )
}
