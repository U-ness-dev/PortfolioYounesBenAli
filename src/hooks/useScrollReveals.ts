import { useEffect } from 'react'

/**
 * Reveals every `[data-reveal]` element inside the given root when it enters
 * the viewport. Re-scans on DOM changes so filtered/dynamic content is revealed.
 */
export function useScrollReveals(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const show = (el: HTMLElement) => el.classList.add('is-visible')

    if (prefersReduced || !('IntersectionObserver' in window)) {
      const revealAll = () => root.querySelectorAll<HTMLElement>('[data-reveal]').forEach(show)
      revealAll()
      const mo = new MutationObserver(revealAll)
      mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-reveal'] })
      return () => mo.disconnect()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )

    const scan = () => {
      root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => observer.observe(el))
    }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-reveal'] })
    return () => {
      observer.disconnect()
      mo.disconnect()
    }
  }, [rootRef])
}
