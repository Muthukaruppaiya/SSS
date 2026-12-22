import { useMemo, useRef, useState } from 'react'
import { apiFetch } from '../../api'
import { useSiteImage } from '../../context/SiteImages'
import { PETROL_AWARD_IMAGE_FALLBACKS } from '../../data/petrolAwards'

const MAX_BYTES = 15 * 1024 * 1024
const ACCEPT = 'image/jpeg,image/png,image/gif,image/webp,image/svg+xml'

const FALLBACK_MAP = {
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
  'images/medicalcenter_clinic.jpg': '/images/medicalcenterbanner.jpg',
  'images/cdp_activity.jpg': '/images/pic7.jpg',
  'images/journey/formation-of-the-trust.jpg': '/images/founder/founder-portrait.jpg',
  'images/journey/petrol-bunk-singanallur.jpg': '/images/pic1.jpg',
  'images/journey/pharmacy.jpg': '/images/pharm0.jpg',
  'images/journey/diagnostic-centre.jpg': '/images/pic4.jpg',
  'images/journey/medical-centre.jpg': '/images/medicalcenterbanner.jpg',
  'images/journey/canteen.jpg': '/images/canteen.jpg',
  'images/journey/farming-initiative.jpg': '/images/donation.jpg',
  'images/journey/blood-bank.jpg': '/images/pic3.jpg',
  'images/journey/lpg-crematorium.jpg': '/images/crematorium.jpg',
  'images/journey/radiology-division.jpg': '/images/radiology.jpg',
  'images/journey/dialysis-centre.jpg': '/images/dialysis.jpg',
  'images/journey/cdp-preschool.jpg': '/images/pic7.jpg',
  'images/journey/opticare-division.jpg': '/images/optigallery.JPG',
  'images/journey/optical-lens-lab.jpg': '/images/Opticare.jpg',
  'images/journey/saibaba-colony-branch.jpg': '/images/medicalcenterbanner.jpg',
  'images/journey/singanallur-bus-stand.jpg': '/images/project.jpg',
  'images/journey/goshala-dairy.jpg': '/images/canteen.jpg',
  'images/journey/miyawaki-afforestation.jpg': '/images/donation.jpg',
  'images/journey/petrol-bunk-kangeyampalayam.jpg': '/images/petrolbunk.jpg',
  'images/journey/kuniamuthur-snacks.jpg': '/images/canteen.jpg',
  'images/journey/kuniamuthur-optical.jpg': '/images/Opticare.jpg',
  ...PETROL_AWARD_IMAGE_FALLBACKS,
}

const SECTION_ORDER = ['Brand', 'Home Banners', 'Journal', 'Petrol Bunk Awards', 'Pages & General']

function isHomeBanners(sec) {
  return sec === 'Home Banners' || sec === 'Home banners'
}

function isServiceSection(sec) {
  return String(sec || '').startsWith('Services: ')
}

function supportsGallery(sec) {
  return isServiceSection(sec)
}

function sectionTitle(sec) {
  if (isHomeBanners(sec)) return 'Home Banner Sliders'
  if (sec === 'Journal') return 'Journal / Journey Milestones'
  if (isServiceSection(sec)) return `${sec.replace('Services: ', '')} Division Images`
  return sec
}

function sectionPillLabel(sec) {
  if (isHomeBanners(sec)) return 'Home Banners'
  if (sec === 'Journal') return 'Journal'
  if (isServiceSection(sec)) return sec.replace('Services: ', '')
  return sec
}

function sortSections(list) {
  return [...list].sort((a, b) => {
    const ai = SECTION_ORDER.findIndex((name) => name === a || (name === 'Home Banners' && isHomeBanners(a)))
    const bi = SECTION_ORDER.findIndex((name) => name === b || (name === 'Home Banners' && isHomeBanners(b)))
    const aRank = ai === -1 ? (isServiceSection(a) ? 100 : 50) : ai
    const bRank = bi === -1 ? (isServiceSection(b) ? 100 : 50) : bi
    if (aRank !== bRank) return aRank - bRank
    return a.localeCompare(b)
  })
}

function validateImageFile(file) {
  if (!file) return 'No file selected'
  if (!/^image\/(jpeg|png|gif|webp|svg\+xml)$/i.test(file.type || '')) {
    return `${file.name}: only JPG, PNG, GIF, WEBP or SVG allowed`
  }
  if (file.size > MAX_BYTES) {
    return `${file.name}: must be 15 MB or smaller`
  }
  return null
}

export default function AdminImages() {
  const { slots, galleries, resolveImage, reload } = useSiteImage()
  const [query, setQuery] = useState('')
  const [section, setSection] = useState('All')
  const [filterCustom, setFilterCustom] = useState(false)
  const [filterMissing, setFilterMissing] = useState(false)
  const [busyKey, setBusyKey] = useState('')
  const [progress, setProgress] = useState('')
  const [message, setMessage] = useState(null)
  const [modalSlot, setModalSlot] = useState(null)
  const [dragOverKey, setDragOverKey] = useState('')
  const [bulkDragSection, setBulkDragSection] = useState('')

  const fileRef = useRef(null)
  const pendingKey = useRef('')
  const galleryFileRef = useRef(null)
  const pendingGallerySection = useRef('')
  const bulkFileRef = useRef(null)
  const pendingBulkSection = useRef('')
  const pendingBulkMode = useRef('fill')

  const rawSections = useMemo(
    () => Array.from(new Set(slots.map((slot) => slot.section))),
    [slots],
  )

  const sections = useMemo(() => ['All', ...sortSections(rawSections)], [rawSections])

  const sectionCounts = useMemo(() => {
    const map = { All: slots.length }
    for (const slot of slots) {
      map[slot.section] = (map[slot.section] || 0) + 1
    }
    return map
  }, [slots])

  const uploadedCounts = useMemo(() => {
    const map = { All: 0 }
    for (const slot of slots) {
      if (!slot.url) continue
      map.All += 1
      map[slot.section] = (map[slot.section] || 0) + 1
    }
    return map
  }, [slots])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return slots.filter((slot) => {
      if (section !== 'All' && slot.section !== section) return false
      if (filterCustom && !slot.url && !slot.originalName) return false
      if (filterMissing && !(slot.originalName && !slot.url)) return false
      if (!q) return true
      return `${slot.label} ${slot.key} ${slot.section}`.toLowerCase().includes(q)
    })
  }, [slots, query, section, filterCustom, filterMissing])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const slot of filtered) {
      if (!map.has(slot.section)) map.set(slot.section, [])
      map.get(slot.section).push(slot)
    }
    return new Map(sortSections([...map.keys()]).map((key) => [key, map.get(key)]))
  }, [filtered])

  const showToast = (type, text) => setMessage({ type, text })

  const chooseFile = (key) => {
    pendingKey.current = key
    fileRef.current?.click()
  }

  const uploadFileForKey = async (key, file, { silent = false } = {}) => {
    const error = validateImageFile(file)
    if (error) {
      if (!silent) showToast('error', error)
      throw new Error(error)
    }
    if (!silent) {
      setBusyKey(key)
      setMessage(null)
    }
    try {
      const body = new FormData()
      body.append('key', key)
      body.append('image', file)
      await apiFetch('/api/images', { method: 'POST', body })
      if (!silent) {
        await reload()
        showToast('success', `Updated ${key}`)
      }
    } catch (err) {
      if (!silent) showToast('error', err.message || 'Upload failed')
      throw err
    } finally {
      if (!silent) {
        setBusyKey('')
        setDragOverKey('')
      }
    }
  }

  const onFileChange = (e) => {
    const file = e.target.files?.[0]
    const key = pendingKey.current
    e.target.value = ''
    if (file && key) uploadFileForKey(key, file)
  }

  const triggerBulkUpload = (groupSection, mode = 'fill') => {
    pendingBulkSection.current = groupSection
    pendingBulkMode.current = mode
    bulkFileRef.current?.click()
  }

  const onBulkFilesChange = async (e) => {
    const files = Array.from(e.target.files || [])
    const sec = pendingBulkSection.current
    const mode = pendingBulkMode.current
    e.target.value = ''
    if (!files.length || !sec) return

    const sectionSlots = slots.filter((slot) => slot.section === sec)
    const targets =
      mode === 'replace'
        ? sectionSlots
        : sectionSlots.filter((slot) => !slot.url)

    if (!targets.length) {
      showToast(
        'error',
        mode === 'replace'
          ? `No slots found in ${sec}`
          : `All slots in ${sec} already have custom uploads. Use “Replace all in module” instead.`,
      )
      return
    }

    const ready = []
    const rejected = []
    for (const file of files) {
      const error = validateImageFile(file)
      if (error) rejected.push(error)
      else ready.push(file)
    }

    if (!ready.length) {
      showToast('error', rejected.join('; ') || 'No valid images selected')
      return
    }

    const pairs = ready.slice(0, targets.length).map((file, i) => ({ file, slot: targets[i] }))
    const skippedExtra = Math.max(0, ready.length - targets.length)

    setBusyKey(`bulk-${sec}`)
    setMessage(null)
    setProgress('')

    let uploaded = 0
    const failed = [...rejected]
    try {
      for (let i = 0; i < pairs.length; i += 1) {
        const { file, slot } = pairs[i]
        setProgress(`Uploading ${i + 1} of ${pairs.length} → ${slot.label}`)
        try {
          await uploadFileForKey(slot.key, file, { silent: true })
          uploaded += 1
        } catch (err) {
          failed.push(`${file.name}: ${err.message || 'failed'}`)
        }
      }
      await reload()
      const extraNote = skippedExtra
        ? ` ${skippedExtra} extra file(s) ignored (only ${targets.length} slot${targets.length === 1 ? '' : 's'} available).`
        : ''
      if (failed.length) {
        showToast(
          uploaded ? 'success' : 'error',
          `Uploaded ${uploaded} of ${pairs.length} in ${sec}.${extraNote} Issues: ${failed.join('; ')}`,
        )
      } else {
        showToast(
          'success',
          `Uploaded ${uploaded} image${uploaded === 1 ? '' : 's'} to ${sectionTitle(sec)}.${extraNote}`,
        )
      }
    } finally {
      setBusyKey('')
      setProgress('')
      setBulkDragSection('')
    }
  }

  const triggerGalleryUpload = (groupSection) => {
    pendingGallerySection.current = groupSection
    galleryFileRef.current?.click()
  }

  const onGalleryFilesChange = async (e) => {
    const files = Array.from(e.target.files || [])
    const sec = pendingGallerySection.current
    e.target.value = ''
    if (!files.length || !sec) return

    const ready = []
    const rejected = []
    for (const file of files) {
      const error = validateImageFile(file)
      if (error) rejected.push(error)
      else ready.push(file)
    }

    setBusyKey(`gallery-${sec}`)
    setMessage(null)
    setProgress('')

    try {
      if (!ready.length) {
        showToast('error', rejected.join('; ') || 'No valid gallery images')
        return
      }

      let uploaded = 0
      const failed = [...rejected]
      for (let i = 0; i < ready.length; i += 1) {
        const file = ready[i]
        setProgress(`Gallery ${i + 1} of ${ready.length}: ${file.name}`)
        try {
          const body = new FormData()
          body.append('section', sec)
          body.append('images', file)
          await apiFetch('/api/images/gallery', { method: 'POST', body })
          uploaded += 1
        } catch (err) {
          failed.push(`${file.name}: ${err.message || 'upload failed'}`)
        }
      }

      await reload()
      if (failed.length) {
        showToast(
          uploaded ? 'success' : 'error',
          `Gallery uploaded ${uploaded} of ${ready.length}. Issues: ${failed.join('; ')}`,
        )
      } else {
        showToast('success', `Uploaded ${uploaded} gallery image${uploaded === 1 ? '' : 's'} to ${sec}`)
      }
    } catch (err) {
      showToast('error', err.message || 'Gallery upload failed')
    } finally {
      setBusyKey('')
      setProgress('')
    }
  }

  const deleteGalleryItem = async (id, title) => {
    if (!window.confirm(`Delete gallery image "${title || id}"?`)) return
    setBusyKey(`gallery-del-${id}`)
    setMessage(null)
    try {
      await apiFetch(`/api/images/gallery/${id}`, { method: 'DELETE' })
      await reload()
      showToast('success', 'Gallery image deleted')
    } catch (err) {
      showToast('error', err.message || 'Failed to delete gallery image')
    } finally {
      setBusyKey('')
    }
  }

  const restore = async (key) => {
    setBusyKey(key)
    setMessage(null)
    try {
      await apiFetch(`/api/images?key=${encodeURIComponent(key)}`, { method: 'DELETE' })
      await reload()
      showToast('success', `Restored default for ${key}`)
    } catch (err) {
      showToast('error', err.message || 'Failed to restore default')
    } finally {
      setBusyKey('')
    }
  }

  const handleDragOver = (e, key) => {
    e.preventDefault()
    e.stopPropagation()
    if (dragOverKey !== key) setDragOverKey(key)
  }

  const handleDragLeave = (e, key) => {
    e.preventDefault()
    e.stopPropagation()
    if (dragOverKey === key) setDragOverKey('')
  }

  const handleDrop = (e, key) => {
    e.preventDefault()
    e.stopPropagation()
    const file = e.dataTransfer.files?.[0]
    if (file) uploadFileForKey(key, file)
  }

  const handleBulkDragOver = (e, sec) => {
    e.preventDefault()
    e.stopPropagation()
    if (bulkDragSection !== sec) setBulkDragSection(sec)
  }

  const handleBulkDragLeave = (e, sec) => {
    e.preventDefault()
    e.stopPropagation()
    if (bulkDragSection === sec) setBulkDragSection('')
  }

  const handleBulkDrop = (e, sec) => {
    e.preventDefault()
    e.stopPropagation()
    const files = Array.from(e.dataTransfer.files || [])
    setBulkDragSection('')
    if (!files.length) return
    pendingBulkSection.current = sec
    pendingBulkMode.current = 'fill'
    const dt = new DataTransfer()
    files.forEach((file) => dt.items.add(file))
    bulkFileRef.current.files = dt.files
    onBulkFilesChange({ target: bulkFileRef.current })
  }

  const getCardImgSrc = (slot) => {
    if (slot.url) return slot.url
    const path = slot.defaultPath || slot.key
    const custom = resolveImage(path)
    if (custom && !custom.includes('/images/banner')) return custom
    return FALLBACK_MAP[slot.key] || custom || '/images/logo.png'
  }

  const handleImgError = (e, slot) => {
    const fallback = FALLBACK_MAP[slot.key] || '/images/logo.png'
    if (e.target.src !== fallback) e.target.src = fallback
  }

  return (
    <>
      <div className="admin-header-panel">
        <div className="admin-header-title">
          <h2>Website Image & Banner Manager</h2>
          <p>
            Upload or replace images for every module — Brand, Home Banners, Journal, Pages, and all service
            divisions. Drag files onto a card, or use bulk upload to fill a whole module at once.
          </p>
        </div>
        <div className="admin-header-filters">
          <button
            type="button"
            className={`admin-btn ${filterCustom ? 'active' : 'outline'}`}
            onClick={() => {
              setFilterCustom((v) => !v)
              if (!filterCustom) setFilterMissing(false)
            }}
          >
            {filterCustom ? 'Custom only ✓' : 'Custom uploads'}
          </button>
          <button
            type="button"
            className={`admin-btn ${filterMissing ? 'active' : 'outline'}`}
            onClick={() => {
              setFilterMissing((v) => !v)
              if (!filterMissing) setFilterCustom(false)
            }}
          >
            {filterMissing ? 'Missing only ✓' : 'Missing files'}
          </button>
        </div>
      </div>

      {message ? (
        <div className={`admin-toast ${message.type === 'success' ? 'success' : 'error'}`}>
          <span>{message.text}</span>
          <button type="button" onClick={() => setMessage(null)} aria-label="Dismiss">
            ×
          </button>
        </div>
      ) : null}

      {progress ? (
        <div className="admin-upload-progress" role="status">
          <div className="admin-upload-progress-bar" />
          <span>{progress}</span>
        </div>
      ) : null}

      <input ref={fileRef} className="admin-file-input" type="file" accept={ACCEPT} onChange={onFileChange} />
      <input
        ref={bulkFileRef}
        className="admin-file-input"
        type="file"
        accept={ACCEPT}
        multiple
        onChange={onBulkFilesChange}
      />
      <input
        ref={galleryFileRef}
        className="admin-file-input"
        type="file"
        accept={ACCEPT}
        multiple
        onChange={onGalleryFilesChange}
      />

      <div className="admin-toolbar-wrap">
        <div className="admin-search-bar">
          <div className="admin-search-input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="admin-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search label, path, or module (logo, journal, pharmacy…)"
            />
          </div>
          {query ? (
            <button type="button" className="admin-btn outline" onClick={() => setQuery('')}>
              Clear
            </button>
          ) : null}
        </div>

        <div className="admin-category-pills">
          {sections.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`admin-pill ${section === sec ? 'active' : ''}`}
              onClick={() => setSection(sec)}
            >
              {sectionPillLabel(sec)}
              <span className="admin-pill-count">
                {uploadedCounts[sec] || 0}/{sectionCounts[sec] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {Array.from(grouped.entries()).map(([group, items]) => {
        const customCount = items.filter((item) => Boolean(item.url)).length
        const emptyCount = items.length - customCount
        const secGalleries = galleries[group] || []
        const galleryOk = supportsGallery(group)
        const bulkBusy = busyKey === `bulk-${group}`
        const galleryBusy = busyKey === `gallery-${group}`

        return (
          <div
            className={`admin-section${bulkDragSection === group ? ' is-bulk-drag' : ''}`}
            key={group}
            onDragOver={(e) => handleBulkDragOver(e, group)}
            onDragLeave={(e) => handleBulkDragLeave(e, group)}
            onDrop={(e) => handleBulkDrop(e, group)}
          >
            <div className="admin-section-header">
              <div>
                <h2 className="admin-section-title">
                  {sectionTitle(group)}
                  <span
                    className={`admin-chip ${
                      isHomeBanners(group) ? 'banner' : isServiceSection(group) ? 'service' : group === 'Journal' ? 'journal' : ''
                    }`}
                  >
                    {items.length} slots · {customCount} uploaded
                    {galleryOk ? ` · ${secGalleries.length} gallery` : ''}
                  </span>
                </h2>
                <p className="admin-section-hint">
                  {isHomeBanners(group)
                    ? 'Home page hero slider images (up to 15).'
                    : group === 'Journal'
                      ? 'Our Journey timeline cards — each milestone photo can be replaced here.'
                      : galleryOk
                        ? 'Fixed page images below. Use gallery upload for extra service photos.'
                        : 'Drop one image on a card, or bulk-upload several files to fill empty slots in order.'}
                </p>
              </div>

              <div className="admin-section-actions">
                <button
                  type="button"
                  className="admin-btn"
                  disabled={bulkBusy || emptyCount === 0}
                  onClick={() => triggerBulkUpload(group, 'fill')}
                  title="Fill empty slots with multiple images in order"
                >
                  {bulkBusy ? 'Uploading…' : `Bulk fill empty (${emptyCount})`}
                </button>
                <button
                  type="button"
                  className="admin-btn outline"
                  disabled={bulkBusy}
                  onClick={() => triggerBulkUpload(group, 'replace')}
                  title="Replace slots from the top using multiple selected files"
                >
                  Replace in order
                </button>
                {galleryOk ? (
                  <button
                    type="button"
                    className="admin-btn outline"
                    disabled={galleryBusy}
                    onClick={() => triggerGalleryUpload(group)}
                  >
                    {galleryBusy ? 'Uploading gallery…' : 'Upload gallery images'}
                  </button>
                ) : null}
              </div>
            </div>

            <div className="admin-bulk-drop-hint">
              Drop multiple images anywhere in this module to fill empty slots in order
            </div>

            {galleryOk && secGalleries.length > 0 ? (
              <div className="admin-gallery-panel">
                <h4 className="admin-gallery-title">Gallery images ({secGalleries.length})</h4>
                <div className="admin-grid admin-grid-gallery">
                  {secGalleries.map((item) => (
                    <article className="admin-card" key={item.id}>
                      <div className="admin-card-preview-wrap is-compact">
                        <span className="admin-card-status-badge custom">Gallery #{item.id}</span>
                        <img className="admin-card-img" src={item.url} alt={item.title} />
                        <div className="admin-card-overlay-actions">
                          <button
                            type="button"
                            className="admin-btn ghost sm"
                            onClick={() =>
                              setModalSlot({
                                label: item.title,
                                key: item.originalName,
                                imgSrc: item.url,
                                url: item.url,
                              })
                            }
                          >
                            Zoom
                          </button>
                        </div>
                      </div>
                      <div className="admin-card-body is-compact">
                        <div className="admin-card-title is-ellipsis" title={item.originalName}>
                          {item.originalName}
                        </div>
                        <div className="admin-card-actions">
                          <button
                            type="button"
                            className="admin-btn danger sm"
                            style={{ width: '100%' }}
                            disabled={busyKey === `gallery-del-${item.id}`}
                            onClick={() => deleteGalleryItem(item.id, item.originalName)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="admin-grid">
              {items.map((slot) => {
                const isCustom = Boolean(slot.url)
                const isMissing = Boolean(slot.originalName && !slot.url)
                const isDragOver = dragOverKey === slot.key
                const isBusy = busyKey === slot.key
                const imgSrc = getCardImgSrc(slot)

                return (
                  <article
                    className={`admin-card ${isDragOver ? 'is-dragover' : ''} ${isBusy ? 'is-busy' : ''}`}
                    key={slot.key}
                    onDragOver={(e) => handleDragOver(e, slot.key)}
                    onDragLeave={(e) => handleDragLeave(e, slot.key)}
                    onDrop={(e) => handleDrop(e, slot.key)}
                  >
                    <div
                      className="admin-card-preview-wrap"
                      role="button"
                      tabIndex={0}
                      title="Click or drop an image to upload"
                      onClick={() => !isBusy && chooseFile(slot.key)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          if (!isBusy) chooseFile(slot.key)
                        }
                      }}
                    >
                      <span
                        className={`admin-card-status-badge ${
                          isMissing ? 'missing' : isCustom ? 'custom' : 'default'
                        }`}
                      >
                        {isMissing ? 'Upload missing' : isCustom ? 'Custom upload' : 'Default asset'}
                      </span>

                      <img
                        className="admin-card-img"
                        src={imgSrc}
                        alt={slot.label}
                        onError={(e) => handleImgError(e, slot)}
                      />

                      <div className="admin-drop-overlay" aria-hidden="true">
                        <strong>Drop to upload</strong>
                        <span>JPG · PNG · WEBP · GIF · max 15 MB</span>
                      </div>

                      <div className="admin-card-overlay-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="admin-btn ghost sm"
                          onClick={() => setModalSlot({ ...slot, imgSrc })}
                        >
                          Zoom
                        </button>
                        <button
                          type="button"
                          className="admin-btn sm"
                          disabled={isBusy}
                          onClick={() => chooseFile(slot.key)}
                        >
                          Replace
                        </button>
                      </div>
                    </div>

                    <div className="admin-card-body">
                      <h3 className="admin-card-title">{slot.label}</h3>
                      <div className="admin-card-meta">
                        {isMissing ? (
                          <span className="admin-meta-warn">Re-upload {slot.originalName}</span>
                        ) : isCustom ? (
                          <span className="admin-meta-ok">
                            Updated{slot.originalName ? ` · ${slot.originalName}` : ''}
                          </span>
                        ) : (
                          <span>
                            Default: <code>{slot.key}</code>
                          </span>
                        )}
                      </div>

                      <div className="admin-card-actions">
                        <button
                          type="button"
                          className="admin-btn sm"
                          disabled={isBusy}
                          onClick={() => chooseFile(slot.key)}
                        >
                          {isBusy ? 'Saving…' : 'Upload image'}
                        </button>
                        <button
                          type="button"
                          className="admin-btn danger sm"
                          disabled={isBusy || !isCustom}
                          onClick={() => restore(slot.key)}
                          title="Reset to default image"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        )
      })}

      {!filtered.length ? (
        <div className="admin-empty">
          <h3>No image slots match your filters</h3>
          <p>Try clearing search or switching category.</p>
          <button
            type="button"
            className="admin-btn outline"
            onClick={() => {
              setQuery('')
              setSection('All')
              setFilterCustom(false)
              setFilterMissing(false)
            }}
          >
            Reset all filters
          </button>
        </div>
      ) : null}

      {modalSlot ? (
        <div className="admin-modal-backdrop" onClick={() => setModalSlot(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>{modalSlot.label}</h3>
              <button type="button" className="admin-modal-close" onClick={() => setModalSlot(null)}>
                ×
              </button>
            </div>
            <div className="admin-modal-img-wrap">
              <img src={modalSlot.imgSrc} alt={modalSlot.label} />
            </div>
            <div className="admin-modal-body">
              <p className="admin-modal-meta">
                <strong>Slot:</strong> <code>{modalSlot.key}</code>
              </p>
              <p className="admin-modal-meta">
                <strong>Status:</strong> {modalSlot.url ? 'Custom uploaded image' : 'Default website asset'}
              </p>
              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn"
                  onClick={() => {
                    const key = modalSlot.key
                    setModalSlot(null)
                    if (key && String(key).includes('/')) chooseFile(key)
                  }}
                >
                  Replace image
                </button>
                <button type="button" className="admin-btn outline" onClick={() => setModalSlot(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
