import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useInView } from 'motion/react'
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { ServiceVideo } from '../../types'
import { ResponsiveImage } from '../ResponsiveImage/ResponsiveImage'

const pad = (n: number) => String(Math.floor(n)).padStart(2, '0')
const timecode = (t: number) => `00:${pad(t / 60)}:${pad(t % 60)}:${pad((t % 1) * 30)}`

interface FilmReelProps {
  video: ServiceVideo
  /** Legenda abaixo do quadro (padrão: "Motion / 9 : 16") */
  caption?: ReactNode
  /** Versão para colunas estreitas: sem o botão pequeno de play e com margens menores */
  compact?: boolean
  /** Mostra o botão de ampliar */
  onExpand?: () => void
  /** Pausa enquanto outra camada (ex.: lightbox) está aberta */
  suspended?: boolean
}

/**
 * Vídeo vertical dentro da linguagem de cinema:
 * o quadro 16:9 com letterbox fica ao fundo e o filme 9:16 "rompe" as faixas.
 * As laterais recebem a luz do próprio vídeo, desfocada (canvas minúsculo + blur,
 * para não decodificar o vídeo duas vezes).
 *
 * Começa parado na capa e só toca quando a pessoa dá o play.
 */
export function FilmReel({ video, caption, compact = false, onExpand, suspended = false }: FilmReelProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)

  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const inView = useInView(rootRef, { amount: 0.4 })

  // Nunca toca sozinho: só pausa ao sair da tela ou quando o lightbox abre
  useEffect(() => {
    if (!inView || suspended) videoRef.current?.pause()
  }, [inView, suspended])

  const toggle = () => {
    const el = videoRef.current
    if (!el) return
    if (!el.paused) return el.pause()
    // um vídeo por vez, para os sons não se misturarem
    document.querySelectorAll<HTMLVideoElement>('video:not([data-preview])').forEach((other) => other !== el && other.pause())
    void el.play().catch(() => {})
  }

  // Timecode, progresso e luz ambiente, sem re-render a cada quadro
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let lastDraw = 0
    const tick = (now: number) => {
      const el = videoRef.current
      if (el) {
        if (timeRef.current) timeRef.current.textContent = timecode(el.currentTime)
        if (barRef.current) barRef.current.style.transform = `scaleX(${el.currentTime / (el.duration || 1)})`
        if (now - lastDraw > 80) {
          lastDraw = now
          const c = canvasRef.current
          c?.getContext('2d')?.drawImage(el, 0, 0, c.width, c.height)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const control =
    'grid size-11 place-items-center rounded-full bg-ink/55 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink'
  const corner = 'absolute size-4 border-cream/70'

  return (
    <div ref={rootRef} className="w-full">
      <div className={`relative ${compact ? 'aspect-square' : 'aspect-[4/5] sm:aspect-square'}`}>
        {/* quadro 16:9 ao fundo, com letterbox */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-1/2 aspect-video -translate-y-1/2 overflow-hidden bg-black"
        >
          <div className="absolute inset-x-0 top-[9%] bottom-[9%] overflow-hidden">
            <div className="absolute inset-0 scale-125 blur-2xl brightness-[1.9] saturate-150">
              <ResponsiveImage
                picture={video.poster}
                alt=""
                sizes="320px"
                className="absolute inset-0"
                imgClassName="size-full object-cover"
              />
              <canvas ref={canvasRef} width={36} height={64} className="absolute inset-0 size-full" />
            </div>
          </div>
        </div>

        {/* filme vertical, rompendo as faixas */}
        <div className="absolute inset-y-0 left-1/2 aspect-[9/16] -translate-x-1/2 overflow-hidden bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]">
          <ResponsiveImage
            picture={video.poster}
            alt={video.alt}
            sizes="(min-width: 1024px) 22rem, 65vw"
            className="absolute inset-0"
            imgClassName="size-full object-cover"
          />
          <video
            ref={videoRef}
            src={video.src}
            muted={muted}
            loop
            playsInline
            preload="none"
            aria-label={video.alt}
            onPlaying={() => {
              setPlaying(true)
              setStarted(true)
            }}
            onPause={() => setPlaying(false)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${started ? 'opacity-100' : 'opacity-0'}`}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent via-25% to-black/40" />

          {/* visor da câmera */}
          <div aria-hidden className="pointer-events-none absolute inset-3">
            <span className={`${corner} top-0 left-0 border-t border-l`} />
            <span className={`${corner} top-0 right-0 border-t border-r`} />
            <span className={`${corner} bottom-0 left-0 border-b border-l`} />
            <span className={`${corner} right-0 bottom-0 border-r border-b`} />
          </div>
          <div
            aria-hidden
            className={`pointer-events-none absolute flex items-center justify-between text-cream ${compact ? 'inset-x-4 top-5' : 'inset-x-6 top-6'}`}
          >
            <span className="flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.2em]">
              <span className={`size-2 rounded-full bg-red-500 ${playing ? 'animate-pulse' : 'opacity-50'}`} /> REC
            </span>
            <span ref={timeRef} className="font-mono text-[0.65rem] text-cream/80 tabular-nums">
              {timecode(0)}
            </span>
          </div>

          {/* clique em qualquer ponto do vídeo; na versão completa, o botão acessível é o da barra */}
          <button
            type="button"
            {...(compact
              ? { 'aria-label': playing ? 'Pausar vídeo' : 'Reproduzir vídeo' }
              : { tabIndex: -1, 'aria-hidden': true })}
            onClick={toggle}
            className="group/play absolute inset-0 grid cursor-pointer place-items-center outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-inset"
          >
            <span
              className={`grid size-16 place-items-center rounded-full bg-cream text-ink shadow-[0_10px_40px_-8px_rgba(0,0,0,0.7)] transition duration-500 ease-cinema group-hover/play:scale-110 ${compact ? '' : 'sm:size-20'} ${playing ? 'scale-75 opacity-0' : 'opacity-100'}`}
            >
              <Play className="size-6 translate-x-0.5 sm:size-7" fill="currentColor" />
            </span>
          </button>

          <div className={`absolute flex items-center ${compact ? 'inset-x-4 bottom-4 gap-2' : 'inset-x-6 bottom-6 gap-3'}`}>
            {!compact && (
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                className={control}
              >
                {playing ? (
                  <Pause className="size-4" fill="currentColor" aria-hidden />
                ) : (
                  <Play className="size-4 translate-x-px" fill="currentColor" aria-hidden />
                )}
              </button>
            )}
            <span aria-hidden className="h-px flex-1 bg-cream/30">
              <span ref={barRef} className="block h-full origin-left bg-cream" style={{ transform: 'scaleX(0)' }} />
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Ativar som' : 'Desativar som'}
              className={control}
            >
              {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
            </button>
            {onExpand && (
              <button type="button" onClick={onExpand} aria-label={`Ampliar vídeo: ${video.alt}`} className={control}>
                <Maximize2 className="size-4" aria-hidden />
              </button>
            )}
          </div>
        </div>
      </div>
      {caption ?? (
        <div className="eyebrow mt-3 flex justify-between text-[0.58rem] text-sand/60">
          <span>Motion</span>
          <span>9 : 16</span>
        </div>
      )}
    </div>
  )
}
