import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useToast } from './Toast'
import { useSiteImage } from '../../context/SiteImages'
import ServiceGallery from './ServiceGallery'

/**
 * Renders migrated HTML content and upgrades internal links + forms for SPA use.
 */
export default function HtmlContent({ html, section: customSection, portalSlots = {}, leftRailExtra = '' }) {
  const ref = useRef(null)
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { resolveImage, galleries } = useSiteImage()
  const [lightbox, setLightbox] = useState(null) // { items: [{ src, alt }], index: number }
  const [portalTargets, setPortalTargets] = useState({})
  const portalSlotKeys = Object.keys(portalSlots).join(',')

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

  const fallbackGallery = []
  if (!extraGalleries.length) {
    const simgRegex = /<div\s+class=(["'])simg-item\1[^>]*>\s*<img\s+([^>]*)>/gi
    let match
    while ((match = simgRegex.exec(html)) !== null) {
      const attrs = match[2] || ''
      const srcMatch = attrs.match(/\bsrc=(["'])([^"']+)\1/i)
      const altMatch = attrs.match(/\balt=(["'])([^"']*)\1/i)
      if (!srcMatch) continue
      const rawSrc = srcMatch[2]
      const rawAlt = altMatch ? altMatch[2] : ''
      const resolvedUrl = resolveImage(rawSrc)
      if (resolvedUrl && !resolvedUrl.startsWith('data:image/gif')) {
        fallbackGallery.push({
          id: `fallback-${fallbackGallery.length}-${rawSrc}`,
          url: resolvedUrl,
          title: rawAlt || section || 'Service photo',
          originalName: rawAlt || rawSrc.split('/').pop(),
        })
      }
    }
  }

  const galleryItems = extraGalleries.length ? extraGalleries : fallbackGallery

  let resolvedHtml = html
    .replace(/(\bsrc)=(["'])(\/images\/[^"']+)\2/g, (_, attr, quote, path) => {
      const resolved = resolveImage(path)
      return `${attr}=${quote}${resolved}${quote} decoding="async" data-hide-on-error="1"`
    })
    .replace(/(\bhref)=(["'])\/download\//g, `$1=$2${import.meta.env.BASE_URL}download/`)

  if (galleryItems.length) {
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
    const resolvedExtra = (leftRailExtra || '')
      .replace(/(\bsrc)=(["'])(\/images\/[^"']+)\2/g, (_, attr, quote, path) => {
        const resolved = resolveImage(path)
        return `${attr}=${quote}${resolved}${quote} decoding="async"`
      })
      .replace(/(\bhref)=(["'])\/download\//g, `$1=$2${import.meta.env.BASE_URL}download/`)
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
      ${resolvedExtra}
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

    const slotIds = portalSlotKeys ? portalSlotKeys.split(',') : []
    if (slotIds.length) {
      const found = {}
      for (const id of slotIds) {
        const el = root.querySelector(`#${id}`)
        if (el) found[id] = el
      }
      setPortalTargets(found)
    }

    const onClick = (e) => {
      const clickedImg = e.target.closest('.content-block img, .simg-item img, .petrol-awards-figure img, .sidebar-img')
      if (clickedImg && !clickedImg.closest('a')) {
        const imgs = Array.from(
          root.querySelectorAll('.content-block img, .simg-item img, .petrol-awards-figure img, .sidebar-img'),
        )
        const items = imgs.map((el) => ({
          src: el.currentSrc || el.getAttribute('src') || '',
          alt: el.getAttribute('alt') || 'Service image',
        }))
        const index = Math.max(0, imgs.indexOf(clickedImg))
        if (items[index]?.src) {
          setLightbox({ items, index })
        }
        return
      }

      const scrollTrigger = e.target.closest('[data-scroll-to]')
      if (scrollTrigger) {
        e.preventDefault()
        const targetId = scrollTrigger.getAttribute('data-scroll-to')
        const el = targetId ? document.getElementById(targetId) : null
        if (el) {
          const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 110)
          window.scrollTo({ top, behavior: 'smooth' })
        }
        return
      }

      const a = e.target.closest('a')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href) return
      if (
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('/download') ||
        href.toLowerCase().endsWith('.pdf')
      ) {
        return
      }
      if (href.startsWith('/') || href.startsWith('#')) {
        e.preventDefault()
        if (href.startsWith('#')) {
          const el = document.getElementById(href.slice(1))
          if (el) {
            const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 110)
            window.scrollTo({ top, behavior: 'smooth' })
          }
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
  }, [resolvedHtml, navigate, showToast, portalSlotKeys])

  useEffect(() => {
    if (!lightbox) return undefined
    const total = lightbox.items.length
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight' && total > 1) {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % total } : null))
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        setLightbox((prev) => (prev ? { ...prev, index: (prev.index - 1 + total) % total } : null))
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  const currentLightboxItem = lightbox ? lightbox.items[lightbox.index] : null

  return (
    <>
      <div ref={ref} dangerouslySetInnerHTML={{ __html: resolvedHtml }} />
      {Object.entries(portalSlots).map(([id, node]) =>
        portalTargets[id] ? createPortal(node, portalTargets[id], id) : null,
      )}
      <ServiceGallery items={galleryItems} />
      {currentLightboxItem
        ? createPortal(
            <div className="svc-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
              <button type="button" className="svc-lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
                ×
              </button>
              {lightbox.items.length > 1 ? (
                <button
                  type="button"
                  className="svc-lightbox-nav prev"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null,
                    )
                  }}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              ) : null}
              <figure className="svc-lightbox-figure" onClick={(e) => e.stopPropagation()}>
                <img src={currentLightboxItem.src} alt={currentLightboxItem.alt} />
                <figcaption>
                  {currentLightboxItem.alt}
                  {lightbox.items.length > 1 ? (
                    <span>
                      {lightbox.index + 1} / {lightbox.items.length}
                    </span>
                  ) : null}
                </figcaption>
              </figure>
              {lightbox.items.length > 1 ? (
                <button
                  type="button"
                  className="svc-lightbox-nav next"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null,
                    )
                  }}
                  aria-label="Next photo"
                >
                  ›
                </button>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
