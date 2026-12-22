import type { Service } from '../types'
import fotoFotografia from '../assets/images/fotografia-cirurgia.jpg?picture'
import filme from '../assets/videos/gala-de-novela.mp4'
import filmeCapa from '../assets/videos/gala-de-novela-capa.jpg?picture'
import story01 from '../assets/images/stories/story-01.jpg?picture'
import story02 from '../assets/images/stories/story-02.jpg?picture'
import story03 from '../assets/images/stories/story-03.jpg?picture'
import story04 from '../assets/images/stories/story-04.jpg?picture'
import story05 from '../assets/images/stories/story-05.jpg?picture'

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
    image: fotoFotografia,
    imageAlt: 'Cirurgião em preto e branco, de máscara e lupa, durante um procedimento, com fumaça iluminada ao fundo',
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
    video: {
      src: filme,
      poster: filmeCapa,
      alt: 'Vídeo vertical de um homem de smoking preto e gravata-borboleta verde, em poses e detalhes de cena',
    },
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
    // Ordem dos stories no celular. Para trocar, edite esta lista (veja o README).
    stories: [
      { image: story01, alt: 'Sacola branca da marca LORE amarrada com um lenço floral laranja e azul' },
      { image: story02, alt: 'Mão segurando uma bolsa de bambu entre vestidos com estampa floral laranja e rosa' },
      { image: story03, alt: 'Manequins vestindo peças com estampa floral azul e laranja' },
      { image: story04, alt: 'Bolo de chocolate decorado com folhas douradas sobre suporte de cristal' },
      { image: story05, alt: 'Detalhe de renda off-white em tecido drapeado' },
    ],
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
