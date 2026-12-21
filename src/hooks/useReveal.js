import { useEffect } from 'react'

/**
 * Adds .is-in to every .reveal element once it enters the viewport.
 * Runs once on mount; elements added later (tabs, slides) are picked up
 * by a MutationObserver so the effect never has to be re-bound by hand.
 */
export default function useReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    const scan = () => {
      document.querySelectorAll('.reveal:not(.is-in)').forEach((el) => io.observe(el))
    }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
