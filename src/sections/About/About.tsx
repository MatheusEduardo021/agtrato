import ecobag from '../../assets/images/ecobag-trato.jpg?picture'
import postEssencia from '../../assets/images/post-essencia.jpg?picture'
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage'
import { SectionLabel, SectionTitle } from '../../components/SectionTitle/SectionTitle'
import { Reveal } from '../../components/Reveal/Reveal'
import { sectionIds } from '../../data/site'
import { Founders } from './Founders'

const pillars = ['Fotos', 'Vídeos', 'Storymaker']

export function About() {
  return (
    <section
      id={sectionIds.about}
      aria-labelledby="sobre-title"
      className="relative bg-paper py-24 text-ink sm:py-32 lg:py-44"
    >
      <div className="container-page mb-8 lg:mb-10">
        <SectionLabel index="01" label="Sobre a Trato" tone="dark" />
      </div>
      <Founders />

      <div className="container-page mt-28 grid gap-16 sm:mt-36 lg:mt-48 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <SectionTitle
            id="sobre-title"
            tone="dark"
            title={
              <>
                Conectando marcas, <em className="text-slate">criando relacionamento.</em>
              </>
            }
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:max-w-2xl">
            <Reveal delay={0.1}>
              <p className="text-[1.02rem] leading-relaxed text-ink/75">
                A TRATO existe para registrar marcas com identidade e autenticidade. Unimos fotografia, vídeo e
                storymaker para transformar o que uma empresa é — e o que ela vive — em conteúdo que gera vínculo.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-[1.02rem] leading-relaxed text-ink/75">
                Nosso trabalho começa na escuta: entender a marca, o público e o momento. Depois, criatividade e
                técnica entram em cena para que cada imagem comunique com clareza e aproxime pessoas.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.25} className="mt-12 flex flex-wrap gap-3">
            {pillars.map((p) => (
              <span key={p} className="eyebrow rounded-full border border-ink/20 px-5 py-3 text-ink/70">
                {p}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Composição de imagens assimétrica */}
        <div className="relative lg:col-span-5">
          <Reveal className="relative ml-auto w-[88%] overflow-hidden lg:mt-24 lg:w-full" y={50}>
            <ResponsiveImage
              picture={ecobag}
              alt="Ecobag com a identidade visual da TRATO em uma escadaria"
              sizes="(min-width: 1024px) 40vw, 90vw"
              imgClassName="aspect-[4/5] w-full object-cover object-[60%_center] transition-transform duration-[1.6s] ease-cinema hover:scale-[1.04]"
            />
          </Reveal>
          <Reveal
            delay={0.2}
            y={60}
            className="absolute -bottom-12 left-0 w-[46%] shadow-[0_30px_60px_-20px_rgba(16,25,32,0.45)] sm:-bottom-16 lg:-left-20 lg:w-[52%]"
          >
            <ResponsiveImage
              picture={postEssencia}
              alt="Abraçamos o novo sem perder nossa essência — peça da identidade TRATO"
              sizes="(min-width: 1024px) 20vw, 45vw"
              imgClassName="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <p className="eyebrow mt-20 text-right text-ink/40 sm:mt-24">Universo visual TRATO</p>
        </div>
      </div>
    </section>
  )
}
