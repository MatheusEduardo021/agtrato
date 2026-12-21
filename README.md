# AGÊNCIA TRATO — Landing Page

Site institucional da **AGÊNCIA TRATO** (fotografia, produção de vídeos e storymaker), em João Pessoa — PB.

> *Conectando marcas, criando relacionamento.*

## Tecnologias

| Ferramenta | Uso |
| --- | --- |
| Vite 8 | Ambiente de desenvolvimento e build |
| React 19 + TypeScript | Interface em componentes, com tipagem |
| Tailwind CSS 4 | Estilos e responsividade (tokens da marca em `src/styles/index.css`) |
| Motion | Animações (respeitando `prefers-reduced-motion`) |
| Lucide React | Ícones |
| vite-imagetools | Gera AVIF/WebP/JPG em vários tamanhos durante o build |
| Fontsource | Fontes servidas pelo próprio site (sem chamadas ao Google Fonts) |

React Router não foi usado: o site é uma única página com âncoras.
React Helmet Async também não: os metadados (SEO, Open Graph, JSON-LD) ficam em `index.html`, que é o melhor lugar para uma página única. Além disso, o pacote não declara suporte ao React 19.

## Como rodar

Requisito: Node.js 20.19 ou mais recente.

```powershell
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

Outros comandos:

```powershell
npm run build     # checa os tipos e gera a versão de produção em dist/
npm run preview   # serve o dist/ localmente para conferência
```

Para publicar, envie a pasta `dist/` para qualquer hospedagem estática (Netlify, Vercel, Cloudflare Pages, Hostinger etc.).

## Estrutura

```
src/
├── assets/
│   ├── brand/        # logo, símbolo "a", selo "Trato mkt.", degradê (arquivos oficiais do Drive)
│   ├── images/       # fotos (hoje: peças de identidade/mockups da marca)
│   └── videos/       # vídeos do portfólio (vazio: aguardando material)
├── components/       # Header, Footer, Button, SectionTitle, PortfolioGallery, Reveal, Logo...
├── sections/         # Hero, About, Services, Portfolio, Differentials, Contact
├── data/             # TODO o conteúdo editável fica aqui
│   ├── site.ts           # nome, Instagram, localização, menu
│   ├── contacts.ts       # WhatsApp da Beatriz e da Stephanie
│   ├── services.ts       # os 3 serviços
│   ├── portfolio.ts      # itens da galeria
│   └── differentials.ts  # diferenciais + valores da marca
├── hooks/            # useScrolled, useLockBodyScroll, useKey, useMediaQuery
├── styles/index.css  # paleta, fontes e utilitários globais
├── types/            # tipos TypeScript
├── App.tsx
└── main.tsx
```

## Manutenção

### Contatos e informações
Edite `src/data/contacts.ts` e `src/data/site.ts`. Header, menu mobile, CTA e rodapé usam esses dados automaticamente.

Fonte dos contatos: <https://linktr.ee/AGTRATO>
- Beatriz Barros: WhatsApp (83) 98817-2128
- Stephanie Varela: WhatsApp (83) 99830-4460
- Localização: link do Google Maps do Linktree (Manaíra, João Pessoa — PB)

### Portfólio (pendente)
**Os arquivos do Google Drive recebidos não trazem fotografias nem vídeos de trabalhos**, só a identidade visual. Por isso a galeria mostra **espaços reservados**. Eles levam a marcação "Inserir foto/vídeo/story", e um aviso aparece acima da galeria. O aviso some sozinho quando não houver mais nenhum espaço reservado.

Para adicionar trabalhos reais:

1. Copie as fotos para `src/assets/images/portfolio/`. Use JPG ou PNG em alta qualidade: o build gera AVIF/WebP otimizados.
2. Copie os vídeos (MP4 H.264, de preferência até ~15 MB) para `src/assets/videos/`, junto com uma imagem de capa.
3. Em `src/data/portfolio.ts`, importe e troque os itens `placeholder`:

```ts
import ensaio01 from '../assets/images/portfolio/ensaio-01.jpg?picture'
import reel01 from '../assets/videos/reel-01.mp4'
import reel01Capa from '../assets/videos/reel-01-capa.jpg?picture'

export const portfolio: PortfolioItem[] = [
  { id: 'ensaio-01', type: 'image', category: 'fotografia', aspect: 'portrait',
    title: 'Nome do trabalho', alt: 'Descrição da foto', image: ensaio01 },
  { id: 'reel-01', type: 'video', category: 'video', aspect: 'story',
    title: 'Reels', alt: 'Descrição do vídeo', src: reel01, poster: reel01Capa },
]
```

- `category`: `fotografia` | `video` | `storymaker`. Os filtros só aparecem para as categorias que têm itens.
- `aspect`: `portrait` (4:5) · `landscape` (3:2) · `square` · `story` (9:16) · `wide` (16:9). Misture formatos para o mosaico ficar editorial.
- Vídeos usam `preload="none"`. Só carregam no hover, ou ao abrir em tela cheia.

### Imagens dos serviços
Cada serviço tem um quadro próprio: foto (4:5), filme (16:9 com REC/timecode) e story (9:16). Para trocar o espaço reservado por uma imagem real, preencha `image` em `src/data/services.ts`:

```ts
import fotoServico from '../assets/images/servico-fotografia.jpg?picture'
// ...
{ id: 'fotografia', ..., image: fotoServico }
```

### Presets de imagem
- `arquivo.jpg?picture` → fotos (AVIF + WebP + JPG; 640/1080/1600 px)
- `arquivo.png?logo` → arquivos com transparência (WebP + PNG; 400/800 px)

Configuração em `vite.config.ts`.

## Identidade visual

Materiais usados (pasta oficial do Google Drive):
- **Logotipo**: `LOGO PNG` (versões azul-escuro e areia), sem alterações.
- **Símbolo "a"** e **selo "Trato mkt."**: `LOGO PNG` e `REDES SOCIAIS/PNG`.
- **Degradê**: `DEGRADÊ MARCA` (fundo do Hero, do CTA e dos espaços reservados).
- **Peças de identidade**: post "Abraçamos o novo sem perder nossa essência" e mockup da ecobag (seção Sobre); post "Valores" (base dos anéis da seção Diferenciais).

Não usados: mockups de camiseta, caneca e caderno (não representam serviços da agência) e arquivos-fonte (.ai/.psd/.eps).

**Paleta** (extraída dos arquivos): ink `#101920` · slate `#425563` · stone `#8d8a85` · sand `#c3bfb6` · cream `#ebe7e0`.

**Tipografia**: a fonte da marca é a **Kenoky** (comercial, identificada no PDF de elementos). Ela não está disponível para web no material recebido. Por isso o site usa **Playfair Display**, a alternativa livre mais próxima, nos títulos, e **Montserrat** nos textos. Se a agência tiver a licença web da Kenoky, basta trocar `--font-display` em `src/styles/index.css`.

## Pendências

- [ ] Fotografias e vídeos reais para o portfólio (`src/data/portfolio.ts`)
- [ ] Imagens reais para os três serviços (`src/data/services.ts`)
- [ ] Fotos da equipe/bastidores para a seção Sobre, se houver
- [ ] Licença web da fonte Kenoky (opcional)
- [ ] Domínio definitivo: depois de publicar, colocar a URL absoluta em `og:image` no `index.html`
