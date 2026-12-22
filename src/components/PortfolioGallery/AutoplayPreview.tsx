import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

interface AutoplayPreviewProps {
  src: string
  /** Pausa enquanto o lightbox está aberto */
  suspended: boolean
}

/**
 * Prévia sem som que toca sozinha enquanto o card está visível, por cima da capa.
 * Com "reduzir movimento" ativado, fica só a capa.
 */
export function AutoplayPreview({ src, suspended }: AutoplayPreviewProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Se o navegador bloquear (ex.: economia de bateria), a capa continua à mostra
    if (inView && !suspended && !reduce) void el.play().catch(() => {})
    else el.pause()
  }, [inView, suspended, reduce])

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      data-preview
      onPlaying={() => setStarted(true)}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${started ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
