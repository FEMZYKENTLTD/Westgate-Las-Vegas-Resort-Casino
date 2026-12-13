import { AnimatePresence, motion } from 'motion/react'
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

  const photos = room ? room.galleryImages : []
  const activePhoto =
    selectedPhoto && photos.includes(selectedPhoto)
      ? selectedPhoto
      : photos[0] || room?.image || ''
  const photoIdx = Math.max(0, photos.indexOf(activePhoto))

  const scalePercent = room
    ? Math.min(100, Math.max(18, Math.round((Math.log(room.sqFtNum) / Math.log(15400)) * 100)))
    : 20

  return (
    <AnimatePresence>
      {room && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="suite-dossier-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#111116] text-[#FAF7F2] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between border-b border-white/15 bg-[#14141B]/97 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                  Architectural Suite Dossier · {room.category}
                </p>
                <h2
                  id="suite-dossier-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2] sm:text-3xl"
                >
                  {room.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close suite dossier"
                className="rounded-lg border border-white/20 p-2 text-[#DDD7CB] transition hover:border-[#D4AF37] hover:text-[#FAF7F2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="grid gap-6 p-6 lg:grid-cols-12">
              {/* Left: Multi-Photo Gallery */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-white/15">
                  <VerifiedImage
                    src={activePhoto}
                    alt={`${room.name} interior view ${photoIdx + 1}`}
                    priority
                  />
                  {room.badge && (
                    <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/50 bg-[#09090B]/95 px-3.5 py-1 font-mono text-xs font-semibold text-[#E8CA68]">
                      {room.badge}
                    </span>
                  )}
                </div>

                {photos.length > 1 && (
                  <div className="grid grid-cols-3 gap-2.5">
                    {photos.map((imgSrc, idx) => (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() => setSelectedPhoto(imgSrc)}
                        aria-label={`View photo ${idx + 1} of ${room.name}`}
                        className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition ${
                          idx === photoIdx
                            ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/45'
                            : 'border-white/20 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <VerifiedImage src={imgSrc} alt={`${room.name} thumbnail ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}

                {/* Proportional Floor-Area Scale Indicator */}
                <div className="rounded-xl border border-white/15 bg-[#09090B] p-4">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-mono text-[#DDD7CB] uppercase">
                      Proportional Scale (400 - 15,400 Sq. Ft.)
                    </span>
                    <span className="font-mono font-bold text-[#E8CA68] tabular-nums">
                      {room.sqFt}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B89228] via-[#D4AF37] to-[#E8CA68]"
                      style={{ width: `${scalePercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Right: Verified Specs */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-xl border border-white/15 bg-[#09090B] p-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[#C8C1B4]">
                        <Maximize2 className="h-4 w-4 text-[#D4AF37]" />
                        Floor Area
                      </span>
                      <p className="mt-1 font-mono text-base font-semibold text-[#FAF7F2] tabular-nums">
                        {room.sqFt}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/15 bg-[#09090B] p-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[#C8C1B4]">
                        <Users className="h-4 w-4 text-[#D4AF37]" />
                        Occupancy
                      </span>
                      <p className="mt-1 font-mono text-base font-semibold text-[#FAF7F2]">
                        {room.sleeps}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/15 bg-[#09090B] p-4 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#E8CA68]">
                      <BedDouble className="h-4 w-4 text-[#D4AF37]" />
                      {room.bedding}
                    </span>
                    <p className="mt-1.5 text-[#DDD7CB]">
                      <strong className="text-[#FAF7F2]">Refreshment &amp; Bar:</strong>{' '}
                      {room.kitchenette}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#DDD7CB] sm:text-base">
                    {room.description}
                  </p>

                  <div>
                    <p className="font-mono text-xs font-semibold tracking-[0.15em] text-[#E8CA68] uppercase">
                      Verified Suite Highlights
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {room.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#FAF7F2]"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-white/15 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = room.id
                      onClose()
                      onReserve(targetId)
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Check Official Rates</span>
                  </button>

                  {room.virtualTourUrl ? (
                    <a
                      href={room.virtualTourUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/45 px-4 py-3 text-sm font-semibold text-[#E8CA68] transition hover:bg-[#D4AF37]/15"
                    >
                      <Eye className="h-4 w-4" />
                      <span>3D Virtual Tour</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href={room.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:border-[#D4AF37]"
                    >
                      <span>Official Suite Page</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
