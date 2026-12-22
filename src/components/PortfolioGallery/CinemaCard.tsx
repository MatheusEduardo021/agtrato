import { motion } from 'motion/react'
import type { PortfolioVideo } from '../../types'
import { serviceLabels } from '../../data/services'
import { FilmReel } from '../FilmReel/FilmReel'

interface CinemaCardProps {
  item: PortfolioVideo
  /** Dentro de uma coluna do mosaico (menor, com controles reduzidos) */
  compact?: boolean
  suspended: boolean
  onOpen: () => void
}

/** Vídeo vertical no quadro de cinema, com a mesma legenda dos outros cards. */
export function CinemaCard({ item, compact, suspended, onOpen }: CinemaCardProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <FilmReel
        video={item}
        compact={compact}
        suspended={suspended}
        onExpand={onOpen}
        caption={
          <figcaption className="mt-3 flex items-baseline justify-between gap-4">
            <span className="font-display text-base leading-tight text-ink sm:text-lg">{item.title}</span>
            <span className="eyebrow shrink-0 text-[0.58rem] text-slate">{serviceLabels[item.category]}</span>
          </figcaption>
        }
      />
    </motion.figure>
  )
}
