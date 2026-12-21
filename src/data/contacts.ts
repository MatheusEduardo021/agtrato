import type { Contact } from '../types'

/**
 * Contatos oficiais — fonte: https://linktr.ee/AGTRATO
 * A mensagem inicial é a mesma usada nos links do Linktree.
 */
const WHATSAPP_MESSAGE = 'Olá, gostaria de ter mais informações. Você pode me ajudar?'

const whatsappUrl = (phone: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const contacts: Contact[] = [
  {
    id: 'beatriz',
    name: 'Beatriz Barros',
    firstName: 'Beatriz',
    phone: '5583988172128',
    phoneDisplay: '(83) 98817-2128',
    whatsappUrl: whatsappUrl('5583988172128'),
  },
  {
    id: 'stephanie',
    name: 'Stephanie Varela',
    firstName: 'Stephanie',
    phone: '5583998304460',
    phoneDisplay: '(83) 99830-4460',
    whatsappUrl: whatsappUrl('5583998304460'),
  },
]
