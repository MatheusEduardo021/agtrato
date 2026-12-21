import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import degrade from '../../assets/brand/degrade.jpg?picture'
import { contacts } from '../../data/contacts'
import { sectionIds, site } from '../../data/site'
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage'
import { SplitText } from '../../components/Reveal/SplitText'
import { Reveal } from '../../components/Reveal/Reveal'
import { WhatsAppIcon } from '../../components/Icons/BrandIcons'

export function Contact() {
  return (
    <section
      id={sectionIds.contact}
      aria-labelledby="contato-title"
      className="grain relative isolate overflow-hidden bg-ink py-24 text-cream sm:py-32 lg:py-44"
    >
      <ResponsiveImage
        picture={degrade}
        alt=""
        className="absolute inset-0 -z-20"
        imgClassName="size-full -scale-x-100 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/45" aria-hidden />

      <div className="container-page">
        <Reveal className="eyebrow flex items-center gap-4 text-sand/80">
          <span>05</span>
          <span className="h-px w-10 bg-sand/40" aria-hidden />
          <span>Vamos criar juntos?</span>
        </Reveal>

        <h2
          id="contato-title"
          className="mt-8 max-w-[19ch] font-display text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.96] tracking-[-0.025em]"
        >
          <SplitText text="Sua marca tem uma história." className="block" />
          <SplitText text="Vamos contar ela juntos?" delay={0.25} className="block text-sand italic" />
        </h2>

        <Reveal delay={0.2}>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-cream/75">
            Entre em contato com a TRATO e descubra como transformar suas ideias em experiências visuais.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:max-w-5xl">
          {contacts.map((c, i) => (
            <motion.a
              key={c.id}
              href={c.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Falar com ${c.name} pelo WhatsApp`}
              className="group relative isolate flex items-center justify-between gap-6 overflow-hidden rounded-full border border-cream/30 bg-ink/30 py-3 pr-3 pl-7 backdrop-blur-md transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-cream before:transition-transform before:duration-500 before:ease-cinema hover:text-ink hover:before:translate-y-0 sm:py-4 sm:pl-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>
                <span className="eyebrow block text-[0.6rem] opacity-60">WhatsApp</span>
                <span className="mt-1 block font-display text-[1.3rem] whitespace-nowrap sm:text-3xl">Falar com {c.firstName}</span>
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-cream text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-cream">
                <WhatsAppIcon className="size-6" />
              </span>
            </motion.a>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/60">
          <a
            href={site.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline-offset-4 hover:text-cream hover:underline"
          >
            {site.location.label} <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline-offset-4 hover:text-cream hover:underline"
          >
            Instagram {site.instagram.handle} <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
