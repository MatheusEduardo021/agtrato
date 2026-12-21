import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { navItems, sectionIds } from '../../data/site'
import { useScrolled } from '../../hooks/useScrolled'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useKey } from '../../hooks/useKey'
import { Logo } from '../Logo/Logo'
import { Button } from '../Button/Button'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  useLockBodyScroll(open)
  useKey({ Escape: () => setOpen(false) }, open)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        aria-hidden
        className="absolute inset-0 border-b border-cream/10 bg-ink/80 backdrop-blur-xl"
        initial={false}
        animate={{ opacity: scrolled && !open ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <div
        className={`container-page relative flex items-center justify-between transition-[height] duration-500 ease-cinema ${
          scrolled ? 'h-16 lg:h-[4.5rem]' : 'h-20 lg:h-24'
        }`}
      >
        <a href={`#${sectionIds.home}`} className="relative z-10 shrink-0" aria-label="TRATO — voltar ao início">
          <Logo eager className="h-8 w-auto lg:h-10" />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative py-2 text-[0.72rem] font-medium tracking-[0.22em] text-cream/80 uppercase transition-colors hover:text-cream"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-sand transition-transform duration-500 ease-cinema group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={`#${sectionIds.contact}`} variant="outline">
              Vamos conversar?
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="relative z-10 grid size-11 place-items-center rounded-full border border-cream/25 lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <motion.span
                className="absolute left-0 h-px w-5 bg-cream"
                animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.span
                className="absolute left-0 h-px w-5 bg-cream"
                animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>{open && <MobileMenu onNavigate={() => setOpen(false)} />}</AnimatePresence>
    </header>
  )
}
