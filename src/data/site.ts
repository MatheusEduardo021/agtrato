import type { NavItem } from '../types'

/** Informações institucionais centralizadas — altere aqui e o site inteiro é atualizado. */
export const site = {
  name: 'AGÊNCIA TRATO',
  tagline: 'Conectando marcas, criando relacionamento.',
  instagram: {
    handle: '@agtrato',
    url: 'https://www.instagram.com/agtrato/',
  },
  linktree: 'https://linktr.ee/AGTRATO',
  location: {
    label: 'Manaíra, João Pessoa — PB',
    mapsUrl:
      'https://www.google.com/maps/place/AG%C3%8ANCIA+TRATO/@-7.1008623,-34.8402063,17z/data=!4m6!3m5!1s0x7acddc548b628c3:0x390cde951c5d285e!8m2!3d-7.1008623!4d-34.8376314!16s%2Fg%2F11vwjhkg2w',
  },
} as const

export const sectionIds = {
  home: 'inicio',
  about: 'sobre',
  services: 'servicos',
  portfolio: 'portfolio',
  differentials: 'diferenciais',
  contact: 'contato',
} as const

export const navItems: NavItem[] = [
  { label: 'Início', href: `#${sectionIds.home}` },
  { label: 'Sobre', href: `#${sectionIds.about}` },
  { label: 'Serviços', href: `#${sectionIds.services}` },
  { label: 'Portfólio', href: `#${sectionIds.portfolio}` },
  { label: 'Contato', href: `#${sectionIds.contact}` },
]
