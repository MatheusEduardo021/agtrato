import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Service } from '../../types'
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage'
import { MediaPlaceholder } from '../../components/PortfolioGallery/MediaPlaceholder'
import { FilmReel } from '../../components/FilmReel/FilmReel'
import { StoryCarousel } from './StoryCarousel'

/** Cada serviço ganha um "quadro" com linguagem própria: foto, filme ou story. */
export function ServiceFrame({ service, index }: { service: Service; index: number }) {
  if (service.frame === 'story' && service.stories?.length) return <StoryCarousel slides={service.stories} />
  if (service.frame === 'film' && service.video) return <FilmReel video={service.video} />

  const media = service.image ? (
    <ResponsiveImage
      picture={service.image}
      alt={service.imageAlt ?? service.title}
      sizes="(min-width: 1024px) 35vw, 80vw"
      imgClassName="size-full object-cover transition-transform duration-[1.4s] ease-cinema group-hover:scale-105"
    />
  ) : (
    <MediaPlaceholder variant={index * 2} label="Inserir imagem real" />
  )

  if (service.frame === 'film') return <FilmFrame>{media}</FilmFrame>
  if (service.frame === 'story') return <StoryFrame>{media}</StoryFrame>
  return <PhotoFrame>{media}</PhotoFrame>
}

function PhotoFrame({ children }: { children: React.ReactNode }) {
  const corner = 'absolute size-5 border-sand/70'
  return (
    <div className="relative mx-auto w-full max-w-md p-4">
      <span className={`${corner} top-0 left-0 border-t border-l`} />
      <span className={`${corner} top-0 right-0 border-t border-r`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} right-0 bottom-0 border-r border-b`} />
      <div className="aspect-[4/5] overflow-hidden">{children}</div>
      <div className="eyebrow mt-3 flex justify-between text-[0.58rem] text-sand/60">
        <span>Still</span>
        <span>4 : 5</span>
      </div>
    </div>
  )
}

function useTimecode() {
  const reduce = useReducedMotion()
  const [frames, setFrames] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => setFrames((f) => f + 1), 1000 / 24)
    return () => window.clearInterval(t)
  }, [reduce])
  const s = Math.floor(frames / 24)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `00:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames % 24)}`
}

function FilmFrame({ children }: { children: React.ReactNode }) {
  const timecode = useTimecode()
  return (
    <div className="relative w-full">
      <div className="relative aspect-video overflow-hidden bg-black">
        <div className="absolute inset-x-0 top-[9%] bottom-[9%]">{children}</div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[9%] bg-black/80" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[9%] bg-black/80" />
        <div className="pointer-events-none absolute top-[12%] left-4 flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.2em] text-cream">
          <span className="size-2 animate-pulse rounded-full bg-red-500" /> REC
        </div>
        <div className="pointer-events-none absolute top-[12%] right-4 font-mono text-[0.65rem] text-cream/80 tabular-nums">
          {timecode}
        </div>
      </div>
      <div className="eyebrow mt-3 flex justify-between text-[0.58rem] text-sand/60">
        <span>Motion</span>
        <span>16 : 9</span>
      </div>
    </div>
  )
}

function StoryFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[62%] max-w-[17rem] sm:w-[48%] lg:w-[62%]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.75rem] border border-cream/15 bg-black p-1.5">
        <div className="relative size-full overflow-hidden rounded-[1.4rem]">
          {children}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-cream/30">
                <motion.span
                  className="block h-full origin-left bg-cream"
                  initial={{ scaleX: i === 0 ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 4, delay: i * 4, ease: 'linear', repeat: Infinity, repeatDelay: 8 }}
                />
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute top-6 left-3 flex items-center gap-2">
            <span className="size-6 rounded-full border border-cream/60 bg-slate" />
            <span className="text-[0.65rem] font-semibold text-cream">agtrato</span>
            <span className="text-[0.6rem] text-cream/60">agora</span>
          </div>
        </div>
      </div>
      <div className="eyebrow mt-3 flex justify-between text-[0.58rem] text-sand/60">
        <span>Real time</span>
        <span>9 : 16</span>
      </div>
    </div>
  )
}
