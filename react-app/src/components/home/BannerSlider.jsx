import { useEffect, useState, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSiteImage } from '../../context/SiteImages'

const SLIDES = [
  {
    key: 'images/banner12.jpg',
    fallback: '/images/project.jpg',
    title: 'Project',
    to: '/services/project-division',
  },
  {
    key: 'images/banner13.jpg',
    fallback: '/images/padmasri.jpg',
    title: 'Goshala',
    to: '/services/project-division',
  },
  {
    key: 'images/banner14.jpg',
    fallback: '/images/donation.jpg',
    title: 'Miyawaki',
    to: '/services/project-division',
  },
  {
    key: 'images/banner15.jpg',
    fallback: '/images/petrolbunk.jpg',
    title: 'Organic Farm',
    to: '/services/project-division',
  },
  {
    key: 'images/banner11.jpg',
    fallback: '/images/pic7.jpg',
    title: 'School',
    to: '/services/cdp-school',
  },
  {
    key: 'images/banner8.jpg',
    fallback: '/images/medicalcenterbanner.jpg',
    title: 'Medical Centre',
    to: '/services/medical-centre',
  },
  {
    key: 'images/banner5.jpg',
    fallback: '/images/pic4.jpg',
    title: 'Diagnostic Centre',
    to: '/services/diagnostic-centre',
  },
  {
    key: 'images/banner7.jpg',
    fallback: '/images/donateblood.jpg',
    title: 'Blood Centre',
    to: '/services/blood-bank',
  },
  {
    key: 'images/banner9.jpg',
    fallback: '/images/radiology.jpg',
    title: 'Radiology Centre',
    to: '/services/radiology',
  },
  {
    key: 'images/pic8.jpg',
    fallback: '/images/pic8.jpg',
    title: 'Dialysis Centre',
    to: '/services/dialysis',
  },
  {
    key: 'images/pic5.jpg',
    fallback: '/images/pic5.jpg',
    title: 'Canteen',
    to: '/services/canteen',
  },
  {
    key: 'images/banner10.jpg',
    fallback: '/images/crematorium.jpg',
    title: 'Crematorium',
    to: '/services/crematorium',
  },
  {
    key: 'images/banner6.jpg',
    fallback: '/images/Opticare.jpg',
    title: 'Opticare',
    to: '/services/opticare',
  },
  {
    key: 'images/pic2.jpg',
    fallback: '/images/pic2.jpg',
    title: 'Pharmacy',
    to: '/services/pharmacy',
  },
  {
    key: 'images/pic1.jpg',
    fallback: '/images/pic1.jpg',
    title: 'Petrol Bunk',
    to: '/services/petrol-bunk',
  },
]

const INTERVAL = 4500

export default function BannerSlider() {
  const { resolveImage } = useSiteImage()
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progressKey, setProgressKey] = useState(0)
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0, 1, SLIDES.length - 1]))
  const touchStart = useRef(null)

  const goTo = useCallback((n) => {
    const nextIdx = ((n % SLIDES.length) + SLIDES.length) % SLIDES.length
    setCurrent(nextIdx)
    setProgressKey((k) => k + 1)
    setLoadedSlides((prev) => {
      const prevNeighbor = (nextIdx - 1 + SLIDES.length) % SLIDES.length
      const nextNeighbor = (nextIdx + 1) % SLIDES.length
      if (prev.has(nextIdx) && prev.has(prevNeighbor) && prev.has(nextNeighbor)) return prev
      const updated = new Set(prev)
      updated.add(nextIdx)
      updated.add(prevNeighbor)
      updated.add(nextNeighbor)
      return updated
    })
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => goTo(current + 1), INTERVAL)
    return () => clearInterval(timer)
  }, [current, goTo, paused])

  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchStart.current == null) return
    const dx = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1))
    touchStart.current = null
  }

  return (
    <section
      id="home"
      className="banner-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        type="button"
        className="slide-arrow prev-arrow"
        aria-label="Previous slide"
        onClick={() => goTo(current - 1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        type="button"
        className="slide-arrow next-arrow"
        aria-label="Next slide"
        onClick={() => goTo(current + 1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div id="bannerSlider">
        {SLIDES.map((slide, i) => {
          const isLoaded = loadedSlides.has(i)
          const customUrl = isLoaded ? resolveImage(slide.key) : ''
          const imageUrl = isLoaded
            ? customUrl.includes('/images/banner')
              ? resolveImage(slide.fallback)
              : customUrl
            : ''
          return (
            <div key={slide.key || slide.title} className={`single-banner${i === current ? ' active' : ''}`}>
              <div
                className="banner-bg"
                style={imageUrl ? { backgroundImage: `url('${imageUrl}')` } : undefined}
              />
            <div className="banner-veil" aria-hidden="true" />
            <div className="container">
              <div className="banner-text">
                <p className="banner-brand">Shanthi Social Services</p>
                <h1 className="title">{slide.title}</h1>
                <p className="banner-line">{slide.line}</p>
                <ul className="banner-btns">
                  <li>
                    <Link to={slide.to} className="main-btn">
                      Read More
                      <span className="icon" aria-hidden="true">
                        +
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )})}

        <div className="banner-footer-ui">
          <ul className="banner-dots" role="tablist" aria-label="Banner slides">
            {SLIDES.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  className={`banner-dot${i === current ? ' active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === current ? 'true' : undefined}
                />
              </li>
            ))}
          </ul>
          <div className="banner-progress" aria-hidden="true">
            <span
              key={progressKey}
              className={`banner-progress-bar${paused ? ' is-paused' : ''}`}
              style={{ animationDuration: `${INTERVAL}ms` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
