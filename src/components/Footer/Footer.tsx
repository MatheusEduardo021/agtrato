import { ArrowUp } from 'lucide-react'
import { contacts } from '../../data/contacts'
import { navItems, sectionIds, site } from '../../data/site'
import { Logo } from '../Logo/Logo'
import { InstagramIcon, WhatsAppIcon } from '../Icons/BrandIcons'

const linkClass = 'transition-colors hover:text-cream'
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-ink pt-20 pb-8 text-sand/70 sm:pt-28">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="h-12 w-auto sm:h-14" />
            <p className="mt-8 max-w-xs font-display text-2xl leading-snug text-cream italic">{site.tagline}</p>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-2">
            <p className="eyebrow mb-5 text-sand/40">Navegação</p>
            <ul className="space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-sand/40">Contato</p>
            <ul className="space-y-4 text-sm">
              {contacts.map((c) => (
                <li key={c.id}>
                  <a href={c.whatsappUrl} {...ext} className={`group flex items-start gap-3 ${linkClass}`}>
                    <WhatsAppIcon className="mt-0.5 size-4 shrink-0" />
                    <span>
                      <span className="block text-cream/90">{c.name}</span>
                      <span className="tabular-nums">{c.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href={site.instagram.url} {...ext} className={`flex items-center gap-3 ${linkClass}`}>
                  <InstagramIcon className="size-4" /> {site.instagram.handle}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow mb-5 text-sand/40">Onde estamos</p>
            <a href={site.location.mapsUrl} {...ext} className={`text-sm leading-relaxed ${linkClass}`}>
              Manaíra
              <br />
              João Pessoa — PB
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse items-start justify-between gap-6 border-t border-cream/10 pt-8 text-xs sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <a href={`#${sectionIds.home}`} className={`group inline-flex items-center gap-2 ${linkClass}`}>
            Voltar ao topo
            <span className="grid size-9 place-items-center rounded-full border border-cream/20 transition-transform duration-500 ease-cinema group-hover:-translate-y-1">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
