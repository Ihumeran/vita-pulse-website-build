import { existsSync } from 'node:fs'
import path from 'node:path'
import { MODEL_SLOTS, SYNOPSIS_PDF, problemImageSrc, type ModelKey } from './media-manifest'
import { PROBLEMS } from './content'

const publicPath = (src: string) => path.join(process.cwd(), 'public', decodeURI(src))

export type MediaAvailability = {
  models: Record<ModelKey, string | null>
  problemImages: Record<string, string | null>
  synopsisAvailable: boolean
}

export function getMediaAvailability(): MediaAvailability {
  const models = Object.fromEntries(
    Object.entries(MODEL_SLOTS).map(([key, slot]) => [key, existsSync(publicPath(slot.src)) ? encodeURI(slot.src) : null]),
  ) as Record<ModelKey, string | null>

  const problemImages = Object.fromEntries(
    PROBLEMS.map((p) => {
      const src = problemImageSrc(p.slug)
      return [p.slug, existsSync(publicPath(src)) ? src : null]
    }),
  )

  return {
    models,
    problemImages,
    synopsisAvailable: existsSync(publicPath(SYNOPSIS_PDF)),
  }
}
