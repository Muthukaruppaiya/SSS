import { useEffect } from 'react'

/** Makes .fade-in / .slide-up elements visible when they enter the viewport */
export default function useScrollReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-in, .slide-up')
    if (!els.length) return undefined

    const reveal = (el) => el.classList.add('visible')

    if (!('IntersectionObserver' in window)) {
      els.forEach(reveal)
      return undefined
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target)
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    els.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.95) reveal(el)
      else obs.observe(el)
    })

    const safety = setTimeout(() => {
      document.querySelectorAll('.fade-in:not(.visible), .slide-up:not(.visible)').forEach(reveal)
    }, 1500)

    return () => {
      clearTimeout(safety)
      obs.disconnect()
    }
  }, [dep])
}
