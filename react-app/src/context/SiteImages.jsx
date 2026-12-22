import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { apiFetch } from '../api'
import { JOURNEY_IMAGE_FALLBACKS } from '../data/journey'
import { PETROL_AWARD_IMAGE_FALLBACKS } from '../data/petrolAwards'
import { publicAsset } from '../publicAsset'

const SiteImagesContext = createContext({
  resolveImage: publicAsset,
  slots: [],
  galleries: {},
  documents: {},
  documentSlots: [],
  loading: true,
  reload: () => {},
})

function normalizeKey(path) {
  return String(path || '').replace(/^\/+/, '')
}

const IMAGE_FALLBACKS = {
  'images/medicalcenter_clinic.jpg': '/images/medicalcenterbanner.jpg',
  'images/cdp_activity.jpg': '/images/pic7.jpg',
  'images/banner5.jpg': '/images/pic4.jpg',
  'images/banner6.jpg': '/images/Opticare.jpg',
  'images/banner7.jpg': '/images/donateblood.jpg',
  'images/banner8.jpg': '/images/medicalcenterbanner.jpg',
  'images/banner9.jpg': '/images/radiology.jpg',
  'images/banner10.jpg': '/images/crematorium.jpg',
  'images/banner11.jpg': '/images/pic7.jpg',
  'images/banner12.jpg': '/images/project.jpg',
  'images/banner13.jpg': '/images/padmasri.jpg',
  'images/banner14.jpg': '/images/donation.jpg',
  'images/banner15.jpg': '/images/petrolbunk.jpg',
  ...JOURNEY_IMAGE_FALLBACKS,
  ...PETROL_AWARD_IMAGE_FALLBACKS,
}

const CACHE_KEY = 'sss-site-images-v1'
const BLANK_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch {
    // storage full or disabled
  }
}

export function SiteImagesProvider({ children }) {
  const [cached] = useState(readCache)
  const [images, setImages] = useState(cached?.images || {})
  const [slots, setSlots] = useState([])
  const [galleries, setGalleries] = useState(cached?.galleries || {})
  const [documents, setDocuments] = useState({})
  const [documentSlots, setDocumentSlots] = useState([])
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(Boolean(cached))

  const reload = useCallback(async () => {
    try {
      const [imageData, documentData] = await Promise.all([
        apiFetch('/api/images'),
        apiFetch('/api/documents').catch(() => ({ documents: {}, slots: [] })),
      ])

      const rawImages = imageData.images || {}
      const rawSlots = imageData.slots || []
      const rawGalleries = imageData.galleries || {}

      setImages(rawImages)
      setSlots(rawSlots.map((slot) => ({
        ...slot,
        url: rawImages[slot.key] || slot.url || null,
      })))
      setGalleries(rawGalleries)
      setDocuments(documentData.documents || {})
      setDocumentSlots((documentData.slots || []).filter((slot) => slot.key !== 'career.openings'))
      writeCache({ images: rawImages, galleries: rawGalleries })
    } catch {
      // keep cached images if the API is unreachable
    } finally {
      setLoading(false)
      setReady(true)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  useEffect(() => {
    const custom = images['images/favicon.png']
    if (!custom) return undefined
    let link = document.querySelector('link[rel="icon"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }
    const previous = link.href
    link.href = custom
    return () => {
      link.href = previous
    }
  }, [images])

  const resolveImage = useCallback(
    (path) => {
      const key = normalizeKey(path)
      if (images[key]) return images[key]
      if (!ready) return BLANK_IMAGE
      if (key === 'images/logo.png' && images['images/logo.jpg']) return images['images/logo.jpg']
      if (key === 'images/logo.jpg' && images['images/logo.png']) return images['images/logo.png']
      const fallback = IMAGE_FALLBACKS[key]
      if (fallback) {
        const fallbackKey = normalizeKey(fallback)
        if (images[fallbackKey]) return images[fallbackKey]
        return publicAsset(fallback)
      }
      return publicAsset(path.startsWith('/') ? path : `/${path}`)
    },
    [images, ready],
  )

  const value = useMemo(
    () => ({
      resolveImage,
      slots,
      galleries,
      documents,
      documentSlots,
      loading,
      reload,
    }),
    [resolveImage, slots, galleries, documents, documentSlots, loading, reload],
  )

  return <SiteImagesContext.Provider value={value}>{children}</SiteImagesContext.Provider>
}

export function useSiteImage() {
  return useContext(SiteImagesContext)
}
