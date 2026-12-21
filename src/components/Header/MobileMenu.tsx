import { motion } from 'motion/react'
import { navItems, site } from '../../data/site'
import { contacts } from '../../data/contacts'
import { InstagramIcon, WhatsAppIcon } from '../Icons/BrandIcons'

const ease = [0.22, 1, 0.36, 1] as const

export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="grain fixed inset-0 -z-0 flex flex-col overflow-y-auto bg-ink px-5 pt-28 pb-10 sm:px-8 lg:hidden"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease }}
    >
      <nav aria-label="Navegação mobile">
        <ul className="space-y-1">
          {navItems.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <motion.a
                href={item.href}
                onClick={onNavigate}
                className="flex items-baseline gap-4 py-2 font-display text-[clamp(2.5rem,12vw,4.5rem)] leading-none text-cream"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease }}
              >
                <span className="eyebrow text-sand/60">0{i + 1}</span>
                {item.label}
              </motion.a>
            </li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="mt-auto space-y-3 pt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease }}
      >
        <p className="eyebrow mb-4 text-sand/60">Vamos conversar?</p>
        {contacts.map((c) => (
          <a
            key={c.id}
            href={c.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-b border-cream/15 py-4 text-cream"
          >
            <span className="font-display text-2xl">{c.name}</span>
            <WhatsAppIcon className="size-5 text-sand" />
          </a>
        ))}
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 pt-4 text-sm tracking-wide text-sand"
        >
          <InstagramIcon className="size-5" /> {site.instagram.handle}
        </a>
      </motion.div>
    </motion.div>
  )
}
