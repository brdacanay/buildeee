import type { CSSProperties } from 'react'

/**
 * Stagger helper for scroll-reveal elements.
 * The delay is read by CSS through the `--reveal-delay` custom property.
 */
export function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties
}
