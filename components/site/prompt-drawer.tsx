'use client'

import { useState } from 'react'
import { Check, Copy, Wand2, X } from 'lucide-react'
import { VISUAL_PROMPTS } from '@/lib/media-manifest'

export function PromptDrawer() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)

  const copy = async (i: number, text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(i)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/10 text-muted-foreground transition-colors hover:text-foreground"
      >
        <Wand2 className="size-4" aria-hidden="true" />
        <span className="sr-only">Open visual prompt drawer</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-foreground/20" onClick={() => setOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Visual generation prompts"
            onClick={(e) => e.stopPropagation()}
            className="glass flex h-full w-full max-w-md flex-col gap-6 overflow-y-auto border-l border-foreground/10 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Developer</p>
                <h2 className="text-lg font-semibold">Generate / Refresh Visual Prompts</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Run these in Nano Banana or Veo, then drop results into{' '}
                  <code className="font-mono text-xs">/public/uploads/images/</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <ul className="flex flex-col gap-3">
              {VISUAL_PROMPTS.map((p, i) => (
                <li key={p.target} className="flex flex-col gap-2 rounded-2xl border border-foreground/10 bg-background/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{p.target}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-telemetry">{p.tool}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.prompt}</p>
                  <button
                    type="button"
                    onClick={() => copy(i, p.prompt)}
                    className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-foreground"
                  >
                    {copied === i ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                    {copied === i ? 'Copied' : 'Copy prompt'}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </>
  )
}
