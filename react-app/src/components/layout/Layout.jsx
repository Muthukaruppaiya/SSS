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
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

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
