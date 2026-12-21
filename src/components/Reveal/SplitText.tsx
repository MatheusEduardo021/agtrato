import { motion } from 'motion/react'

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  /** Anima quando entra na tela (padrão) ou imediatamente */
  trigger?: 'view' | 'mount'
}

/** Título com palavras surgindo de uma máscara — efeito editorial sutil. */
export function SplitText({ text, className, delay = 0, trigger = 'view' }: SplitTextProps) {
  const words = text.split(' ')
  const animate = { y: '0%', opacity: 1 }
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              {...(trigger === 'mount'
                ? { animate }
                : { whileInView: animate, viewport: { once: true, margin: '0px 0px -10% 0px' } })}
              transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {i < words.length - 1 && '\u00A0'}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  )
}
