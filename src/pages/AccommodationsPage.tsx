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
      {/* Clean Split Header: Solid Typography + 100% Brightness Verona Sky Villa Photo */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
              Accommodations · {ACCOMMODATIONS.length} Verified Room, Suite &amp; Sky Villa Tiers
            </p>
            <h1 className="mt-2.5 font-serif text-4xl leading-[1.14] font-bold text-[#111318] sm:text-5xl">
              Spacious Las Vegas Rooms &amp; Legendary Sky Villas
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#252932] sm:text-lg">
              Starting at a generous 400 sq. ft. in every guestroom and ascending to the palatial
              15,400 sq. ft. Verona Sky Villa, Westgate Las Vegas Resort &amp; Casino offers
              non-smoking comfort overlooking the Las Vegas Strip and Las Vegas Country Club.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#CFC8BB] bg-white shadow-sm">
              <div className="aspect-[16/10] w-full">
                <VerifiedImage
                  src="verona-sky-villa-salon.jpg"
                  alt="Verona Sky Villa salon at Westgate Las Vegas Resort & Casino"
                  priority
                />
              </div>
              <p className="border-t border-[#E5E0D5] px-4 py-2.5 text-xs font-semibold text-[#252932]">
                Verona Sky Villa - 15,400 sq. ft. three-bedroom penthouse residence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[68px] z-30 border-b border-[#D8D2C5] bg-white/98 backdrop-blur-sm">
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
                  className={`rounded-md px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-[#141923] text-white'
                      : 'border border-[#CFC8BB] bg-[#F7F5F0] text-[#111318] hover:border-[#141923]'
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
            className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-bold transition sm:text-sm ${
              sortByLargest
                ? 'border-[#141923] bg-[#141923] text-white'
                : 'border-[#CFC8BB] bg-white text-[#111318] hover:border-[#141923]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>{sortByLargest ? 'Sorted: Largest Sq. Ft.' : 'Sort by Square Footage'}</span>
          </button>
        </div>
      </section>

      {/* Room Collection */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">
          {filteredRooms.map((room) => (
            <article
              key={room.id}
              className="grid overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm lg:grid-cols-12"
            >
              {/* Visual Column: 100% Brightness Unobstructed Room Photo + Thumbnail Footer */}
              <div className="flex flex-col justify-between border-b border-[#D8D2C5] bg-[#F7F5F0] lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="aspect-[16/11] w-full overflow-hidden bg-[#EFECE4]">
                  <VerifiedImage
                    src={room.image}
                    alt={`${room.name} at Westgate Las Vegas Resort & Casino`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8D2C5] px-4 py-3 text-xs font-bold">
                  <span className="text-[#7A560C] uppercase">{room.badge || room.category}</span>
                  <button
                    type="button"
                    onClick={() => setInspectedRoom(room)}
                    className="inline-flex items-center gap-1.5 text-[#141923] hover:underline"
                  >
                    <Images className="h-4 w-4 text-[#7A560C]" />
                    <span>{room.galleryImages.length} Verified Photos · View Gallery</span>
                  </button>
                </div>
              </div>

              {/* Specification Column */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#454B57] sm:text-sm">
                    <span className="tracking-wide text-[#7A560C] uppercase">{room.category}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5 text-[#111318] tabular-nums">
                      <Maximize2 className="h-4 w-4 text-[#7A560C]" />
                      {room.sqFt}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5 text-[#111318]">
                      <Users className="h-4 w-4 text-[#7A560C]" />
                      {room.sleeps}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-3xl font-bold text-[#111318]">{room.name}</h2>

                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#7A560C]">
                    <BedDouble className="h-4 w-4" />
                    <span>{room.bedding}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#252932] sm:text-base">
                    {room.description}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {room.highlights.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-snug font-medium text-[#111318]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7A560C]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 rounded-md border border-[#D8D2C5] bg-[#F7F5F0] px-4 py-2.5 text-sm text-[#252932]">
                    <strong className="font-bold text-[#111318]">In-Room Refreshment:</strong>{' '}
                    {room.kitchenette}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5] pt-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenBooking(room.id)}
                      className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                    >
                      <Calendar className="h-4 w-4 text-[#E8C56B]" />
                      <span>Check Official Rates</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedRoom(room)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-4 py-2.5 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                    >
                      <Images className="h-4 w-4 text-[#7A560C]" />
                      <span>Inspect Suite Dossier</span>
                    </button>

                    {room.virtualTourUrl && (
                      <a
                        href={room.virtualTourUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-4 py-2.5 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                      >
                        <Eye className="h-4 w-4 text-[#7A560C]" />
                        <span>3D Virtual Tour</span>
                      </a>
                    )}
                  </div>

                  <span className="text-xs font-semibold text-[#454B57]">
                    Non-Smoking · Air-Conditioned
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="border-t border-[#D8D2C5] bg-[#F7F5F0] py-16 text-[#111318] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
              Specification Matrix
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#111318] sm:text-4xl">
              Compare Westgate Room &amp; Villa Tiers
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-lg border border-[#D8D2C5] bg-white shadow-sm">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-[#D8D2C5] bg-[#EFECE4] text-xs font-bold tracking-wider text-[#111318] uppercase">
                <tr>
                  <th className="px-5 py-4">Accommodation</th>
                  <th className="px-5 py-4">Floor Area</th>
                  <th className="px-5 py-4">Max Guests</th>
                  <th className="px-5 py-4">Bedding Configuration</th>
                  <th className="px-5 py-4">Kitchenette / Bar</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5]">
                {ACCOMMODATIONS.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F7F5F0]">
                    <td className="px-5 py-4 font-bold text-[#111318]">{r.name}</td>
                    <td className="px-5 py-4 text-sm font-bold text-[#111318] tabular-nums">
                      {r.sqFt}
                    </td>
                    <td className="px-5 py-4 text-sm text-[#252932]">{r.sleeps}</td>
                    <td className="px-5 py-4 text-sm text-[#252932]">{r.bedding}</td>
                    <td className="px-5 py-4 text-sm text-[#252932]">{r.kitchenette}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setInspectedRoom(r)}
                          className="rounded-md border border-[#CFC8BB] bg-white px-3 py-1.5 text-xs font-bold text-[#111318] transition hover:border-[#141923]"
                        >
                          Dossier
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenBooking(r.id)}
                          className="rounded-md bg-[#141923] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#232B3A]"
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
          <div className="mt-10 rounded-lg border border-[#D8D2C5] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Info className="h-5 w-5 text-[#7A560C]" />
              <h3 className="font-serif text-2xl font-bold text-[#111318]">
                Verified Stay Policies &amp; Standard Resort Fees
              </h3>
            </div>
            <div className="mt-5 grid gap-4 text-sm leading-relaxed text-[#252932] sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-md border border-[#E5E0D5] bg-[#F7F5F0] p-4">
                <p className="text-xs font-bold tracking-wider text-[#111318] uppercase">
                  Check-In &amp; Out
                </p>
                <p className="mt-1.5">Check-in: {BUSINESS_INFO.policies.checkIn}</p>
                <p>Check-out: {BUSINESS_INFO.policies.checkOut}</p>
                <p>Minimum Check-In Age: {BUSINESS_INFO.policies.minCheckInAge}</p>
              </div>
              <div className="rounded-md border border-[#E5E0D5] bg-[#F7F5F0] p-4">
                <p className="text-xs font-bold tracking-wider text-[#111318] uppercase">
                  Resort Fee &amp; Deposit
                </p>
                <p className="mt-1.5">Resort Fee: {BUSINESS_INFO.policies.resortFee}</p>
                <p>Incidental Deposit: {BUSINESS_INFO.policies.deposit}</p>
              </div>
              <div className="rounded-md border border-[#E5E0D5] bg-[#F7F5F0] p-4">
                <p className="text-xs font-bold tracking-wider text-[#111318] uppercase">
                  Extra Beds &amp; Wi-Fi
                </p>
                <p className="mt-1.5">Rollaway / Extra Bed: {BUSINESS_INFO.policies.rollawayBed}</p>
                <p>{BUSINESS_INFO.policies.wifi}</p>
              </div>
              <div className="rounded-md border border-[#E5E0D5] bg-[#F7F5F0] p-4">
                <p className="text-xs font-bold tracking-wider text-[#111318] uppercase">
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
