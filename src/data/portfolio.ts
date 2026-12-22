import type { PortfolioItem } from '../types'
import sanfoneiro from '../assets/images/portfolio/sanfoneiro.jpg?picture'
import silhueta from '../assets/images/portfolio/silhueta-janela.jpg?picture'
import vestidoVerde from '../assets/images/portfolio/vestido-verde.jpg?picture'
import retratoNatal from '../assets/images/portfolio/retrato-natal.jpg?picture'
import story01 from '../assets/videos/storymaker-01.mp4'
import story01Capa from '../assets/videos/storymaker-01-capa.jpg?picture'
import story02 from '../assets/videos/storymaker-02.mp4'
import story02Capa from '../assets/videos/storymaker-02-capa.jpg?picture'
import video01 from '../assets/videos/video-01.mp4'
import video01Capa from '../assets/videos/video-01-capa.jpg?picture'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFÓLIO
 * ─────────────────────────────────────────────────────────────────────────────
 *  Como adicionar trabalhos (ver README, seção "Portfólio"):
 *
 *  Foto:
 *    import ensaio01 from '../assets/images/portfolio/ensaio-01.jpg?picture'
 *    { id: 'ensaio-01', type: 'image', category: 'fotografia',
 *      title: 'Nome do trabalho', alt: 'Descrição da imagem',
 *      aspect: 'portrait', image: ensaio01 }
 *
 *  Vídeo:
 *    import reel01 from '../assets/videos/reel-01.mp4'
 *    import reel01Poster from '../assets/videos/reel-01-capa.jpg?picture'
 *    { id: 'reel-01', type: 'video', category: 'video', title: '...',
 *      alt: '...', aspect: 'story', src: reel01, poster: reel01Poster }
 *
 *    Com `cinema: true`, o vídeo vertical aparece no quadro de cinema: na
 *    coluna mais curta do mosaico no desktop e em largura total no celular
 *    (deixe esses itens por último na lista).
 *
 *  `aspect` controla a composição do grid:
 *    portrait (4:5) · landscape (3:2) · square (1:1) · story (9:16) · wide (16:9)
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const portfolio: PortfolioItem[] = [
  { id: 'sanfoneiro', type: 'image', category: 'fotografia', aspect: 'portrait', title: 'Retrato com sanfona', alt: 'Músico sorrindo, de óculos com lentes laranja e microfone de cabeça, tocando sanfona contra fundo preto', image: sanfoneiro },
  { id: 'storymaker-01', type: 'video', category: 'storymaker', aspect: 'story', title: 'Brilho em verde', alt: 'Vídeo vertical de uma mulher com vestido verde bordado, colar e brincos, em retratos e detalhes', src: story01, poster: story01Capa },
  { id: 'retrato-natal', type: 'image', category: 'fotografia', aspect: 'portrait', title: 'Retrato de Natal', alt: 'Duas pessoas de roupa azul-escura sorrindo diante de uma cortina vermelha, entre árvores de Natal iluminadas', image: retratoNatal, focus: '50% 100%' },
  { id: 'vestido-verde', type: 'image', category: 'fotografia', aspect: 'portrait', title: 'Retrato', alt: 'Mulher com vestido verde de brilho e ombros à mostra, olhando por cima do ombro diante de um painel de madeira', image: vestidoVerde },
  { id: 'storymaker-02', type: 'video', category: 'storymaker', aspect: 'story', title: 'Ensaio em vermelho', alt: 'Vídeo vertical de uma mulher com vestido longo vermelho posando em um ambiente interno', src: story02, poster: story02Capa },
  { id: 'silhueta-janela', type: 'image', category: 'fotografia', aspect: 'portrait', title: 'Silhueta', alt: 'Silhueta de uma mulher de vestido diante de uma janela com vista para o mar', image: silhueta },
  { id: 'video-01', type: 'video', category: 'video', aspect: 'story', title: 'Black tie', alt: 'Vídeo vertical de um homem de smoking e gravata-borboleta verde se arrumando, com detalhes do relógio', src: video01, poster: video01Capa, cinema: true },
]
