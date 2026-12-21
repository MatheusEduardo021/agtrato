import { motion } from 'motion/react'
import { contacts } from '../../data/contacts'
import { WhatsAppIcon } from '../Icons/BrandIcons'

/**
 * Botão flutuante de WhatsApp (canto inferior direito).
 * Usa o contato da Beatriz — (83) 98817-2128 — definido em src/data/contacts.ts.
 * Fica abaixo do header (z-50) e do lightbox (z-60), então some atrás deles quando abertos.
 */
const contact = contacts.find((c) => c.id === 'beatriz') ?? contacts[0]

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar no WhatsApp com ${contact.firstName} — ${contact.phoneDisplay} (abre em nova aba)`}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-ink/90 px-4 py-2 text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-cream uppercase opacity-0 shadow-lg backdrop-blur-md transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Fale conosco
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(16,25,32,0.6)] ring-1 ring-ink/10 transition-transform duration-300 group-hover:scale-105 group-active:scale-95 sm:size-16">
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s] motion-reduce:hidden"
        />
        <WhatsAppIcon className="relative size-7 sm:size-8" />
      </span>
    </motion.a>
  )
}
