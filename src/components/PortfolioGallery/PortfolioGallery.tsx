import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import type { PortfolioCategory, PortfolioItem } from '../../types'
import { serviceLabels } from '../../data/services'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { PortfolioCard } from './PortfolioCard'
import { Lightbox } from './Lightbox'
import { aspectHeight } from './aspect'

type Filter = 'todos' | PortfolioCategory

/** Distribui os itens na coluna mais "baixa" para um mosaico equilibrado. */
function distribute(items: PortfolioItem[], columns: number) {
  const cols: { item: PortfolioItem; index: number }[][] = Array.from({ length: columns }, () => [])
  const heights = new Array(columns).fill(0)
  items.forEach((item, index) => {
    const target = heights.indexOf(Math.min(...heights))
    cols[target].push({ item, index })
    heights[target] += aspectHeight[item.aspect] + 0.15
  })
  return cols
}

// Deslocamento vertical das colunas — composição editorial assimétrica
const columnOffset = ['', 'mt-16 lg:mt-40', 'lg:mt-16']

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<Filter>('todos')
  const [active, setActive] = useState<number | null>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  // Só exibe filtros de categorias que possuem material
  const filters = useMemo<Filter[]>(() => {
    const present = new Set(items.map((i) => i.category))
    const cats = (Object.keys(serviceLabels) as PortfolioCategory[]).filter((c) => present.has(c))
    return cats.length > 1 ? ['todos', ...cats] : []
  }, [items])

  const visible = useMemo(
    () => (filter === 'todos' ? items : items.filter((i) => i.category === filter)),
    [items, filter],
  )
  const columns = distribute(visible, isDesktop ? 3 : 2)

  return (
    <div>
      {filters.length > 0 && (
        <div role="group" aria-label="Filtrar portfólio" className="-mx-5 mb-12 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:mb-20">
          <LayoutGroup>
            <ul className="flex w-max gap-2">
              {filters.map((f) => {
                const selected = f === filter
                return (
                  <li key={f}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFilter(f)}
                      className={`relative h-11 rounded-full px-5 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
                        selected ? 'text-cream' : 'text-ink/60 hover:text-ink'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="portfolio-filter"
                          className="absolute inset-0 -z-0 rounded-full bg-ink"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      )}
                      <span className="relative">{f === 'todos' ? 'Todos' : serviceLabels[f]}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </LayoutGroup>
        </div>
      )}

      <div className={`grid items-start gap-3 sm:gap-5 lg:gap-8 ${isDesktop ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {columns.map((col, c) => (
          <div key={c} className={`flex flex-col gap-8 sm:gap-10 lg:gap-14 ${columnOffset[c]}`}>
            <AnimatePresence mode="popLayout">
              {col.map(({ item, index }) => (
                <PortfolioCard key={`${filter}-${item.id}`} item={item} index={index} onOpen={() => setActive(index)} />
              ))}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <Lightbox items={visible} index={active} onClose={() => setActive(null)} onChange={setActive} />
    </div>
  )
}
