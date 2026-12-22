import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

function caption(item) {
  const raw = String(item?.title || item?.originalName || 'Service photo')
  return raw.replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ').trim()
}

export default function ServiceGallery({ items = [] }) {
  const photos = items.filter((item) => item?.url)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    if (active < 0) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(-1)
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % photos.length)
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + photos.length) % photos.length)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [active, photos.length])

  if (!photos.length) return null

  const current = photos[active] || null

  return (
    <section className="svc-gallery" aria-label="Photo gallery">
      <div className="container">
        <div className="svc-gallery-head">
          <span className="subpage-badge">Photo Gallery</span>
          <h2>Moments from this service</h2>
          <p>{photos.length} photographs from our centre.</p>
        </div>

        <div className="svc-gallery-grid">
          {photos.map((item, index) => (
            <button
              key={item.id || `${item.url}-${index}`}
              type="button"
              className={`svc-gallery-item${index === 0 ? ' featured' : ''}`}
              onClick={() => setActive(index)}
            >
              <img src={item.url} alt={caption(item)} loading="lazy" decoding="async" />
              <span className="svc-gallery-caption">{caption(item)}</span>
            </button>
          ))}
        </div>
      </div>

      {current
        ? createPortal(
            <div className="svc-lightbox" onClick={() => setActive(-1)} role="dialog" aria-modal="true">
              <button type="button" className="svc-lightbox-close" onClick={() => setActive(-1)} aria-label="Close">
                ×
              </button>
              <button
                type="button"
                className="svc-lightbox-nav prev"
                onClick={(e) => {
                  e.stopPropagation()
                  setActive((i) => (i - 1 + photos.length) % photos.length)
                }}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <figure className="svc-lightbox-figure" onClick={(e) => e.stopPropagation()}>
                <img src={current.url} alt={caption(current)} />
                <figcaption>
                  {caption(current)}
                  <span>
                    {active + 1} / {photos.length}
                  </span>
                </figcaption>
              </figure>
              <button
                type="button"
                className="svc-lightbox-nav next"
                onClick={(e) => {
                  e.stopPropagation()
                  setActive((i) => (i + 1) % photos.length)
                }}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>,
            document.body,
          )
        : null}
    </section>
  )
}
