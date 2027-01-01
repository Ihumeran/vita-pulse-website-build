'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import {
  Activity,
  AudioLines,
  BookOpen,
  BrainCircuit,
  FileText,
  HeartPulse,
  MonitorPlay,
  Radar,
  Syringe,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export const DOCK_TABS: { id: string; label: string; hint: string; icon: LucideIcon }[] = [
  { id: 'introduction', label: 'Introduction', hint: 'What Vita Pulse is', icon: BookOpen },
  { id: 'problem', label: 'Problem', hint: '12 cardiac emergencies', icon: HeartPulse },
  { id: 'helios', label: 'HELIOS AI', hint: 'Reasoning layer', icon: BrainCircuit },
  { id: 'vocaloid', label: 'Vocaloid', hint: 'Voice guidance', icon: AudioLines },
  { id: 'lusco', label: 'Lusco', hint: 'Telemetry companion', icon: Radar },
  { id: 'pulsenode', label: 'PulseNode', hint: 'Module A · Sensing', icon: Activity },
  { id: 'dosecore', label: 'DoseCore', hint: 'Module B · Response', icon: Syringe },
  { id: 'how-it-works', label: 'How It Works', hint: 'Sensing to delivery', icon: Workflow },
  { id: 'simulation', label: 'Simulation', hint: '3D web-sim', icon: MonitorPlay },
  { id: 'synopsis', label: 'Synopsis', hint: 'Full blueprint', icon: FileText },
]

function DockItem({
  tab,
  mouseX,
  active,
}: {
  tab: (typeof DOCK_TABS)[number]
  mouseX: MotionValue<number>
  active: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const distance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect || val === Infinity) return 999
    return val - rect.left - rect.width / 2
  })
  const sizeRaw = useTransform(distance, [-140, 0, 140], [44, 64, 44])
  const size = useSpring(sizeRaw, { mass: 0.1, stiffness: 180, damping: 14 })
  const Icon = tab.icon

  return (
    <motion.a
      ref={ref}
      href={`#${tab.id}`}
      style={{ width: size, height: size }}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'group relative flex shrink-0 items-center justify-center rounded-2xl border transition-colors',
        active
          ? 'border-foreground/10 bg-foreground text-background'
          : 'border-foreground/10 bg-background/70 text-foreground hover:bg-background',
      )}
    >
      <Icon className="size-[42%]" aria-hidden="true" />
      <span className="sr-only">{tab.label}</span>
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-foreground/10 bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
      >
        {tab.label}
        <span className="ml-1.5 text-muted-foreground">{tab.hint}</span>
      </span>
      {active && <span className="absolute -bottom-1.5 size-1 rounded-full bg-foreground" aria-hidden="true" />}
    </motion.a>
  )
}

export function MacDock() {
  const mouseX = useMotionValue(Infinity)
  const [active, setActive] = useState(DOCK_TABS[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )
    DOCK_TABS.forEach((t) => {
      const el = document.getElementById(t.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const activeTab = DOCK_TABS.find((t) => t.id === active)

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-3 md:bottom-6"
    >
      <span className="glass rounded-full border border-foreground/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:hidden">
        {activeTab?.label}
      </span>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="glass no-scrollbar flex h-[68px] max-w-full items-end gap-2 overflow-x-auto rounded-3xl border border-foreground/10 px-3 pb-3 shadow-[0_20px_60px_-20px_rgb(15_23_42/0.35)] md:h-[76px] md:overflow-visible"
      >
        {DOCK_TABS.map((tab) => (
          <DockItem key={tab.id} tab={tab} mouseX={mouseX} active={tab.id === active} />
        ))}
      </motion.div>
    </nav>
  )
}
