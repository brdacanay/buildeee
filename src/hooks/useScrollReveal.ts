import { useLayoutEffect } from 'react'

/**
 * Adds a gentle "rise & fade" reveal to every element marked with `data-reveal`
 * as it enters the viewport. Falls back to showing everything when
 * IntersectionObserver is unavailable or the user prefers reduced motion.
 */
export function useScrollReveal() {
  useLayoutEffect(() => {
    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    root.classList.add('js-ready')

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('is-visible'))
      return () => root.classList.remove('js-ready')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove('js-ready')
    }
  }, [])
}
