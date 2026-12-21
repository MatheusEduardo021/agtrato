import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Variant = 'solid' | 'outline' | 'ink' | 'outline-ink'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: Variant
  icon?: ReactNode | false
  size?: 'md' | 'lg'
  children: ReactNode
}

const variants: Record<Variant, string> = {
  solid: 'bg-cream text-ink before:bg-sand',
  outline: 'border border-cream/40 text-cream before:bg-cream hover:text-ink',
  ink: 'bg-ink text-cream before:bg-slate',
  'outline-ink': 'border border-ink/30 text-ink before:bg-ink hover:text-cream',
}

const sizes = {
  md: 'h-11 px-5 text-[0.72rem]',
  lg: 'h-14 px-6 text-[0.72rem] sm:px-7 sm:text-[0.75rem]',
}

const isExternal = (href: string) => /^https?:\/\//.test(href)

/**
 * Botão-link reutilizável. Links externos abrem em nova aba com `rel` seguro.
 * O preenchimento no hover é um pseudo-elemento que sobe de baixo para cima.
 */
export function Button({
  href,
  variant = 'solid',
  size = 'md',
  icon,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const external = isExternal(href)
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-semibold tracking-[0.12em] whitespace-nowrap uppercase sm:tracking-[0.18em] transition-colors duration-500 ease-cinema before:absolute before:inset-0 before:-z-10 before:translate-y-full before:rounded-full before:transition-transform before:duration-500 before:ease-cinema hover:before:translate-y-0 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {icon !== false && (
        <span className="transition-transform duration-500 ease-cinema group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon ?? <ArrowUpRight className="size-4" strokeWidth={1.8} aria-hidden />}
        </span>
      )}
    </a>
  )
}
