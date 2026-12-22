import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PortfolioItem } from '../../types'
import { serviceLabels } from '../../data/services'
import { useKey } from '../../hooks/useKey'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { ResponsiveImage } from '../ResponsiveImage/ResponsiveImage'
import { MediaPlaceholder } from './MediaPlaceholder'
import { aspectClass } from './aspect'

interface LightboxProps {
  items: PortfolioItem[]
  index: number | null
  /** Toca o vídeo ao abrir (a pessoa clicou nele); ao navegar pelas setas, fica parado */
  autoPlay: boolean
  onClose: () => void
  onChange: (index: number) => void
}

const ease = [0.22, 1, 0.36, 1] as const

export function Lightbox({ items, index, autoPlay, onClose, onChange }: LightboxProps) {
  const open = index !== null
  const closeRef = useRef<HTMLButtonElement>(null)
  const total = items.length
  const go = (delta: number) => index !== null && onChange((index + delta + total) % total)

  useLockBodyScroll(open)
  useKey({ Escape: onClose, ArrowRight: () => go(1), ArrowLeft: () => go(-1) }, open)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    return () => previous?.focus()
  }, [open])

  const item = index !== null ? items[index] : null

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização: ${item.title}`}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
        >
          <div className="container-page flex h-20 shrink-0 items-center justify-between text-cream" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-sand/70 tabular-nums">
              {String(index! + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar visualização"
              className="grid size-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-ink"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                className="flex max-h-full items-center justify-center"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease }}
                onClick={(e) => e.stopPropagation()}
              >
                <LightboxMedia item={item} autoPlay={autoPlay} />
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <NavButton side="left" onClick={() => go(-1)} />
                <NavButton side="right" onClick={() => go(1)} />
              </>
            )}
          </div>

          <div className="container-page flex h-20 shrink-0 items-center justify-between gap-4 text-cream" onClick={(e) => e.stopPropagation()}>
            <p className="font-display text-xl">{item.title}</p>
            <p className="eyebrow text-sand/70">{serviceLabels[item.category]}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function LightboxMedia({ item, autoPlay }: { item: PortfolioItem; autoPlay: boolean }) {
  const box = 'max-h-[calc(100svh-11rem)] max-w-full'
  if (item.type === 'image') {
    return (
      <ResponsiveImage
        picture={item.image}
        alt={item.alt}
        sizes="90vw"
        loading="eager"
        imgClassName={`${box} h-auto w-auto object-contain`}
      />
    )
  }
  if (item.type === 'video') {
    return (
      <video
        src={item.src}
        poster={item.poster.img.src}
        controls
        autoPlay={autoPlay}
        playsInline
        preload="metadata"
        className={`${box} h-auto w-auto`}
      >
        {item.alt}
      </video>
    )
  }
  return (
    <div className={`${aspectClass[item.aspect]} h-[min(70svh,40rem)] max-w-[90vw]`}>
      <MediaPlaceholder label="Material a ser enviado pela agência" />
    </div>
  )
}

function NavButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      aria-label={side === 'left' ? 'Anterior' : 'Próximo'}
      className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-cream/20 bg-ink/50 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink ${
        side === 'left' ? 'left-2 sm:left-6' : 'right-2 sm:right-6'
      }`}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  )
}
