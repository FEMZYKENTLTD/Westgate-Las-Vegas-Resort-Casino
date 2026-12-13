import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { VerifiedImage } from '../components/VerifiedImage'
import { GALLERY_PHOTOS, assetUrl } from '../data/resortData'

const GALLERY_CATEGORIES = [
  'All',
  'Exterior & Transit',
  'Rooms & Sky Villas',
  'Casino & SuperBook®',
  'Shows & Entertainment',
  'Dining & Lounges',
  'Pool, Spa & Conventions',
] as const

export function GalleryPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const visiblePhotos = useMemo(
    () =>
      activeCategory === 'All'
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, visiblePhotos.length])

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#D4AF37]/30 bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#E8CA68] uppercase sm:text-sm">
            Visual Portfolio · {GALLERY_PHOTOS.length} Verified Resort Photographs
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            Inside Westgate Las Vegas Resort &amp; Casino
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-[1.7] text-[#DDD7CB] sm:text-lg">
            Explore authentic property photography spanning the Paradise Road golden marquee, onsite
            Monorail platform, palatial Sky Villas, the World’s Largest Race &amp; Sports
            SuperBook®, stage headliners, fine dining, and convention halls.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? GALLERY_PHOTOS.length
                  : GALLERY_PHOTOS.filter((p) => p.category === cat).length
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat)
                    setLightboxIndex(null)
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[#D4AF37] font-bold text-[#09090B]'
                      : 'border border-white/20 bg-[#111116] text-[#FAF7F2] hover:border-[#D4AF37]/60'
                  }`}
                >
                  {cat}{' '}
                  <span className="ml-1 font-mono text-xs opacity-90 tabular-nums">({count})</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="bg-[#0D0D11] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="group overflow-hidden rounded-2xl border border-white/15 bg-[#111116]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block aspect-[16/11] w-full overflow-hidden text-left"
                  aria-label={`Open full view: ${photo.title}`}
                >
                  <VerifiedImage
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 bg-[#09090B]/95 px-3 py-1.5 text-xs font-semibold text-[#E8CA68] opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                    Inspect
                  </span>
                </button>
                <figcaption className="p-5">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                    {photo.category}
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-bold text-[#FAF7F2]">
                    {photo.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#DDD7CB]">{photo.caption}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="fixed top-5 right-5 z-20 rounded-full border border-white/25 bg-[#111116] p-2.5 text-[#FAF7F2] transition hover:border-[#D4AF37]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                )
              }
              aria-label="Previous photograph"
              className="fixed left-4 z-20 rounded-full border border-white/25 bg-[#111116]/95 p-3 text-[#FAF7F2] transition hover:border-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
              aria-label="Next photograph"
              className="fixed right-4 z-20 rounded-full border border-white/25 bg-[#111116]/95 p-3 text-[#FAF7F2] transition hover:border-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-5xl overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#111116]"
            >
              <div className="flex max-h-[72vh] items-center justify-center bg-black">
                <img
                  src={assetUrl(activePhoto.src)}
                  alt={activePhoto.title}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#E8CA68] uppercase">
                    {activePhoto.category}
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#DDD7CB]">{activePhoto.caption}</p>
                </div>
                <span className="shrink-0 font-mono text-sm font-semibold text-[#E8CA68] tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(visiblePhotos.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
