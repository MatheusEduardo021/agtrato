import { motion } from 'motion/react'
import { services } from '../../data/services'
import { sectionIds } from '../../data/site'
import { SectionTitle } from '../../components/SectionTitle/SectionTitle'
import { Reveal } from '../../components/Reveal/Reveal'
import { ServiceFrame } from './ServiceFrame'

const tones = ['bg-ink', 'bg-ink-2', 'bg-slate'] as const

export function Services() {
  return (
    <section id={sectionIds.services} aria-labelledby="servicos-title" className="relative bg-ink text-cream">
      <div className="container-page pt-24 pb-16 sm:pt-32 lg:pt-44 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            id="servicos-title"
            index="02"
            label="Serviços"
            className="lg:col-span-8"
            title={
              <>
                Três linguagens, <em className="text-sand">uma mesma essência.</em>
              </>
            }
          />
          <Reveal delay={0.15} className="lg:col-span-4">
            <p className="max-w-sm leading-relaxed text-cream/65">
              Da imagem que permanece ao conteúdo que acontece em tempo real — cada formato com o cuidado de quem
              entende a sua marca.
            </p>
          </Reveal>
        </div>
      </div>

      <ol>
        {services.map((service, i) => (
          <li
            key={service.id}
            className={`group relative overflow-hidden border-t border-cream/10 ${tones[i % tones.length]}`}
          >
            <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-28">
              <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-2 lg:col-start-7' : ''}`}>
                <Reveal className="flex items-baseline gap-5">
                  <span className="font-display text-[clamp(4rem,12vw,9rem)] leading-none text-cream/10 italic transition-colors duration-700 group-hover:text-sand/30">
                    {service.number}
                  </span>
                </Reveal>
                <Reveal delay={0.05}>
                  <h3 className="-mt-6 font-display text-[clamp(2.2rem,5vw,4.2rem)] leading-none tracking-[-0.015em] sm:-mt-10">
                    {service.title}
                  </h3>
                  <p className="mt-4 font-display text-xl text-sand italic sm:text-2xl">{service.tagline}</p>
                </Reveal>
                <ul className="mt-10 max-w-lg">
                  {service.items.map((item, j) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.1 + j * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-between border-b border-cream/10 py-4 text-cream/80"
                    >
                      <span>{item}</span>
                      <span className="eyebrow text-[0.6rem] text-cream/30">
                        {service.number}.{j + 1}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <Reveal
                delay={0.15}
                y={50}
                className={`flex items-center lg:col-span-5 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}
              >
                <ServiceFrame service={service} index={i} />
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
