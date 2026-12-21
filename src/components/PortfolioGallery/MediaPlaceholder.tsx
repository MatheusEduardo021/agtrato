import { ImagePlus } from 'lucide-react'
import degrade from '../../assets/brand/degrade.jpg?picture'
import monogramCream from '../../assets/brand/monogram-cream.png?logo'
import monogramInk from '../../assets/brand/monogram-ink.png?logo'
import { ResponsiveImage } from '../ResponsiveImage/ResponsiveImage'

interface MediaPlaceholderProps {
  label: string
  /** Alterna enquadramentos e tons da paleta para que os espaços não fiquem idênticos */
  variant?: number
  className?: string
}

const positions = ['20% 30%', '70% 20%', '45% 80%', '85% 60%', '10% 70%', '55% 40%']
const tones = ['gradient', 'sand', 'gradient', 'slate'] as const

/**
 * SOLUÇÃO TEMPORÁRIA — espaço reservado para fotos/vídeos que ainda não foram enviados.
 * Usa o degradê, a paleta e o símbolo oficiais e exibe um aviso claro de substituição.
 */
export function MediaPlaceholder({ label, variant = 0, className = '' }: MediaPlaceholderProps) {
  const tone = tones[variant % tones.length]
  const light = tone === 'sand'
  const bg = { gradient: 'bg-ink-2', sand: 'bg-sand', slate: 'bg-slate' }[tone]

  return (
    <div className={`grain relative isolate size-full overflow-hidden ${bg} ${className}`} data-placeholder>
      {tone === 'gradient' && (
        <>
          <ResponsiveImage
            picture={degrade}
            alt=""
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="absolute inset-0 -z-10"
            imgClassName="size-full scale-150 object-cover opacity-80"
            imgStyle={{ objectPosition: positions[variant % positions.length] }}
          />
          <div className="absolute inset-0 -z-10 bg-ink/30" />
        </>
      )}
      <ResponsiveImage
        picture={light ? monogramInk : monogramCream}
        alt=""
        sizes="200px"
        className={`absolute top-1/2 left-1/2 w-[34%] max-w-40 -translate-x-1/2 -translate-y-1/2 ${light ? 'opacity-15' : 'opacity-25'}`}
        imgClassName="h-auto w-full"
      />
      <div
        className={`absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-full border border-dashed px-3 py-2 text-[0.55rem] font-semibold tracking-[0.1em] uppercase backdrop-blur-sm sm:text-[0.6rem] sm:tracking-[0.18em] ${
          light ? 'border-ink/40 bg-cream/50 text-ink/80' : 'border-cream/35 bg-ink/50 text-cream/80'
        }`}
      >
        <ImagePlus className="size-3.5 shrink-0" aria-hidden />
        <span className="truncate">{label}</span>
      </div>
    </div>
  )
}
