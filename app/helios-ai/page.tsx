import type { Metadata } from 'next'
import { HeliosDemo } from '@/components/helios/demo/helios-demo'

export const metadata: Metadata = {
  title: 'HELIOS-AI · Demonstration',
  description: 'See how HELIOS-AI analyzes survey inputs from three test subjects, step by step.',
}

export default function HeliosPage() {
  return <HeliosDemo />
}
