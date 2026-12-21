import type { PortfolioItem } from '../types'

/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFÓLIO
 * ─────────────────────────────────────────────────────────────────────────────
 *  ⚠ PENDENTE: a pasta do Google Drive recebida contém apenas a identidade
 *  visual (logos, degradê, mockups). Nenhuma fotografia ou vídeo de trabalho
 *  foi encontrado. Por isso, os itens abaixo são ESPAÇOS RESERVADOS
 *  (`type: 'placeholder'`), exibidos com uma marcação visível no site.
 *
 *  Como substituir (ver README, seção "Portfólio"):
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
 *  `aspect` controla a composição do grid:
 *    portrait (4:5) · landscape (3:2) · square (1:1) · story (9:16) · wide (16:9)
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const portfolio: PortfolioItem[] = [
  { id: 'slot-foto-1', type: 'placeholder', category: 'fotografia', aspect: 'portrait', title: 'Fotografia', alt: 'Espaço reservado para fotografia do portfólio' },
  { id: 'slot-video-1', type: 'placeholder', category: 'video', aspect: 'wide', title: 'Produção de vídeo', alt: 'Espaço reservado para vídeo do portfólio' },
  { id: 'slot-story-1', type: 'placeholder', category: 'storymaker', aspect: 'story', title: 'Storymaker', alt: 'Espaço reservado para conteúdo de storymaker' },
  { id: 'slot-foto-2', type: 'placeholder', category: 'fotografia', aspect: 'square', title: 'Fotografia', alt: 'Espaço reservado para fotografia do portfólio' },
  { id: 'slot-foto-3', type: 'placeholder', category: 'fotografia', aspect: 'landscape', title: 'Fotografia', alt: 'Espaço reservado para fotografia do portfólio' },
  { id: 'slot-video-2', type: 'placeholder', category: 'video', aspect: 'story', title: 'Reels', alt: 'Espaço reservado para reels do portfólio' },
  { id: 'slot-story-2', type: 'placeholder', category: 'storymaker', aspect: 'story', title: 'Bastidores', alt: 'Espaço reservado para bastidores' },
  { id: 'slot-foto-4', type: 'placeholder', category: 'fotografia', aspect: 'portrait', title: 'Fotografia', alt: 'Espaço reservado para fotografia do portfólio' },
]
