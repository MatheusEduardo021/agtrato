import { useEffect, useRef } from 'react'

/** Escuta teclas enquanto `active` for verdadeiro. */
export function useKey(handlers: Record<string, (e: KeyboardEvent) => void>, active = true) {
  const ref = useRef(handlers)
  ref.current = handlers

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => ref.current[e.key]?.(e)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])
}
