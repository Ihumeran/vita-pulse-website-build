'use client'

import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

type SafeImageProps = {
  src: string | null
  alt: string
  className?: string
  imgClassName?: string
  fallbackLabel?: string
}

export function SafeImage({ src, alt, className, imgClassName, fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-secondary text-muted-foreground',
          className,
        )}
      >
        <ImageOff className="size-5" aria-hidden="true" />
        <span className="px-4 text-center font-mono text-[11px] uppercase tracking-widest">
          {fallbackLabel ?? 'Awaiting upload'}
        </span>
      </div>
    )
  }

  return (
    <div className={cn('overflow-hidden', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src || '/placeholder.svg'}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={cn('size-full object-cover', imgClassName)}
      />
    </div>
  )
}
