export type Picture = ImagetoolsPicture

export interface NavItem {
  label: string
  href: `#${string}`
}

export interface Contact {
  id: string
  name: string
  firstName: string
  /** Número no formato internacional, apenas dígitos (ex.: 5583999999999) */
  phone: string
  /** Número formatado para exibição */
  phoneDisplay: string
  whatsappUrl: string
}

export type ServiceId = 'fotografia' | 'video' | 'storymaker'

export interface Service {
  id: ServiceId
  number: string
  title: string
  tagline: string
  items: string[]
  /** Formato do quadro visual que representa o serviço */
  frame: 'photo' | 'film' | 'story'
  /** Imagem real do serviço — opcional até o material ser enviado */
  image?: Picture
  /** Texto alternativo da imagem (acessibilidade). */
  imageAlt?: string
  /** Sequência de stories (só para o quadro `story`): vira um carrossel tocável */
  stories?: StorySlide[]
  /** Vídeo vertical (só para o quadro `film`): toca dentro do quadro de cinema */
  video?: ServiceVideo
}

export interface ServiceVideo {
  /** MP4 (H.264) 9:16 */
  src: string
  poster: Picture
  alt: string
}

export interface StorySlide {
  image: Picture
  alt: string
}

export type PortfolioCategory = ServiceId

export type AspectRatio = 'portrait' | 'landscape' | 'square' | 'story' | 'wide'

interface PortfolioBase {
  id: string
  category: PortfolioCategory
  /** Título curto exibido no hover e no lightbox */
  title: string
  /** Texto alternativo (acessibilidade) */
  alt: string
  aspect: AspectRatio
}

export interface PortfolioImage extends PortfolioBase {
  type: 'image'
  image: Picture
  /** Ponto de foco do corte na galeria (object-position). Padrão: centro */
  focus?: string
}

export interface PortfolioVideo extends PortfolioBase {
  type: 'video'
  /** URL do arquivo de vídeo (mp4/webm), importado de src/assets/videos */
  src: string
  /** Capa: aparece antes de tocar */
  poster: Picture
  /** Toca sozinho e sem som na galeria (os demais só tocam no play) */
  autoplay?: boolean
  /** Exibe no quadro de cinema (FilmReel) em vez do card comum */
  cinema?: boolean
}

/** Espaço reservado: aparece enquanto o material real não é adicionado */
export interface PortfolioPlaceholder extends PortfolioBase {
  type: 'placeholder'
}

export type PortfolioItem = PortfolioImage | PortfolioVideo | PortfolioPlaceholder

export interface Differential {
  title: string
  text: string
}
