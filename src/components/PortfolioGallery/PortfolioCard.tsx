import { useRef } from 'react'
import { motion } from 'motion/react'
import { Maximize2, Play } from 'lucide-react'
import type { PortfolioItem } from '../../types'
import { serviceLabels } from '../../data/services'
import { ResponsiveImage } from '../ResponsiveImage/ResponsiveImage'
import { MediaPlaceholder } from './MediaPlaceholder'
import { aspectClass } from './aspect'

const shortLabel = { fotografia: 'foto', video: 'vídeo', storymaker: 'story' } as const

interface PortfolioCardProps {
  item: PortfolioItem
  index: number
  onOpen: () => void
}

export function PortfolioCard({ item, index, onOpen }: PortfolioCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const isVideo = item.type === 'video'

  // Prévia do vídeo só no hover (economiza dados; nada é baixado antes disso)
  const play = () => void videoRef.current?.play().catch(() => {})
  const stop = () => videoRef.current?.pause()

  return (
    <motion.figure
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={isVideo ? play : undefined}
        onMouseLeave={isVideo ? stop : undefined}
        onFocus={isVideo ? play : undefined}
        onBlur={isVideo ? stop : undefined}
        aria-label={`Ampliar: ${item.title} (${serviceLabels[item.category]})`}
        className={`relative block w-full cursor-zoom-in overflow-hidden bg-ink-2 ${aspectClass[item.aspect]}`}
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-cinema group-hover:scale-[1.045]">
          {item.type === 'image' && (
            <ResponsiveImage
              picture={item.image}
              alt={item.alt}
              sizes="(min-width: 1024px) 30vw, 50vw"
              className="block size-full"
              imgClassName="size-full object-cover"
            />
          )}
          {item.type === 'video' && (
            <video
              ref={videoRef}
              src={item.src}
              poster={item.poster?.img.src}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
              className="size-full object-cover"
            />
          )}
          {item.type === 'placeholder' && (
            <MediaPlaceholder variant={index} label={`Inserir ${shortLabel[item.category]}`} />
          )}
        </div>

        {isVideo && (
          <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ink/60 text-cream backdrop-blur-sm">
            <Play className="size-4 translate-x-px" fill="currentColor" aria-hidden />
          </span>
        )}

        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />
        <span className="pointer-events-none absolute top-3 left-3 grid size-9 scale-75 place-items-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 ease-cinema group-hover:scale-100 group-hover:opacity-100">
          <Maximize2 className="size-3.5" aria-hidden />
        </span>
      </button>
      <figcaption className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <span className="font-display text-base leading-tight text-ink sm:text-lg">{item.title}</span>
        <span className="eyebrow shrink-0 text-[0.58rem] text-slate">{serviceLabels[item.category]}</span>
      </figcaption>
    </motion.figure>
  )
}
