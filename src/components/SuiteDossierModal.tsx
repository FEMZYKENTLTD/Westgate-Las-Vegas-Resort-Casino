import {
  BedDouble,
  Calendar,
  Check,
  ExternalLink,
  Eye,
  Maximize2,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { AccommodationItem } from '../data/resortData'
import { VerifiedImage } from './VerifiedImage'

interface SuiteDossierModalProps {
  room: AccommodationItem | null
  onClose: () => void
  onReserve: (roomId: string) => void
}

export function SuiteDossierModal({ room, onClose, onReserve }: SuiteDossierModalProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  useEffect(() => {
    if (!room) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [room, onClose])

  if (!room) return null

  const photos = room.galleryImages
  const activePhoto =
    selectedPhoto && photos.includes(selectedPhoto) ? selectedPhoto : photos[0] || room.image
  const photoIdx = Math.max(0, photos.indexOf(activePhoto))

  const scalePercent = Math.min(
    100,
    Math.max(18, Math.round((Math.log(room.sqFtNum) / Math.log(15400)) * 100)),
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="suite-dossier-title"
    >
      <div onClick={onClose} className="fixed inset-0 bg-[#141923]/70" />

      <div className="relative z-10 max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#CFC8BB] bg-white text-[#111318] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between border-b border-[#D8D2C5] bg-[#F7F5F0] px-6 py-4">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
              Architectural Suite Dossier · {room.category}
            </p>
            <h2
              id="suite-dossier-title"
              className="mt-1 font-serif text-2xl font-bold text-[#111318] sm:text-3xl"
            >
              {room.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close suite dossier"
            className="rounded-md border border-[#CFC8BB] bg-white p-2 text-[#252932] transition hover:border-[#141923] hover:text-[#111318]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid gap-6 p-6 lg:grid-cols-12">
          {/* Left: Multi-Photo Gallery (Unobstructed 100% Brightness) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-[#EFECE4]">
              <div className="aspect-[16/11] w-full">
                <VerifiedImage
                  src={activePhoto}
                  alt={`${room.name} interior view ${photoIdx + 1}`}
                  priority
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#D8D2C5] bg-[#F7F5F0] px-3.5 py-2 text-xs font-semibold text-[#252932]">
                <span>{room.badge || room.category}</span>
                <span className="tabular-nums">
                  Photo {photoIdx + 1} of {photos.length}
                </span>
              </div>
            </div>

            {photos.length > 1 && (
              <div className="grid grid-cols-3 gap-2.5">
                {photos.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setSelectedPhoto(imgSrc)}
                    aria-label={`View photo ${idx + 1} of ${room.name}`}
                    className={`overflow-hidden rounded-md border-2 transition ${
                      idx === photoIdx
                        ? 'border-[#141923] shadow-sm'
                        : 'border-[#D8D2C5] hover:border-[#7A560C]'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full">
                      <VerifiedImage src={imgSrc} alt={`${room.name} thumbnail ${idx + 1}`} />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Proportional Floor-Area Scale Indicator */}
            <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-4">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-semibold text-[#252932] uppercase">
                  Proportional Scale (400 - 15,400 Sq. Ft.)
                </span>
                <span className="font-bold text-[#111318] tabular-nums">{room.sqFt}</span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#D8D2C5]">
                <div
                  className="h-full rounded-full bg-[#141923]"
                  style={{ width: `${scalePercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Verified Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#454B57]">
                    <Maximize2 className="h-4 w-4 text-[#7A560C]" />
                    Floor Area
                  </span>
                  <p className="mt-1 text-base font-bold text-[#111318] tabular-nums">
                    {room.sqFt}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#454B57]">
                    <Users className="h-4 w-4 text-[#7A560C]" />
                    Occupancy
                  </span>
                  <p className="mt-1 text-base font-bold text-[#111318]">{room.sleeps}</p>
                </div>
              </div>

              <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-4 text-sm">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#111318]">
                  <BedDouble className="h-4 w-4 text-[#7A560C]" />
                  {room.bedding}
                </span>
                <p className="mt-1.5 text-[#252932]">
                  <strong className="text-[#111318]">Refreshment &amp; Bar:</strong>{' '}
                  {room.kitchenette}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#252932] sm:text-base">
                {room.description}
              </p>

              <div>
                <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                  Verified Suite Highlights
                </p>
                <ul className="mt-2.5 space-y-2">
                  {room.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111318]"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#7A560C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#D8D2C5] pt-4">
              <button
                type="button"
                onClick={() => {
                  const targetId = room.id
                  onClose()
                  onReserve(targetId)
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#141923] px-5 py-3 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A]"
              >
                <Calendar className="h-4 w-4 text-[#E8C56B]" />
                <span>Check Official Rates</span>
              </button>

              {room.virtualTourUrl ? (
                <a
                  href={room.virtualTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-sm font-bold text-[#111318] transition hover:border-[#141923]"
                >
                  <Eye className="h-4 w-4 text-[#7A560C]" />
                  <span>3D Virtual Tour</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <a
                  href={room.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-sm font-bold text-[#111318] transition hover:border-[#141923]"
                >
                  <span>Official Suite Page</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#7A560C]" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
