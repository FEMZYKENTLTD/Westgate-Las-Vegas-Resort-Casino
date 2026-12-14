import {
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  ExternalLink,
  Eye,
  MapPin,
  Navigation,
  Phone,
  Star,
  Train,
  Trophy,
  Utensils,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SuiteDossierModal } from '../components/SuiteDossierModal'
import { VerifiedImage } from '../components/VerifiedImage'
import {
  ACCOMMODATIONS,
  type AccommodationItem,
  BUSINESS_INFO,
  DINING_VENUES,
  ENTERTAINMENT_LINEUP,
  NEARBY_DISTANCES,
  VERIFIED_RATINGS_LEDGER,
  buildGoogleDirectionsUrl,
} from '../data/resortData'

interface HomePageProps {
  onOpenBooking: (roomId?: string) => void
}

const HERO_SHOWCASE_SLIDES = [
  {
    id: 'exterior-monorail',
    src: 'hero-exterior-monorail.jpg',
    shortLabel: 'Marquee & Monorail',
    caption:
      'Golden Paradise Road marquee, 30-story resort tower, and onsite Las Vegas Monorail line',
    alt: 'Westgate Las Vegas Resort & Casino golden marquee and onsite Las Vegas Monorail at dusk',
  },
  {
    id: 'verona-villa',
    src: 'verona-sky-villa-salon.jpg',
    shortLabel: 'Verona Sky Villa',
    caption: 'Palatial 15,400 sq. ft. Verona Sky Villa grand salon overlooking Las Vegas',
    alt: 'Verona Sky Villa grand salon inside Westgate Las Vegas Resort & Casino',
  },
  {
    id: 'superbook',
    src: 'superbook-video-wall.jpg',
    shortLabel: 'SuperBook® Wall',
    caption: 'Panoramic HD video wall inside the World’s Largest Race & Sports SuperBook®',
    alt: 'Westgate Las Vegas SuperBook panoramic sports wagering video wall',
  },
  {
    id: 'pool-cabanas',
    src: 'resort-pool-cabanas.webp',
    shortLabel: 'Pool & Cabanas',
    caption: 'Expansive 3rd-floor tropical resort pool deck, cabanas, and palm promenade',
    alt: 'Outdoor resort pool deck and private cabanas at Westgate Las Vegas',
  },
] as const

export function HomePage({ onOpenBooking }: HomePageProps) {
  const [quickRoomId, setQuickRoomId] = useState('luxe-king-room')
  const [activeHeroIndex, setActiveHeroIndex] = useState(0)
  const [inspectedRoom, setInspectedRoom] = useState<AccommodationItem | null>(null)

  const currentHero = HERO_SHOWCASE_SLIDES[activeHeroIndex]

  const featuredRooms = [
    ACCOMMODATIONS[0], // Luxe King
    ACCOMMODATIONS[4], // Family Suite (700 sq ft w/ Pac-Man arcade)
    ACCOMMODATIONS[6], // Elvis Presley Villa & Specialty Suites
    ACCOMMODATIONS[7], // Verona Sky Villa (15,400 sq ft)
  ]

  const featuredDining = DINING_VENUES.slice(0, 3)

  return (
    <div>
      {/* ARCHITECTURAL SPLIT HERO - CRISP DARK-ON-WHITE LETTERING + UNOBSTRUCTED PHOTO & THUMBNAILS */}
      <section className="border-b border-[#D8D2C5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Solid High-Contrast Typography (Zero Image Behind Text) */}
            <div className="lg:col-span-5 lg:pt-2">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-3.5 py-2 text-xs font-bold text-[#111318] sm:text-sm">
                <span className="inline-flex items-center gap-1 text-[#111318] tabular-nums">
                  <Star className="h-4 w-4 fill-[#B88619] text-[#B88619]" />
                  4.1 / 5
                </span>
                <span className="text-[#454B57]">·</span>
                <span>30,699 Google Reviews</span>
                <span className="text-[#454B57]">·</span>
                <span className="text-[#7A560C] tabular-nums">4.2 Tripadvisor</span>
                <span className="text-[#454B57]">·</span>
                <span className="uppercase">4-Star Hotel</span>
              </div>

              <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-[#7A560C] uppercase sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>3000 Paradise Rd · Adjacent to Las Vegas Convention Center</span>
              </p>

              <h1 className="mt-2.5 font-serif text-4xl leading-[1.12] font-bold tracking-tight text-[#111318] sm:text-5xl xl:text-[3.4rem]">
                Westgate Las Vegas Resort &amp; Casino
              </h1>

              <p className="mt-5 text-base leading-[1.7] text-[#252932] sm:text-lg">
                Situated one block from the Las Vegas Strip with onsite{' '}
                <strong className="font-bold text-[#111318]">Las Vegas Monorail</strong> and{' '}
                <strong className="font-bold text-[#111318]">Vegas Loop</strong> stations. Home to
                the World’s Largest Race &amp; Sports SuperBook®, 95,000 sq. ft. of casino gaming,
                palatial Sky Villas, Barry Manilow, Edge Steakhouse, and Benihana.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-3.5 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A]"
                >
                  <Calendar className="h-4 w-4 text-[#E8C56B]" />
                  <span>Check Official Rates</span>
                </button>

                <Link
                  to="/accommodations"
                  className="inline-flex items-center gap-2 rounded-md border border-[#141923] bg-white px-5 py-3.5 text-sm font-bold text-[#111318] transition hover:bg-[#F7F5F0]"
                >
                  <span>Explore Rooms &amp; Villas</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-4 py-2.5 text-sm font-bold text-[#111318] transition hover:border-[#141923]"
                >
                  <Navigation className="h-4 w-4 text-[#7A560C]" />
                  <span>Directions</span>
                </a>

                <a
                  href={BUSINESS_INFO.phone.href}
                  className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-4 py-2.5 text-sm font-bold text-[#111318] tabular-nums transition hover:border-[#141923]"
                >
                  <Phone className="h-4 w-4 text-[#7A560C]" />
                  <span>{BUSINESS_INFO.phone.display}</span>
                </a>
              </div>
            </div>

            {/* Right Column: 100% Unobstructed Resort Photograph + Visible Interactive Thumbnail Strip */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-[#CFC8BB] bg-white shadow-md">
                <div className="aspect-[16/10] w-full bg-[#EFECE4]">
                  <VerifiedImage
                    src={currentHero.src}
                    alt={currentHero.alt}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8D2C5] bg-[#F7F5F0] px-4 py-3 text-xs sm:text-sm">
                  <p className="font-semibold text-[#111318]">{currentHero.caption}</p>
                  <Link
                    to="/gallery"
                    className="shrink-0 font-bold text-[#7A560C] hover:underline"
                  >
                    All 40 Photos →
                  </Link>
                </div>
              </div>

              {/* Visible, Full-Brightness Home Thumbnail Selector */}
              <div
                className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4"
                role="group"
                aria-label="Featured resort photo thumbnails"
              >
                {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeHeroIndex
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveHeroIndex(idx)}
                      aria-pressed={isActive}
                      className={`group overflow-hidden rounded-md border-2 bg-white text-left transition ${
                        isActive
                          ? 'border-[#141923] shadow-sm'
                          : 'border-[#CFC8BB] hover:border-[#7A560C]'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE4]">
                        <VerifiedImage
                          src={slide.src}
                          alt={slide.alt}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          priority
                        />
                      </div>
                      <div
                        className={`px-2.5 py-2 text-xs font-bold ${
                          isActive ? 'bg-[#141923] text-white' : 'bg-white text-[#111318]'
                        }`}
                      >
                        {slide.shortLabel}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Grounded Stay Configuration Bar */}
          <div className="mt-10 rounded-lg border border-[#CFC8BB] bg-[#F7F5F0] p-5 sm:p-6">
            <div className="grid items-end gap-4 md:grid-cols-12">
              <div className="md:col-span-5">
                <label
                  htmlFor="hero-room-select"
                  className="block text-xs font-bold tracking-[0.08em] text-[#111318] uppercase"
                >
                  Select Accommodation Category
                </label>
                <select
                  id="hero-room-select"
                  value={quickRoomId}
                  onChange={(e) => setQuickRoomId(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#111318] focus:border-[#141923] focus:outline-none"
                >
                  {ACCOMMODATIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} - {r.sqFt} ({r.sleeps})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                <div className="rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2">
                  <span className="block text-xs font-bold tracking-wider text-[#454B57] uppercase">
                    Check-In
                  </span>
                  <span className="text-sm font-bold text-[#111318] tabular-nums">
                    {BUSINESS_INFO.policies.checkIn}
                  </span>
                </div>
                <div className="rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2">
                  <span className="block text-xs font-bold tracking-wider text-[#454B57] uppercase">
                    Check-Out
                  </span>
                  <span className="text-sm font-bold text-[#111318] tabular-nums">
                    {BUSINESS_INFO.policies.checkOut}
                  </span>
                </div>
              </div>

              <div className="md:col-span-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking(quickRoomId)}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#141923] px-4 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                >
                  <span>Configure Dates &amp; Rates</span>
                  <ArrowRight className="h-4 w-4 text-[#E8C56B]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY FACTS BAR */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0]">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#D8D2C5] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-5 lg:divide-x">
          {[
            { value: '95,000 Sq. Ft.', label: 'Nonstop Casino Gaming Floor' },
            { value: '#1 Largest', label: 'World’s Largest Race & Sports Book' },
            { value: '15,400 Sq. Ft.', label: 'Palatial Verona Sky Villa' },
            { value: '225,000 Sq. Ft.', label: 'Conference Space · 36 Meeting Rooms' },
            { value: 'Onsite Stations', label: 'Las Vegas Monorail & Vegas Loop' },
          ].map((stat) => (
            <div key={stat.label} className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0">
              <p className="font-serif text-xl font-bold text-[#111318] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#252932]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ACCOMMODATIONS & SKY VILLAS */}
      <section className="border-b border-[#D8D2C5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                Accommodations · 400 to 15,400 Sq. Ft.
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#111318] sm:text-4xl">
                Some of the Most Spacious Rooms &amp; Sky Villas in Las Vegas
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252932] sm:text-lg">
                From newly renovated Luxe King guestrooms and 700 sq. ft. Family Suites with table
                arcades to historic Elvis Presley &amp; Verona Sky Villas overlooking the Strip.
              </p>
            </div>
            <Link
              to="/accommodations"
              className="inline-flex items-center gap-2 self-start rounded-md border border-[#141923] bg-white px-5 py-3 text-xs font-bold tracking-wide text-[#111318] uppercase transition hover:bg-[#F7F5F0] sm:text-sm"
            >
              <span>Compare All {ACCOMMODATIONS.length} Room Tiers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {featuredRooms.map((room) => (
              <article
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm transition hover:border-[#141923]/50 hover:shadow-md"
              >
                {/* Unobstructed 100% Brightness Room Thumbnail */}
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#D8D2C5] bg-[#EFECE4]">
                  <VerifiedImage
                    src={room.image}
                    alt={`${room.name} at Westgate Las Vegas Resort & Casino`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#454B57] sm:text-sm">
                      <span className="tracking-wide text-[#7A560C] uppercase">
                        {room.badge || room.category}
                      </span>
                      <span className="rounded-md bg-[#F7F5F0] px-2.5 py-1 text-xs font-bold text-[#111318] tabular-nums">
                        {room.sqFt} · {room.sleeps}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-[#111318]">
                      {room.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#252932] sm:text-base">
                      {room.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5] pt-4">
                    <button
                      type="button"
                      onClick={() => setInspectedRoom(room)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-3.5 py-2 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                    >
                      <Eye className="h-4 w-4 text-[#7A560C]" />
                      <span>Suite Dossier</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenBooking(room.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#141923] uppercase transition hover:text-[#7A560C] sm:text-sm"
                    >
                      <span>Check Availability</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CASINO, SUPERBOOK & STAGE SHOWS */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#7A560C] uppercase sm:text-sm">
                <Trophy className="h-4 w-4" />
                <span>Home of the SuperContest® &amp; WOW Casino Rewards</span>
              </div>
              <h2 className="font-serif text-3xl leading-[1.16] font-bold text-[#111318] sm:text-4xl">
                95,000 Sq. Ft. of Gaming &amp; the World’s Largest Race &amp; Sports SuperBook®
              </h2>
              <p className="text-base leading-relaxed text-[#252932] sm:text-lg">
                Experience classic Las Vegas gaming across state-of-the-art slots, video poker,
                blackjack and table games, a dedicated Poker Room, and the panoramic screens of the
                Westgate SuperBook®.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#D8D2C5] bg-white p-5">
                  <p className="font-serif text-xl font-bold text-[#111318]">
                    Manilow: Las Vegas
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">
                    Exclusive headliner residency by legendary showman Barry Manilow at Westgate’s
                    International Theater.
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8D2C5] bg-white p-5">
                  <p className="font-serif text-xl font-bold text-[#111318]">
                    Nightly Live Lineup
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">
                    Soul of Motown, The Magic of Jen Kramer, Elvis concert heritage, Chuck’s Arcade,
                    and free live shows at IBAR.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/casino-entertainment"
                  className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                >
                  <span>Explore Casino &amp; Entertainment</span>
                  <ArrowRight className="h-4 w-4 text-[#E8C56B]" />
                </Link>
                <a
                  href={BUSINESS_INFO.links.officialSuperBook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-5 py-3 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                >
                  <span>Official SuperBook® Details</span>
                  <ExternalLink className="h-4 w-4 text-[#7A560C]" />
                </a>
              </div>
            </div>

            {/* Bright White-Framed Casino & SuperBook Thumbnails */}
            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              <figure className="sm:col-span-2 overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm">
                <div className="aspect-[16/9] w-full">
                  <VerifiedImage
                    src="superbook-video-wall.jpg"
                    alt="Westgate Las Vegas SuperBook panoramic sports wagering video wall"
                  />
                </div>
                <figcaption className="border-t border-[#E5E0D5] px-4 py-2.5 text-xs font-bold text-[#111318] sm:text-sm">
                  Westgate SuperBook® - Panoramic HD Sports Wagering Arena
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm">
                <div className="aspect-[4/3] w-full">
                  <VerifiedImage
                    src="casino-table-games.jpg"
                    alt="Westgate Las Vegas Resort and Casino table games felt"
                  />
                </div>
                <figcaption className="border-t border-[#E5E0D5] px-3.5 py-2 text-xs font-bold text-[#111318]">
                  Live Blackjack, Craps &amp; Poker Room
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm">
                <div className="aspect-[4/3] w-full">
                  <VerifiedImage
                    src="casino-slots-floor.jpg"
                    alt="Guests celebrating at slot machines inside Westgate Las Vegas Casino"
                  />
                </div>
                <figcaption className="border-t border-[#E5E0D5] px-3.5 py-2 text-xs font-bold text-[#111318]">
                  95,000 Sq. Ft. Slots &amp; Video Poker
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Live Entertainment Strip */}
          <div className="mt-14 border-t border-[#D8D2C5] pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-sans text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                Featured Westgate Stage Headliners &amp; Productions
              </h3>
              <Link
                to="/casino-entertainment"
                className="text-sm font-bold text-[#141923] hover:underline"
              >
                View All 6 Shows →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ENTERTAINMENT_LINEUP.slice(0, 3).map((show) => (
                <article
                  key={show.id}
                  className="group overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm transition hover:border-[#141923]/50"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E0D5] bg-[#EFECE4]">
                    <VerifiedImage
                      src={show.image}
                      alt={`${show.title} at Westgate Las Vegas`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className="text-xs font-bold tracking-wide text-[#7A560C] uppercase">
                      {show.category} · {show.venueNote}
                    </span>
                    <h4 className="mt-1.5 font-serif text-2xl font-bold text-[#111318]">
                      {show.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-bold text-[#454B57]">{show.subtitle}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#252932]">
                      {show.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWARD-WINNING DINING */}
      <section className="border-b border-[#D8D2C5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                <Utensils className="h-4 w-4" />
                <span>13 Restaurants · 6 Bars · 24-Hour Espresso</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#111318] sm:text-4xl">
                Award-Winning Las Vegas Dining Under One Roof
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252932] sm:text-lg">
                Dine at Edge Steakhouse, experience exhibition tableside teppanyaki at world-famous
                Benihana, savor handcrafted Tuscan pasta at Fresco Italiano, or unwind beside the
                Koi pond at Rikki Tiki Sushi.
              </p>
            </div>
            <Link
              to="/dining"
              className="inline-flex items-center gap-2 self-start rounded-md border border-[#141923] bg-white px-5 py-3 text-xs font-bold tracking-wide text-[#111318] uppercase transition hover:bg-[#F7F5F0] sm:text-sm"
            >
              <span>Explore Full Dining Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {featuredDining.map((venue) => (
              <article
                key={venue.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm transition hover:border-[#141923]/50"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E0D5] bg-[#EFECE4]">
                  <VerifiedImage
                    src={venue.image}
                    alt={`${venue.name} at Westgate Las Vegas Resort & Casino`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="tracking-wide text-[#7A560C] uppercase">
                        {venue.cuisine}
                      </span>
                      {venue.rating && (
                        <span className="rounded-md bg-[#F7F5F0] px-2.5 py-0.5 text-[#111318] tabular-nums">
                          {venue.rating}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-[#111318]">
                      {venue.name}
                    </h3>
                    {venue.accolade && (
                      <p className="mt-1 text-sm font-bold text-[#7A560C]">{venue.accolade}</p>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-[#252932]">
                      {venue.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D5] pt-4 text-xs font-semibold text-[#454B57] sm:text-sm">
                    <span>{venue.hours}</span>
                    <span>{venue.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED GUEST RATINGS LEDGER */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                Verified Public Listing Metrics
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#111318] sm:text-4xl">
                Over 41,900 Combined Resort Reviews &amp; Acclaimed Onsite Venues
              </h2>
            </div>
            <a
              href={BUSINESS_INFO.links.googleMapsListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141923] hover:underline sm:text-sm"
            >
              <span>Inspect Live Google Maps Listing</span>
              <ExternalLink className="h-4 w-4 text-[#7A560C]" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_RATINGS_LEDGER.map((entry) => (
              <div
                key={`${entry.venue}-${entry.source}`}
                className="rounded-lg border border-[#D8D2C5] bg-white p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-[#454B57] uppercase">
                    {entry.source}
                  </span>
                  <span className="rounded-md bg-[#F7F5F0] px-2.5 py-1 text-xs font-bold text-[#111318] tabular-nums sm:text-sm">
                    {entry.score}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-[#111318]">{entry.venue}</h3>
                <p className="mt-1 text-xs font-bold text-[#7A560C] tabular-nums sm:text-sm">
                  {entry.reviews}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#252932]">{entry.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESORT SANCTUARY & PARADISE RD CONNECTIVITY */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Resort Sanctuary */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                Resort Sanctuary &amp; Convention Hub
              </p>
              <h2 className="font-serif text-3xl leading-[1.16] font-bold text-[#111318] sm:text-4xl">
                Poolside Cabanas, Serenity Spa &amp; Direct Strip Connectivity
              </h2>
              <p className="text-base leading-relaxed text-[#252932] sm:text-lg">
                Unwind on the expansive tropical pool deck, recharge with waterfall body treatments
                at Serenity Spa &amp; Salon by Westgate, play across 6 tennis courts and pickleball
                courts, or celebrate vows at the 4.8-star Chapel of Crystals.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-[#F7F5F0]">
                  <div className="aspect-[16/10] w-full border-b border-[#D8D2C5]">
                    <VerifiedImage
                      src="resort-pool-cabanas.webp"
                      alt="Outdoor resort pool deck and private cabanas at Westgate Las Vegas"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#111318]">
                      Outdoor Pool &amp; Cabanas
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">
                      Poolside loungers, hot tub, private cabanas, accessible pool lift, and Pool
                      Bar &amp; Grill.
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-[#F7F5F0]">
                  <div className="aspect-[16/10] w-full border-b border-[#D8D2C5]">
                    <VerifiedImage
                      src="transit-monorail-station.webp"
                      alt="Onsite Westgate Las Vegas Monorail Station platform"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#111318]">
                      Onsite Monorail &amp; Loop
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">
                      Direct Westgate Monorail platform to the Strip plus Vegas Loop EV station to
                      LVCC.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/amenities"
                  className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                >
                  <span>Explore All Resort Amenities</span>
                  <ArrowRight className="h-4 w-4 text-[#E8C56B]" />
                </Link>
              </div>
            </div>

            {/* Connectivity & One-Click Route Ledger */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#D8D2C5] pb-4">
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                      Verified Proximity &amp; Instant Routing
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#111318]">
                      3000 Paradise Rd, Las Vegas
                    </h3>
                  </div>
                  <Building2 className="h-6 w-6 text-[#7A560C]" />
                </div>

                <ul className="mt-4 divide-y divide-[#D8D2C5]">
                  {NEARBY_DISTANCES.map((item) => (
                    <li key={item.place} className="flex items-center justify-between gap-3 py-3.5">
                      <div>
                        <p className="text-sm font-bold text-[#111318]">{item.place}</p>
                        <p className="mt-0.5 text-xs leading-snug text-[#252932] sm:text-sm">
                          {item.detail}
                        </p>
                      </div>
                      <a
                        href={buildGoogleDirectionsUrl(item.originQuery, item.mode)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Launch Google Maps route from ${item.place}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#CFC8BB] bg-white px-3 py-1.5 text-xs font-bold text-[#111318] tabular-nums transition hover:border-[#141923]"
                      >
                        <span>{item.distance}</span>
                        <Compass className="h-3.5 w-3.5 text-[#7A560C]" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={BUSINESS_INFO.links.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#141923] px-4 py-3 text-xs font-bold text-white uppercase transition hover:bg-[#232B3A]"
                  >
                    <Navigation className="h-4 w-4 text-[#E8C56B]" />
                    <span>Live GPS Directions</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-xs font-bold text-[#111318] uppercase transition hover:border-[#141923]"
                  >
                    <Train className="h-4 w-4 text-[#7A560C]" />
                    <span>Interactive Map Hub</span>
                  </Link>
                </div>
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
