import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import degrade from '../../assets/brand/degrade.jpg?picture'
import monogram from '../../assets/brand/monogram-cream.png?logo'
import selo from '../../assets/brand/selo-trato-mkt.png?logo'
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage'
import { Button } from '../../components/Button/Button'
import { SplitText } from '../../components/Reveal/SplitText'
import { sectionIds } from '../../data/site'

const ease = [0.22, 1, 0.36, 1] as const
const disciplines = ['Fotografia', 'Vídeo', 'Storymaker', 'Conteúdo audiovisual', 'Conteúdo para marcas']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const monoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-14%'])

  return (
    <section
      ref={ref}
      id={sectionIds.home}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Degradê oficial da marca */}
      <motion.div className="absolute inset-0 -z-20 scale-110" style={{ y: bgY }}>
        <ResponsiveImage
          picture={degrade}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="block size-full"
          imgClassName="size-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-ink/50" aria-hidden />

      {/* Símbolo "a" — elemento gráfico oficial, recortado como nos posts da identidade */}
      <motion.div
        aria-hidden
        style={{ y: monoY }}
        className="pointer-events-none absolute -right-[22vw] bottom-[-6vh] -z-10 w-[78vw] sm:-right-[12vw] sm:w-[58vw] lg:-right-[4vw] lg:bottom-[-12vh] lg:w-[44vw]"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease }}
      >
        <ResponsiveImage
          picture={monogram}
          alt=""
          sizes="60vw"
          loading="eager"
          imgClassName="h-auto w-full opacity-[0.12] lg:opacity-[0.16]"
        />
      </motion.div>

      <div className="container-page flex flex-1 flex-col justify-end pt-32 pb-10 sm:pb-14 lg:pt-40 lg:pb-16">
        <motion.p
          className="eyebrow mb-6 text-sand/80 sm:mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          Agência Trato · João Pessoa
        </motion.p>

        <h1
          id="hero-title"
          className="max-w-[15ch] font-display text-[clamp(2.75rem,min(9.2vw,12.5svh),8.5rem)] leading-[0.94] font-normal tracking-[-0.025em] text-cream"
        >
          <SplitText text="Histórias que conectam." trigger="mount" delay={0.35} className="block" />
          <SplitText
            text="Imagens que comunicam."
            trigger="mount"
            delay={0.6}
            className="block italic text-sand"
          />
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,28rem)_auto] lg:items-end lg:justify-between">
          <motion.p
            className="max-w-md text-[0.98rem] leading-relaxed text-cream/75 sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease }}
          >
            Transformamos ideias em experiências visuais, criando conteúdos que aproximam marcas e pessoas.
          </motion.p>

          <motion.div
            className="flex flex-col gap-3 xs:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease }}
          >
            <Button href={`#${sectionIds.portfolio}`} size="lg" icon={<ArrowDown className="size-4" aria-hidden />}>
              Conheça nossos trabalhos
            </Button>
            <Button href={`#${sectionIds.contact}`} size="lg" variant="outline">
              Entre em contato
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Selo giratório "Trato mkt." — elemento oficial */}
      <motion.a
        href={`#${sectionIds.about}`}
        aria-label="Rolar para a seção Sobre"
        className="absolute top-28 right-5 hidden size-28 sm:block lg:top-36 lg:right-12 lg:size-36"
        initial={{ opacity: 0, rotate: -40 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 1.4, delay: 0.8, ease }}
      >
        <ResponsiveImage
          picture={selo}
          alt=""
          sizes="144px"
          loading="eager"
          imgClassName="size-full animate-spin-slow rounded-full opacity-90"
        />
      </motion.a>

      {/* Faixa com as frentes de trabalho */}
      <div className="relative border-t border-cream/10 bg-ink/40 py-4 backdrop-blur-sm" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap motion-reduce:animate-none">
          {[...disciplines, ...disciplines, ...disciplines, ...disciplines].map((d, i) => (
            <span key={i} className="eyebrow flex items-center gap-12 text-cream/55">
              {d}
              <span className="size-1 rounded-full bg-sand/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
