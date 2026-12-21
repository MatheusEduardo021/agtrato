import type { AspectRatio } from '../../types'

export const aspectClass: Record<AspectRatio, string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[3/2]',
  square: 'aspect-square',
  story: 'aspect-[9/16]',
  wide: 'aspect-video',
}

/** Altura relativa (altura/largura) usada para equilibrar as colunas. */
export const aspectHeight: Record<AspectRatio, number> = {
  portrait: 5 / 4,
  landscape: 2 / 3,
  square: 1,
  story: 16 / 9,
  wide: 9 / 16,
}
