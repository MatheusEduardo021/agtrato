import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause } from 'lucide-react'
import type { StorySlide } from '../../types'
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage'
import avatar from '../../assets/brand/monogram-cream.png?logo'

/** Tempo de cada story, como no Instagram */
const DURATION = 5000
/** Segurar o dedo por mais que isso conta como "pausar", não como toque */
const HOLD_MS = 220

/**
 * Celular com stories de verdade:
 * - avança sozinho a cada 5 s (só enquanto está visível na tela);
 * - toque/clique na direita avança, na esquerda volta;
 * - segurar pausa; setas do teclado também navegam;
 * - com "reduzir movimento" ativado, não avança sozinho.
 */
export function StoryCarousel({ slides }: { slides: StorySlide[] }) {
  const total = slides.length
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const [hovered, setHovered] = useState(false)

  const rootRef = useRef<HTMLDivElement>(null)
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])
  const elapsed = useRef(0)
  const pressStart = useRef(0)
  const wasHold = useRef(false)

  const inView = useInView(rootRef, { amount: 0.5 })
  const reduce = useReducedMotion()
  const playing = inView && !held && !reduce

  const go = useCallback(
    (dir: 1 | -1) => {
      elapsed.current = 0
      setIndex((i) => (i + dir + total) % total)
    },
    [total],
  )

  // Barras: anteriores cheias, seguintes vazias, a atual é animada pelo loop abaixo
  // (layout effect: aplica antes da pintura, sem piscar a barra cheia)
  useLayoutEffect(() => {
    barRefs.current.forEach((bar, i) => {
      if (!bar) return
      const full = i < index || (reduce && i === index)
      bar.style.transform = `scaleX(${full ? 1 : i === index ? elapsed.current / DURATION : 0})`
    })
  }, [index, reduce])

  // Loop de progresso (requestAnimationFrame, sem re-render a cada quadro)
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      // limita o salto quando a aba volta do segundo plano
      elapsed.current += Math.min(now - last, 1000)
      last = now
      const bar = barRefs.current[index]
      if (bar) bar.style.transform = `scaleX(${Math.min(elapsed.current / DURATION, 1)})`
      if (elapsed.current >= DURATION) go(1)
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, index, go])

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return
    pressStart.current = performance.now()
    wasHold.current = false
    setHeld(true)
  }
  const onPointerUp = () => {
    if (performance.now() - pressStart.current > HOLD_MS) wasHold.current = true
    setHeld(false)
  }
  const onTap = (dir: 1 | -1) => () => {
    if (wasHold.current) {
      wasHold.current = false
      return
    }
    go(dir)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
  }

  const tapZone =
    'absolute inset-y-0 z-10 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cream/70'

  return (
    <div className="relative mx-auto w-[62%] max-w-[17rem] sm:w-[48%] lg:w-[62%]">
      <div
        ref={rootRef}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Stories da TRATO"
        onKeyDown={onKeyDown}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => {
          setHovered(false)
          setHeld(false)
        }}
        className="group/story relative aspect-[9/16] touch-manipulation overflow-hidden rounded-[1.75rem] border border-cream/15 bg-black p-1.5 select-none"
      >
        <div className="relative size-full overflow-hidden rounded-[1.4rem] bg-ink">
          {slides.map((slide, i) => (
            <div
              key={i}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            >
              <ResponsiveImage
                picture={slide.image}
                alt={slide.alt}
                sizes="(min-width: 1024px) 17rem, 62vw"
                className="block size-full"
                imgClassName={`size-full object-cover transition-transform duration-[5s] ease-linear ${
                  i === index && !reduce ? 'scale-[1.06]' : 'scale-100'
                }`}
              />
            </div>
          ))}

          {/* sombra para dar leitura às barras e ao nome, como no app */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />

          <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex gap-1">
            {slides.map((_, i) => (
              <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35 shadow-[0_0_2px_rgba(0,0,0,0.35)]">
                <span
                  ref={(el) => {
                    barRefs.current[i] = el
                  }}
                  className="block h-full origin-left bg-white will-change-transform"
                />
              </span>
            ))}
          </div>

          <div className="pointer-events-none absolute top-6 right-3 left-3 z-20 flex items-center gap-2">
            <span className="grid size-6 place-items-center overflow-hidden rounded-full border border-cream/60 bg-slate">
              <ResponsiveImage picture={avatar} alt="" sizes="24px" imgClassName="size-3.5 object-contain" />
            </span>
            <span className="text-[0.65rem] font-semibold text-cream">agtrato</span>
            <span className="text-[0.6rem] text-cream/70">agora</span>
            {held && <Pause aria-hidden className="ml-auto size-3.5 text-cream" fill="currentColor" />}
          </div>

          {/* zonas de toque: 1/3 esquerdo volta, 2/3 direitos avançam */}
          <button
            type="button"
            aria-label="Story anterior"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClick={onTap(-1)}
            className={`${tapZone} left-0 w-1/3`}
          >
            <ChevronLeft
              aria-hidden
              className={`absolute top-1/2 left-2 size-7 -translate-y-1/2 rounded-full bg-black/30 p-1 text-cream backdrop-blur-sm transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
            />
          </button>
          <button
            type="button"
            aria-label="Próximo story"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClick={onTap(1)}
            className={`${tapZone} right-0 w-2/3`}
          >
            <ChevronRight
              aria-hidden
              className={`absolute top-1/2 right-2 size-7 -translate-y-1/2 rounded-full bg-black/30 p-1 text-cream backdrop-blur-sm transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}
            />
          </button>

          <p className="sr-only" aria-live="polite">
            Story {index + 1} de {total}: {slides[index]?.alt}
          </p>
        </div>
      </div>
      <div className="eyebrow mt-3 flex justify-between gap-4 text-[0.58rem] whitespace-nowrap text-sand/60">
        <span>
          Toque <span aria-hidden>→</span>
        </span>
        <span className="tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
