import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from './Toast'

/**
 * Renders migrated HTML content and upgrades internal links + forms for SPA use.
 */
export default function HtmlContent({ html }) {
  const ref = useRef(null)
  const navigate = useNavigate()
  const { showToast } = useToast()
  const resolvedHtml = html.replace(
    /(\bsrc|\bhref)=(["'])\/(images|download)\//g,
    `$1=$2${import.meta.env.BASE_URL}$3/`,
  )

  useEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const onClick = (e) => {
      const a = e.target.closest('a')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href) return
      if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('/download')) {
        return
      }
      if (href.startsWith('/') || href.startsWith('#')) {
        e.preventDefault()
        if (href.startsWith('#')) {
          const el = document.getElementById(href.slice(1))
          el?.scrollIntoView({ behavior: 'smooth' })
        } else {
          navigate(href)
        }
      }
    }

    const onSubmit = (e) => {
      const form = e.target
      if (!(form instanceof HTMLFormElement)) return
      e.preventDefault()
      showToast('Thank you! Your request has been recorded.', 'success')
      form.reset()
    }

    root.addEventListener('click', onClick)
    root.addEventListener('submit', onSubmit)

    // Blood checker on blood bank page if present
    const checkBtn = root.querySelector('#checkBloodBtn')
    const select = root.querySelector('#bloodGroupSelect')
    const result = root.querySelector('#bloodResult')
    const MOCK = {
      'O+': { status: 'available', units: 42 },
      'O-': { status: 'low', units: 4 },
      'A+': { status: 'available', units: 28 },
      'A-': { status: 'available', units: 11 },
      'B+': { status: 'available', units: 19 },
      'B-': { status: 'low', units: 3 },
      'AB+': { status: 'available', units: 8 },
      'AB-': { status: 'critical', units: 1 },
    }
    const onBlood = () => {
      if (!select?.value) {
        showToast('Please select a blood group', 'error')
        return
      }
      const data = MOCK[select.value]
      if (result && data) {
        result.innerHTML = `<div class="blood-status ${data.status}"><strong>${select.value}</strong>: ${data.units} unit(s) — ${data.status.toUpperCase()}</div>`
      }
    }
    checkBtn?.addEventListener('click', onBlood)

    return () => {
      root.removeEventListener('click', onClick)
      root.removeEventListener('submit', onSubmit)
      checkBtn?.removeEventListener('click', onBlood)
    }
  }, [resolvedHtml, navigate, showToast])

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: resolvedHtml }} />
}
