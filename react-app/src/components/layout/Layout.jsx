import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import QuickAccess from './QuickAccess'
import { ToastProvider } from '../shared/Toast'
import useScrollReveal from '../../hooks/useScrollReveal'

function ScrollReveal() {
  const { pathname } = useLocation()
  useScrollReveal(pathname)
  return null
}

export default function Layout() {
  const { pathname, hash, key, state } = useLocation()

  useEffect(() => {
    const targetId = state?.scrollTo || (hash ? hash.replace('#', '') : '')
    if (targetId) {
      let cancelled = false
      const timers = []

      const stopOnUserInput = () => {
        cancelled = true
        timers.forEach(clearTimeout)
      }
      window.addEventListener('wheel', stopOnUserInput, { passive: true, once: true })
      window.addEventListener('touchstart', stopOnUserInput, { passive: true, once: true })

      const scrollToTarget = (behavior) => {
        if (cancelled) return false
        const el = document.getElementById(targetId)
        if (!el) return false
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 110)
        window.scrollTo({ top, behavior })
        return true
      }

      // Retry briefly and re-align as images/portals finish sizing above the target
      const delays = [40, 140, 320, 650, 1000]
      let hasScrolled = false
      delays.forEach((delay, idx) => {
        const t = setTimeout(() => {
          if (cancelled) return
          const el = document.getElementById(targetId)
          if (!el) return
          const delta = Math.abs(el.getBoundingClientRect().top - 110)
          if (!hasScrolled || delta > 40) {
            scrollToTarget(idx === 0 || !hasScrolled ? 'smooth' : 'auto')
            hasScrolled = true
          }
        }, delay)
        timers.push(t)
      })

      return () => {
        cancelled = true
        timers.forEach(clearTimeout)
        window.removeEventListener('wheel', stopOnUserInput)
        window.removeEventListener('touchstart', stopOnUserInput)
      }
    }
    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash, key, state])

  return (
    <ToastProvider>
      <Header />
      <QuickAccess />
      <main>
        <ScrollReveal />
        <Outlet />
      </main>
      <Footer />
    </ToastProvider>
  )
}
