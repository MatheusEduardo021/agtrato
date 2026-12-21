import type { Service } from '../types'

/**
 * Para adicionar uma foto real a um serviço:
 *   import foto from '../assets/images/minha-foto.jpg?picture'
 *   ...e preencha `image: foto` no serviço correspondente.
 */
export const services: Service[] = [
  {
    id: 'fotografia',
    number: '01',
    title: 'Fotografia',
    tagline: 'O instante certo, com o olhar certo.',
    frame: 'photo',
    items: [
      'Fotografia profissional',
      'Registros de eventos',
      'Fotografia de marcas e produtos',
      'Produção de imagens para redes sociais',
    ],
  },
  {
    id: 'video',
    number: '02',
    title: 'Produção de vídeos',
    tagline: 'Movimento, som e narrativa a favor da sua marca.',
    frame: 'film',
    items: [
      'Vídeos institucionais',
      'Conteúdo audiovisual',
      'Reels e vídeos para redes sociais',
      'Registros de eventos',
    ],
  },
  {
    id: 'storymaker',
    number: '03',
    title: 'Storymaker',
    tagline: 'O agora, contado enquanto acontece.',
    frame: 'story',
    items: [
      'Cobertura de eventos em tempo real',
      'Produção de stories',
      'Conteúdo espontâneo',
      'Bastidores e experiências',
    ],
  },
]

export const serviceLabels: Record<Service['id'], string> = {
  fotografia: 'Fotografia',
  video: 'Vídeos',
  storymaker: 'Storymaker',
}
