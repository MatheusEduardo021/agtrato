import { motion } from 'motion/react'
import { brandValues, differentials } from '../../data/differentials'
import { sectionIds } from '../../data/site'
import { SectionTitle } from '../../components/SectionTitle/SectionTitle'

const ease = [0.22, 1, 0.36, 1] as const

/** Anéis concêntricos — releitura do post "Valores" da identidade TRATO. */
function ValuesRings() {
  const rings = [100, 80, 60, 40]
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-label="Valores da marca TRATO">
      {rings.map((size, i) => (
        <motion.span
          key={size}
          className="absolute top-1/2 left-1/2 rounded-full border border-cream/20"
          style={{ width: `${size}%`, height: `${size}%`, x: '-50%', y: '-50%' }}
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: i * 0.12, ease }}
        />
      ))}
      <motion.div
        className="absolute top-1/2 left-1/2 grid size-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5, ease }}
      >
        <span className="font-display text-base text-ink italic sm:text-xl">Valores</span>
      </motion.div>
      <ul>
        {brandValues.map((value, i) => {
          const angle = (i / brandValues.length) * Math.PI * 2 - Math.PI / 2
          const r = [50, 40, 30][i % 3]
          return (
            <motion.li
              key={value}
              className="eyebrow absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate px-2 py-1 text-[0.55rem] whitespace-nowrap text-cream sm:text-[0.62rem]"
              style={{ left: `${50 + Math.cos(angle) * r}%`, top: `${50 + Math.sin(angle) * r}%` }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 + i * 0.1 }}
            >
              {value}
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}

export function Differentials() {
  return (
    <section
      id={sectionIds.differentials}
      aria-labelledby="diferenciais-title"
      className="grain relative overflow-hidden bg-slate py-24 text-cream sm:py-32 lg:py-44"
    >
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <SectionTitle
            id="diferenciais-title"
            index="04"
            label="Diferenciais"
            title={
              <>
                Abraçamos o novo sem perder <em className="text-sand">nossa essência.</em>
              </>
            }
          />
          <div className="mt-14 lg:mt-20">
            <ValuesRings />
          </div>
        </div>

        <ol className="self-end lg:col-span-5 lg:col-start-8">
          {differentials.map((d, i) => (
            <motion.li
              key={d.title}
              className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-cream/20 py-7 last:border-b"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.06, ease }}
            >
              <span className="font-display text-2xl text-sand/60 italic">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-2xl leading-tight transition-transform duration-500 ease-cinema group-hover:translate-x-2 sm:text-3xl">
                  {d.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/70">{d.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
