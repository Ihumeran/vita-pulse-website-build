'use client'

import dynamic from 'next/dynamic'
import { EcgSweep } from './ecg-sweep'

const ParticleHeart = dynamic(() => import('./particle-heart-inner'), { ssr: false })

export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -right-[20vw] top-[6vh] size-[min(110vw,86vh)] opacity-60 md:right-[-4vw] md:opacity-75">
        <ParticleHeart />
      </div>
      <EcgSweep className="absolute inset-x-0 top-[52vh] h-36 w-full md:h-44" />
    </div>
  )
}
