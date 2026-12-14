import { Calendar, ExternalLink, Info, Phone, ShieldCheck, Users, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ACCOMMODATIONS, BUSINESS_INFO } from '../data/resortData'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  initialRoomId?: string
}

export function BookingModal({ isOpen, onClose, initialRoomId }: BookingModalProps) {
  const [checkIn, setCheckIn] = useState('2026-12-18')
  const [checkOut, setCheckOut] = useState('2026-12-20')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomId || 'luxe-king-room')

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const nights = useMemo(() => {
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 1
  }, [checkIn, checkOut])

  const selectedRoom = useMemo(
    () => ACCOMMODATIONS.find((r) => r.id === selectedRoomId) || ACCOMMODATIONS[0],
    [selectedRoomId],
  )

  const officialDestinationUrl = useMemo(() => {
    const params = new URLSearchParams({
      hotel: '67577',
      dest: 'las-vegas',
      Chain: '19007',
      arrive: checkIn,
      depart: checkOut,
      adult: String(adults),
      child: String(children),
    })
    return `https://book.westgateresorts.com/?${params.toString()}`
  }, [checkIn, checkOut, adults, children])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div onClick={onClose} className="fixed inset-0 bg-[#141923]/70" />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-lg border border-[#CFC8BB] bg-white text-[#111318] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#D8D2C5] bg-[#F7F5F0] px-6 py-5">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
              Direct Official Reservation Handoff
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-serif text-2xl font-bold text-[#111318] sm:text-3xl"
            >
              Plan Your Stay at Westgate Las Vegas
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation planner"
            className="rounded-md border border-[#CFC8BB] bg-white p-2 text-[#252932] transition hover:border-[#141923] hover:text-[#111318]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[78vh] overflow-y-auto px-6 py-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#111318] uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#7A560C]" />
                Check-In Date
              </span>
              <input
                type="date"
                value={checkIn}
                min="2026-12-13"
                onChange={(e) => {
                  const nextIn = e.target.value
                  setCheckIn(nextIn)
                  if (nextIn >= checkOut) {
                    const d = new Date(nextIn)
                    d.setDate(d.getDate() + 1)
                    setCheckOut(d.toISOString().split('T')[0])
                  }
                }}
                className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#111318] tabular-nums focus:border-[#141923] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#111318] uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#7A560C]" />
                Check-Out Date
              </span>
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#111318] tabular-nums focus:border-[#141923] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block sm:col-span-2">
              <span className="text-xs font-bold tracking-wider text-[#111318] uppercase">
                Preferred Room / Villa Category
              </span>
              <select
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#111318] focus:border-[#141923] focus:outline-none"
              >
                {ACCOMMODATIONS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} ({room.sqFt})
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="flex items-center gap-1 text-xs font-bold tracking-wider text-[#111318] uppercase">
                  <Users className="h-3.5 w-3.5 text-[#7A560C]" />
                  Adults
                </span>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-2.5 py-2.5 text-sm font-semibold text-[#111318] tabular-nums focus:border-[#141923] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold tracking-wider text-[#111318] uppercase">
                  Children
                </span>
                <select
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-2.5 py-2.5 text-sm font-semibold text-[#111318] tabular-nums focus:border-[#141923] focus:outline-none"
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Selected Suite Summary */}
          <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-base font-bold text-[#111318]">{selectedRoom.name}</p>
                <p className="mt-0.5 text-sm text-[#252932]">
                  {selectedRoom.sqFt} · {selectedRoom.bedding} · {selectedRoom.sleeps}
                </p>
              </div>
              <span className="rounded-md border border-[#CFC8BB] bg-white px-3 py-1 text-xs font-bold text-[#141923] tabular-nums">
                {nights} {nights === 1 ? 'Night' : 'Nights'} Selected
              </span>
            </div>
            <div className="mt-3 grid gap-2 border-t border-[#D8D2C5] pt-3 text-sm text-[#252932] sm:grid-cols-3">
              <div>
                <span className="font-bold text-[#111318]">Check-In:</span>{' '}
                {BUSINESS_INFO.policies.checkIn} (Age 18+)
              </div>
              <div>
                <span className="font-bold text-[#111318]">Check-Out:</span>{' '}
                {BUSINESS_INFO.policies.checkOut}
              </div>
              <div>
                <span className="font-bold text-[#111318]">Resort Fee:</span> $49.99 + tax / night
              </div>
            </div>
          </div>

          {/* Transparency Notice */}
          <div className="flex items-start gap-3 rounded-lg border border-[#D8D2C5] bg-white p-4 text-sm leading-relaxed text-[#252932]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7A560C]" />
            <p>
              This interactive planner prepares your stay parameters on the frontend only - no
              payment or personal data is collected here. Continuing opens Westgate Resorts’
              verified official reservation portal or connects you directly to the 24-hour front
              desk.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col gap-3 border-t border-[#D8D2C5] bg-[#F7F5F0] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={BUSINESS_INFO.phone.href}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-4 py-2.5 text-sm font-bold text-[#111318] transition hover:border-[#141923]"
          >
            <Phone className="h-4 w-4 text-[#7A560C]" />
            <span>Call {BUSINESS_INFO.phone.display}</span>
          </a>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={BUSINESS_INFO.links.googleMapsListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-4 py-2.5 text-sm font-semibold text-[#252932] transition hover:border-[#141923] hover:text-[#111318]"
            >
              Compare on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={officialDestinationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#141923] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#232B3A]"
            >
              <ShieldCheck className="h-4 w-4 text-[#E8C56B]" />
              <span>Continue to Official Booking</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
