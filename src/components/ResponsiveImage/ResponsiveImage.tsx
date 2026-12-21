import type { CSSProperties } from 'react'
import type { Picture } from '../../types'

interface ResponsiveImageProps {
  picture: Picture
  alt: string
  sizes?: string
  className?: string
  imgClassName?: string
  imgStyle?: CSSProperties
  /** Use `eager` apenas para imagens visíveis na primeira dobra */
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
}

const MIME: Record<string, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
}

/** <picture> com AVIF/WebP + fallback, lazy loading e dimensões (evita layout shift). */
export function ResponsiveImage({
  picture,
  alt,
  sizes = '100vw',
  className,
  imgClassName,
  imgStyle,
  loading = 'lazy',
  fetchPriority,
}: ResponsiveImageProps) {
  return (
    <picture className={className}>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={MIME[format]} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={picture.img.src}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={imgClassName}
        style={imgStyle}
      />
    </picture>
  )
}
