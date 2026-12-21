import { portfolio } from '../../data/portfolio'
import { sectionIds, site } from '../../data/site'
import { SectionTitle } from '../../components/SectionTitle/SectionTitle'
import { Reveal } from '../../components/Reveal/Reveal'
import { Button } from '../../components/Button/Button'
import { PortfolioGallery } from '../../components/PortfolioGallery/PortfolioGallery'
import { InstagramIcon } from '../../components/Icons/BrandIcons'

const hasPlaceholders = portfolio.some((i) => i.type === 'placeholder')

export function Portfolio() {
  return (
    <section
      id={sectionIds.portfolio}
      aria-labelledby="portfolio-title"
      className="relative bg-cream py-24 text-ink sm:py-32 lg:py-44"
    >
      <div className="container-page">
        <div className="mb-14 grid gap-10 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            id="portfolio-title"
            index="03"
            label="Nosso trabalho"
            tone="dark"
            className="lg:col-span-8"
            title={
              <>
                Registros com <em className="text-slate">identidade</em> e autenticidade.
              </>
            }
          />
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-sm leading-relaxed text-ink/70">
              Uma seleção de fotografias, vídeos e coberturas em tempo real. Toque em qualquer trabalho para ver em
              tamanho maior.
            </p>
          </Reveal>
        </div>

        {hasPlaceholders && (
          <p
            role="note"
            className="mb-10 rounded-sm border border-dashed border-slate/50 bg-paper px-4 py-3 text-sm leading-relaxed text-slate"
          >
            <strong className="font-semibold">Conteúdo pendente:</strong> os espaços marcados aguardam as fotografias e
            vídeos oficiais da agência. Edite <code className="font-mono text-xs">src/data/portfolio.ts</code> para
            substituí-los.
          </p>
        )}

        <PortfolioGallery items={portfolio} />

        <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-ink/15 pt-10 sm:flex-row sm:items-center lg:mt-28">
          <p className="font-display text-2xl sm:text-3xl">
            Acompanhe o dia a dia <em className="text-slate">no Instagram.</em>
          </p>
          <Button href={site.instagram.url} variant="ink" icon={<InstagramIcon className="size-4" />}>
            {site.instagram.handle}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
