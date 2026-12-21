import logoInk from '../../assets/brand/logo-ink.png?logo'
import logoSand from '../../assets/brand/logo-sand.png?logo'
import { ResponsiveImage } from '../ResponsiveImage/ResponsiveImage'

interface LogoProps {
  /** `light` para fundos escuros, `dark` para fundos claros */
  tone?: 'light' | 'dark'
  className?: string
  eager?: boolean
}

/** Logotipo oficial (arquivo original do Drive, sem alterações de forma). */
export function Logo({ tone = 'light', className = 'h-9 w-auto', eager }: LogoProps) {
  return (
    <ResponsiveImage
      picture={tone === 'light' ? logoSand : logoInk}
      alt="TRATO Agência Digital"
      sizes="240px"
      loading={eager ? 'eager' : 'lazy'}
      imgClassName={className}
    />
  )
}
