import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from './Toast'
import { useSiteImage } from '../../context/SiteImages'
import ServiceGallery from './ServiceGallery'

/**
 * Renders migrated HTML content and upgrades internal links + forms for SPA use.
 */
export default function HtmlContent({ html, section: customSection }) {
  const ref = useRef(null)
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { resolveImage, galleries } = useSiteImage()

  let section = customSection
  if (!section) {
    if (html.includes('Petrol Bunk')) section = 'Services: Petrol Bunk'
    else if (html.includes('Pharmacy')) section = 'Services: Pharmacy'
    else if (html.includes('Canteen')) section = 'Services: Canteen'
    else if (html.includes('Diagnostic Centre')) section = 'Services: Diagnostic Centre'
    else if (html.includes('Medical Centre')) section = 'Services: Medical Centre'
    else if (html.includes('Blood Bank')) section = 'Services: Blood Bank'
    else if (html.includes('Radiology')) section = 'Services: Radiology'
    else if (html.includes('Crematorium')) section = 'Services: LPG Crematorium'
    else if (html.includes('Dialysis')) section = 'Services: Dialysis'
    else if (html.includes('Opticare')) section = 'Services: Opticare'
    else if (html.includes('CDP School')) section = 'Services: CDP School'
    else if (html.includes('Project Division')) section = 'Services: Project Division'
  }

  const extraGalleries = (section && galleries[section]) || []

  let resolvedHtml = html
    .replace(/(\bsrc)=(["'])(\/images\/[^"']+)\2/g, (_, attr, quote, path) => {
      const resolved = resolveImage(path)
      return `${attr}=${quote}${resolved}${quote} decoding="async" data-hide-on-error="1"`
    })
    .replace(/(\bhref)=(["'])\/download\//g, `$1=$2${import.meta.env.BASE_URL}download/`)

  if (extraGalleries.length) {
    resolvedHtml = resolvedHtml.replace(
      /class=(["'])service-imgs-grid\1/g,
      'class="service-imgs-grid is-replaced"',
    )
  }

  const commitmentMatch = resolvedHtml.match(
    /<div\s+class=(["'])content-block\1>\s*<h2>\s*Our Commitment\s*<\/h2>\s*([\s\S]*?)<\/div>/i,
  )
  if (commitmentMatch) {
    const commitmentBody = commitmentMatch[2].trim()
    const leftRailHtml = `<aside class="subpage-left-rail" aria-label="Our Commitment">
      <div class="sidebar-card commitment-card">
        <div class="sidebar-card-body">
          <h4>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Our Commitment
          </h4>
          <div class="commitment-accent-line" aria-hidden="true"></div>
          ${commitmentBody}
        </div>
      </div>
    </aside>`
    resolvedHtml = resolvedHtml
      .replace(commitmentMatch[0], '')
      .replace(
        /(<div\s+class=(["'])container\s+subpage-layout)\2>/i,
        `$1 has-left-commitment$2>${leftRailHtml}`,
      )
  }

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

    const onImgError = (e) => {
      const img = e.target
      if (!(img instanceof HTMLImageElement)) return
      const src = img.getAttribute('src') || ''
      if (src.includes('/uploads/')) return
      const fallback = img.getAttribute('data-fallback')
      if (fallback && src !== fallback) {
        img.src = fallback
        return
      }
      if (img.getAttribute('data-hide-on-error') === '1') {
        img.closest('.simg-item')?.remove()
      }
    }
    root.addEventListener('error', onImgError, true)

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
      root.removeEventListener('error', onImgError, true)
      checkBtn?.removeEventListener('click', onBlood)
    }
  }, [resolvedHtml, navigate, showToast])

  return (
    <>
      <div ref={ref} dangerouslySetInnerHTML={{ __html: resolvedHtml }} />
      <ServiceGallery items={extraGalleries} />
    </>
  )
}
