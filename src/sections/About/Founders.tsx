import foto from '../../assets/images/beatriz-e-stephanie.jpg?picture'
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage'
import { Reveal } from '../../components/Reveal/Reveal'
import { founders, foundersText } from '../../data/founders'

/** Abertura da seção Sobre: as fundadoras em destaque. */
export function Founders() {
  return (
    <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
      <Reveal y={50} className="lg:col-span-6">
        <figure>
          <div className="relative mr-4 mb-4 sm:mr-6 sm:mb-6">
            {/* moldura deslocada, na cor da marca */}
            <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 bg-slate sm:translate-x-6 sm:translate-y-6" />
            <div className="relative overflow-hidden">
              <ResponsiveImage
                picture={foto}
                alt="Beatriz Barros, à esquerda, e Stephanie Varela, à direita, sorrindo diante de uma cortina vermelha e árvores de Natal iluminadas"
                sizes="(min-width: 1024px) 48vw, 92vw"
                imgClassName="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-cinema hover:scale-[1.03]"
              />
            </div>
          </div>
          <figcaption className="mt-8 grid grid-cols-2 gap-5 sm:gap-8">
            {founders.map((f) => (
              <div key={f.name} className="border-t border-ink/20 pt-4">
                <p className="font-display text-xl leading-tight sm:text-2xl">{f.name}</p>
                <p className="mt-1.5 text-sm leading-snug text-slate">{f.role}</p>
              </div>
            ))}
          </figcaption>
        </figure>
      </Reveal>

      <div className="lg:col-span-5 lg:col-start-8">
        <Reveal className="eyebrow text-slate">Quem faz a Trato</Reveal>
        <Reveal delay={0.08}>
          <h2
            id="fundadoras-title"
            className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-balance"
          >
            O coração <em className="text-slate">da Trato.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 font-display text-xl leading-relaxed text-ink/90 lg:mt-10 lg:text-[1.4rem]">
            {foundersText.lead}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-[1.02rem] leading-relaxed text-ink/75">{foundersText.body}</p>
        </Reveal>
      </div>
    </div>
  )
}
