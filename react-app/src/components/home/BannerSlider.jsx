import { useEffect, useState, useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { publicAsset } from '../../publicAsset'

const SLIDES = [
  {
    image: publicAsset('/images/pic1.jpg'),
    title: 'IOCL Petrol Bunk',
    line: 'Fuel services since 2005 — quantity guaranteed, open around the clock.',
    to: '/services/petrol-bunk',
    video: 'https://www.youtube.com/watch?v=zY6dG_MYtAI',
  },
  {
    image: publicAsset('/images/pic2.jpg'),
    title: 'Subsidized Pharmacy',
    line: 'Essential medicines at a flat discount — care without commercial intent.',
    to: '/services/pharmacy',
  },
  {
    image: publicAsset('/images/pic8.jpg'),
    title: 'Dialysis Division',
    line: 'Life-saving clinical support delivered at subsidized cost for those in need.',
    to: '/services/dialysis',
  },
  {
    image: publicAsset('/images/pic5.jpg'),
    title: 'Hygienic Canteen',
    line: 'Nutritious meals since 2010 — roughly one-third of market price.',
    to: '/services/canteen',
  },
]

const INTERVAL = 4500

export default function BannerSlider() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progressKey, setProgressKey] = useState(0)
  const touchStart = useRef(null)

  const goTo = useCallback((n) => {
    setCurrent(((n % SLIDES.length) + SLIDES.length) % SLIDES.length)
    setProgressKey((k) => k + 1)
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
        {SLIDES.map((slide, i) => (
          <div key={slide.title} className={`single-banner${i === current ? ' active' : ''}`}>
            <div className="banner-bg" style={{ backgroundImage: `url('${slide.image}')` }} />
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
                  {slide.video && (
                    <li>
                      <a
                        href={slide.video}
                        className="video-btn popup-video"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Watch documentary"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        ))}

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
