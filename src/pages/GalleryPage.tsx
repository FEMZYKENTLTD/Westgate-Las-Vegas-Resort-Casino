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
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
            Visual Portfolio · {GALLERY_PHOTOS.length} Verified Resort Photographs
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#111318] sm:text-5xl">
            Inside Westgate Las Vegas Resort &amp; Casino
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-[1.7] text-[#252932] sm:text-lg">
            Explore authentic property photography spanning the Paradise Road golden marquee, onsite
            Monorail platform, palatial Sky Villas, the World’s Largest Race &amp; Sports
            SuperBook®, stage headliners, fine dining, and convention halls.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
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
                  className={`rounded-md px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-[#141923] text-white'
                      : 'border border-[#CFC8BB] bg-white text-[#111318] hover:border-[#141923]'
                  }`}
                >
                  {cat} <span className="ml-1 text-xs opacity-90 tabular-nums">({count})</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Photo Grid (Bright Crisp White Frames) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm transition hover:border-[#141923]/50"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block aspect-[16/11] w-full overflow-hidden border-b border-[#E5E0D5] bg-[#EFECE4] text-left"
                  aria-label={`Open full view: ${photo.title}`}
                >
                  <VerifiedImage
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
                <figcaption className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-wide text-[#7A560C] uppercase">
                      {photo.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#141923] hover:underline"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#7A560C]" />
                      <span>Full View</span>
                    </button>
                  </div>
                  <h2 className="mt-1.5 font-serif text-xl font-bold text-[#111318]">
                    {photo.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141923]/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="fixed top-5 right-5 z-20 rounded-md border border-[#CFC8BB] bg-white p-2.5 text-[#111318] transition hover:border-[#141923]"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length)
            }
            aria-label="Previous photograph"
            className="fixed left-4 z-20 rounded-md border border-[#CFC8BB] bg-white p-3 text-[#111318] transition hover:border-[#141923]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
            aria-label="Next photograph"
            className="fixed right-4 z-20 rounded-md border border-[#CFC8BB] bg-white p-3 text-[#111318] transition hover:border-[#141923]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="w-full max-w-5xl overflow-hidden rounded-lg border border-[#CFC8BB] bg-white shadow-2xl">
            <div className="flex max-h-[72vh] items-center justify-center bg-[#111318]">
              <img
                src={assetUrl(activePhoto.src)}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-2 border-t border-[#D8D2C5] bg-[#F7F5F0] p-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-bold text-[#7A560C] uppercase">
                  {activePhoto.category}
                </span>
                <h3 className="mt-0.5 font-serif text-2xl font-bold text-[#111318]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#252932]">{activePhoto.caption}</p>
              </div>
              <span className="shrink-0 text-sm font-bold text-[#111318] tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
