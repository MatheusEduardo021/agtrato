import type { ReactNode } from 'react'
import { Reveal } from '../Reveal/Reveal'

interface SectionTitleProps {
  index: string
  label: string
  title: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  id?: string
}

/** Cabeçalho de seção: índice numerado + rótulo + título em serifa. */
export function SectionTitle({ index, label, title, tone = 'light', className = '', id }: SectionTitleProps) {
  const muted = tone === 'light' ? 'text-sand/70' : 'text-slate'
  const line = tone === 'light' ? 'bg-sand/30' : 'bg-ink/20'
  return (
    <div className={className}>
      <Reveal className={`eyebrow flex items-center gap-4 ${muted}`}>
        <span>{index}</span>
        <span className={`h-px w-10 ${line}`} aria-hidden />
        <span>{label}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="mt-6 font-display text-[clamp(2.4rem,6.5vw,5.75rem)] leading-[0.98] font-normal tracking-[-0.02em] text-balance"
        >
          {title}
        </h2>
      </Reveal>
    </div>
  )
}
