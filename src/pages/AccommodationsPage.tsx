import { motion } from 'motion/react'
import {
  BedDouble,
  Calendar,
  Check,
  Eye,
  Images,
  Info,
  Maximize2,
  SlidersHorizontal,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { SuiteDossierModal } from '../components/SuiteDossierModal'
import { VerifiedImage } from '../components/VerifiedImage'
import { ACCOMMODATIONS, type AccommodationItem, BUSINESS_INFO } from '../data/resortData'

interface AccommodationsPageProps {
  onOpenBooking: (roomId?: string) => void
}

const CATEGORIES = ['All', 'Guestrooms', 'Suites', 'Villas & Sky Villas'] as const

export function AccommodationsPage({ onOpenBooking }: AccommodationsPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [sortByLargest, setSortByLargest] = useState(false)
  const [inspectedRoom, setInspectedRoom] = useState<AccommodationItem | null>(null)

  const filteredRooms = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? [...ACCOMMODATIONS]
        : ACCOMMODATIONS.filter((r) => r.category === activeCategory)

    if (sortByLargest) {
      base.sort((a, b) => b.sqFtNum - a.sqFtNum)
    }
    return base
  }, [activeCategory, sortByLargest])

  return (
    <div>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-[#09090B] py-20 sm:py-24">
        <div className="absolute inset-0 opacity-35">
          <VerifiedImage
            src="verona-sky-villa-salon.jpg"
            alt="Verona Sky Villa salon at Westgate Las Vegas Resort & Casino"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/88 to-[#09090B]/62" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <p className="hero-text-shadow font-mono text-xs font-semibold tracking-[0.18em] text-[#E8CA68] uppercase sm:text-sm">
            Accommodations · {ACCOMMODATIONS.length} Verified Room, Suite &amp; Sky Villa Tiers
          </p>
          <h1 className="hero-text-shadow mt-3 max-w-3xl font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            Spacious Las Vegas Rooms &amp; Legendary Sky Villas
          </h1>
          <p className="hero-text-shadow mt-4 max-w-2xl text-base leading-[1.7] text-[#F2EDE4] sm:text-lg">
            Starting at a generous 400 sq. ft. in every guestroom and ascending to the palatial
            15,400 sq. ft. Verona Sky Villa, Westgate Las Vegas Resort &amp; Casino offers
            non-smoking comfort overlooking the Las Vegas Strip and Las Vegas Country Club.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[68px] z-30 border-b border-white/15 bg-[#111116]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Room categories"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[#D4AF37] font-bold text-[#09090B]'
                      : 'border border-white/20 bg-[#09090B] text-[#FAF7F2] hover:border-[#D4AF37]/60'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setSortByLargest((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              sortByLargest
                ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#E8CA68]'
                : 'border-white/20 bg-[#09090B] text-[#EDE8DD] hover:text-[#FAF7F2]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>{sortByLargest ? 'Sorted: Largest Sq. Ft.' : 'Sort by Square Footage'}</span>
          </button>
        </div>
      </section>

      {/* Room Collection */}
      <section className="bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          {filteredRooms.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="grid overflow-hidden rounded-2xl border border-white/15 bg-[#111116] lg:grid-cols-12"
            >
              {/* Visual Column */}
              <div className="group relative min-h-[290px] bg-[#181820] lg:col-span-5">
                <VerifiedImage
                  src={room.image}
                  alt={`${room.name} at Westgate Las Vegas Resort & Casino`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {room.badge && (
                  <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/50 bg-[#09090B]/95 px-3.5 py-1 font-mono text-xs font-semibold text-[#E8CA68]">
                    {room.badge}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setInspectedRoom(room)}
                  className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/50 bg-[#09090B]/95 px-3.5 py-2 font-mono text-xs font-semibold text-[#FAF7F2] backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#E8CA68]"
                >
                  <Images className="h-4 w-4 text-[#D4AF37]" />
                  <span>{room.galleryImages.length} Verified Photos · Dossier</span>
                </button>
              </div>

              {/* Specification Column */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#DDD7CB] sm:text-sm">
                    <span className="font-mono font-semibold tracking-wider text-[#E8CA68] uppercase">
                      {room.category}
                    </span>
                    <span className="text-white/35">•</span>
                    <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#FAF7F2] tabular-nums">
                      <Maximize2 className="h-4 w-4 text-[#D4AF37]" />
                      {room.sqFt}
                    </span>
                    <span className="text-white/35">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-[#D4AF37]" />
                      {room.sleeps}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2]">{room.name}</h2>

                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#E8CA68]">
                    <BedDouble className="h-4 w-4" />
                    <span>{room.bedding}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#DDD7CB] sm:text-base">
                    {room.description}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {room.highlights.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#FAF7F2]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 rounded-lg border border-white/15 bg-[#09090B] px-4 py-2.5 text-sm text-[#DDD7CB]">
                    <strong className="font-semibold text-[#FAF7F2]">In-Room Refreshment:</strong>{' '}
                    {room.kitchenette}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenBooking(room.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Check Official Rates</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedRoom(room)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#D4AF37] hover:text-[#E8CA68] sm:text-sm"
                    >
                      <Images className="h-4 w-4 text-[#D4AF37]" />
                      <span>Inspect Suite Dossier</span>
                    </button>

                    {room.virtualTourUrl && (
                      <a
                        href={room.virtualTourUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 px-4 py-2.5 text-xs font-semibold text-[#E8CA68] transition hover:bg-[#D4AF37]/15 sm:text-sm"
                      >
                        <Eye className="h-4 w-4 text-[#D4AF37]" />
                        <span>3D Virtual Tour</span>
                      </a>
                    )}
                  </div>

                  <span className="font-mono text-xs font-medium text-[#C8C1B4]">
                    Non-Smoking · Air-Conditioned
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="surface-light bg-[#F8F5EE] py-16 text-[#121216] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#5E450B] uppercase sm:text-sm">
              Specification Matrix
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold sm:text-4xl">
              Compare Westgate Room &amp; Villa Tiers
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#121216]/15 bg-white shadow-sm">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-[#121216]/15 bg-[#EFE9DC] font-mono text-xs font-bold text-[#121216] uppercase">
                <tr>
                  <th className="px-5 py-4">Accommodation</th>
                  <th className="px-5 py-4">Floor Area</th>
                  <th className="px-5 py-4">Max Guests</th>
                  <th className="px-5 py-4">Bedding Configuration</th>
                  <th className="px-5 py-4">Kitchenette / Bar</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#121216]/12">
                {ACCOMMODATIONS.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F8F5EE]/80">
                    <td className="px-5 py-4 font-bold text-[#121216]">{r.name}</td>
                    <td className="px-5 py-4 font-mono text-sm font-semibold text-[#121216] tabular-nums">
                      {r.sqFt}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#2D2A26]">{r.sleeps}</td>
                    <td className="px-5 py-4 text-sm text-[#2D2A26]">{r.bedding}</td>
                    <td className="px-5 py-4 text-sm text-[#2D2A26]">{r.kitchenette}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setInspectedRoom(r)}
                          className="rounded-md border border-[#121216]/25 px-3 py-1.5 text-xs font-bold text-[#121216] transition hover:border-[#5E450B] hover:text-[#5E450B]"
                        >
                          Dossier
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenBooking(r.id)}
                          className="rounded-md bg-[#121216] px-3.5 py-1.5 text-xs font-bold text-[#FAF7F2] transition hover:bg-[#5E450B]"
                        >
                          Select
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Verified General Stay Policies */}
          <div className="mt-10 rounded-2xl border border-[#121216]/15 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Info className="h-5 w-5 text-[#5E450B]" />
              <h3 className="font-serif text-2xl font-bold text-[#121216]">
                Verified Stay Policies &amp; Standard Resort Fees
              </h3>
            </div>
            <div className="mt-5 grid gap-4 text-sm leading-relaxed text-[#2D2A26] sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#121216]/10 bg-[#F8F5EE] p-4">
                <p className="font-mono text-xs font-bold tracking-wider text-[#121216] uppercase">
                  Check-In &amp; Out
                </p>
                <p className="mt-1.5">Check-in: {BUSINESS_INFO.policies.checkIn}</p>
                <p>Check-out: {BUSINESS_INFO.policies.checkOut}</p>
                <p>Minimum Check-In Age: {BUSINESS_INFO.policies.minCheckInAge}</p>
              </div>
              <div className="rounded-xl border border-[#121216]/10 bg-[#F8F5EE] p-4">
                <p className="font-mono text-xs font-bold tracking-wider text-[#121216] uppercase">
                  Resort Fee &amp; Deposit
                </p>
                <p className="mt-1.5">Resort Fee: {BUSINESS_INFO.policies.resortFee}</p>
                <p>Incidental Deposit: {BUSINESS_INFO.policies.deposit}</p>
              </div>
              <div className="rounded-xl border border-[#121216]/10 bg-[#F8F5EE] p-4">
                <p className="font-mono text-xs font-bold tracking-wider text-[#121216] uppercase">
                  Extra Beds &amp; Wi-Fi
                </p>
                <p className="mt-1.5">Rollaway / Extra Bed: {BUSINESS_INFO.policies.rollawayBed}</p>
                <p>{BUSINESS_INFO.policies.wifi}</p>
              </div>
              <div className="rounded-xl border border-[#121216]/10 bg-[#F8F5EE] p-4">
                <p className="font-mono text-xs font-bold tracking-wider text-[#121216] uppercase">
                  Pets &amp; Smoking
                </p>
                <p className="mt-1.5">{BUSINESS_INFO.policies.petPolicy}</p>
                <p>{BUSINESS_INFO.policies.smokingPolicy}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SuiteDossierModal
        room={inspectedRoom}
        onClose={() => setInspectedRoom(null)}
        onReserve={(id) => onOpenBooking(id)}
      />
    </div>
  )
}
