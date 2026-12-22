import type { ReactNode } from 'react'
import { Reveal } from '../Reveal/Reveal'

interface SectionLabelProps {
  index: string
  label: string
  tone?: 'light' | 'dark'
  className?: string
}

/** Índice numerado + rótulo, ex.: "01 — Sobre a Trato". */
export function SectionLabel({ index, label, tone = 'light', className = '' }: SectionLabelProps) {
  const muted = tone === 'light' ? 'text-sand/70' : 'text-slate'
  const line = tone === 'light' ? 'bg-sand/30' : 'bg-ink/20'
  return (
    <Reveal className={`eyebrow flex items-center gap-4 ${muted} ${className}`}>
      <span>{index}</span>
      <span className={`h-px w-10 ${line}`} aria-hidden />
      <span>{label}</span>
    </Reveal>
  )
}

interface SectionTitleProps {
  /** Omita `index` e `label` quando o SectionLabel já aparece em outro ponto da seção */
  index?: string
  label?: string
  title: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  id?: string
}

/** Cabeçalho de seção: índice numerado + rótulo + título em serifa. */
export function SectionTitle({ index, label, title, tone = 'light', className = '', id }: SectionTitleProps) {
  const hasLabel = index !== undefined && label !== undefined
  return (
    <div className={className}>
      {hasLabel && <SectionLabel index={index} label={label} tone={tone} />}
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={`${hasLabel ? 'mt-6 ' : ''}font-display text-[clamp(2.4rem,6.5vw,5.75rem)] leading-[0.98] font-normal tracking-[-0.02em] text-balance`}
        >
          {title}
        </h2>
      </Reveal>
    </div>
  )
}
