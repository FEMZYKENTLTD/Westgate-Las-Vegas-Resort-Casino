import { motion } from 'motion/react'
import {
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  ExternalLink,
  Eye,
  Navigation,
  Phone,
  Sparkles,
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

export function HomePage({ onOpenBooking }: HomePageProps) {
  const [quickRoomId, setQuickRoomId] = useState('luxe-king-room')
  const [inspectedRoom, setInspectedRoom] = useState<AccommodationItem | null>(null)

  const featuredRooms = [
    ACCOMMODATIONS[0], // Luxe King
    ACCOMMODATIONS[4], // Family Suite (700 sq ft w/ Pac-Man arcade)
    ACCOMMODATIONS[6], // Elvis Presley Villa & Specialty Suites
    ACCOMMODATIONS[7], // Verona Sky Villa (15,400 sq ft)
  ]

  const featuredDining = DINING_VENUES.slice(0, 3)

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden border-b border-[#D4AF37]/30">
        <div className="absolute inset-0">
          <VerifiedImage
            src="hero-exterior-monorail.jpg"
            alt="Westgate Las Vegas Resort & Casino golden marquee and onsite Las Vegas Monorail at dusk"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/84 to-[#09090B]/48" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/68 to-[#09090B]/20" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-14 sm:px-6 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            {/* Verified Rating Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#D4AF37]/55 bg-[#09090B]/92 px-4 py-2 text-xs font-medium shadow-lg backdrop-blur-md sm:text-sm">
              <span className="inline-flex items-center gap-1 font-mono font-bold text-[#E8CA68] tabular-nums">
                <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                4.1 / 5
              </span>
              <span className="text-white/40">·</span>
              <span className="font-medium text-[#FAF7F2]">30,699 Google Reviews</span>
              <span className="text-white/40">·</span>
              <span className="font-mono font-semibold text-[#E8CA68] tabular-nums">
                4.2 Tripadvisor
              </span>
              <span className="text-white/40">·</span>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                4-Star Hotel
              </span>
            </div>

            <p className="hero-text-shadow mt-6 font-mono text-xs font-semibold tracking-[0.18em] text-[#E8CA68] uppercase sm:text-sm">
              3000 Paradise Rd · Adjacent to Las Vegas Convention Center
            </p>

            <h1 className="hero-text-shadow mt-2.5 font-serif text-4xl leading-[1.08] font-bold tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
              Westgate Las Vegas{' '}
              <span className="font-semibold text-[#E8CA68] italic">Resort &amp; Casino</span>
            </h1>

            <p className="hero-text-shadow mt-5 max-w-2xl text-base leading-[1.7] font-normal text-[#F5F1E8] sm:text-lg">
              One block from the Las Vegas Strip with onsite{' '}
              <strong className="font-semibold text-[#FAF7F2]">Las Vegas Monorail</strong> and{' '}
              <strong className="font-semibold text-[#FAF7F2]">Vegas Loop</strong> stations. Home to
              the World’s Largest Race &amp; Sports SuperBook®, 95,000 sq. ft. of casino gaming,
              palatial Sky Villas, Barry Manilow, Edge Steakhouse, and Benihana.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-bold tracking-wide text-[#09090B] uppercase shadow-lg transition hover:bg-[#E8CA68]"
              >
                <Calendar className="h-4 w-4" />
                <span>Check Official Rates</span>
              </button>

              <Link
                to="/accommodations"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-[#09090B]/85 px-5 py-3.5 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#E8CA68]"
              >
                <span>Explore Rooms &amp; Villas</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={BUSINESS_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#09090B]/85 px-5 py-3.5 text-sm font-semibold text-[#E8CA68] backdrop-blur-sm transition hover:bg-[#D4AF37]/20"
              >
                <Navigation className="h-4 w-4 text-[#D4AF37]" />
                <span>Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.phone.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#09090B]/85 px-5 py-3.5 font-mono text-sm font-semibold text-[#FAF7F2] tabular-nums backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#E8CA68]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>{BUSINESS_INFO.phone.display}</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Interactive Stay Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-12 rounded-2xl border border-[#D4AF37]/40 bg-[#111116]/96 p-5 shadow-2xl backdrop-blur-md"
          >
            <div className="grid items-end gap-4 md:grid-cols-12">
              <div className="md:col-span-5">
                <label
                  htmlFor="hero-room-select"
                  className="block font-mono text-xs font-semibold tracking-[0.14em] text-[#E8CA68] uppercase"
                >
                  Select Accommodation Category
                </label>
                <select
                  id="hero-room-select"
                  value={quickRoomId}
                  onChange={(e) => setQuickRoomId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/20 bg-[#09090B] px-3.5 py-2.5 text-sm font-medium text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                >
                  {ACCOMMODATIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} - {r.sqFt} ({r.sleeps})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                <div className="rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2">
                  <span className="block font-mono text-xs font-medium tracking-wider text-[#DDD7CB] uppercase">
                    Check-In
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#FAF7F2] tabular-nums">
                    {BUSINESS_INFO.policies.checkIn}
                  </span>
                </div>
                <div className="rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2">
                  <span className="block font-mono text-xs font-medium tracking-wider text-[#DDD7CB] uppercase">
                    Check-Out
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#FAF7F2] tabular-nums">
                    {BUSINESS_INFO.policies.checkOut}
                  </span>
                </div>
              </div>

              <div className="md:col-span-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking(quickRoomId)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-3 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
                >
                  <span>Configure Dates &amp; Rates</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ARCHITECTURAL STATS LEDGER */}
      <section className="border-b border-white/15 bg-[#0D0D11]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/15 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-5 lg:divide-x">
          {[
            { value: '95,000 SQ FT', label: 'Nonstop Casino Gaming Floor' },
            { value: '#1 LARGEST', label: 'World’s Largest Race & Sports Book' },
            { value: '15,400 SQ FT', label: 'Palatial Verona Sky Villa' },
            { value: '225,000 SQ FT', label: 'Conference Space · 36 Meeting Rooms' },
            { value: 'ON-SITE', label: 'Las Vegas Monorail & Vegas Loop' },
          ].map((stat) => (
            <div key={stat.label} className="py-7 sm:px-5 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-xl font-bold tracking-tight text-[#E8CA68] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm leading-snug font-medium text-[#DDD7CB]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WARM ALABASTER SECTION: ACCOMMODATIONS & SKY VILLAS */}
      <section className="surface-light bg-[#F8F5EE] py-20 text-[#121216] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#5E450B] uppercase sm:text-sm">
                Accommodations · 400 to 15,400 Sq. Ft.
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#121216] sm:text-5xl">
                Some of the Most Spacious Rooms &amp; Sky Villas in Las Vegas
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#2D2A26] sm:text-lg">
                From newly renovated Luxe King guestrooms and 700 sq. ft. Family Suites with table
                arcades to historic Elvis Presley &amp; Verona Sky Villas overlooking the Strip.
              </p>
            </div>
            <Link
              to="/accommodations"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#121216]/25 bg-white px-5 py-3 text-xs font-bold tracking-wider text-[#121216] uppercase transition hover:border-[#5E450B] hover:text-[#5E450B] sm:text-sm"
            >
              <span>Compare All {ACCOMMODATIONS.length} Room Tiers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {featuredRooms.map((room) => (
              <article
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#121216]/15 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#181820]">
                  <VerifiedImage
                    src={room.image}
                    alt={`${room.name} at Westgate Las Vegas Resort & Casino`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {room.badge && (
                    <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/45 bg-[#09090B]/95 px-3.5 py-1 font-mono text-xs font-semibold text-[#E8CA68] backdrop-blur-sm">
                      {room.badge}
                    </span>
                  )}
                  <span className="absolute right-4 bottom-4 rounded-md border border-white/15 bg-[#09090B]/95 px-3 py-1 font-mono text-xs font-semibold text-[#FAF7F2] tabular-nums">
                    {room.sqFt}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#433E37] sm:text-sm">
                      <span className="font-mono tracking-wider text-[#5E450B] uppercase">
                        {room.category}
                      </span>
                      <span>{room.sleeps}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#121216]">
                      {room.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#2D2A26] sm:text-base">
                      {room.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#121216]/15 pt-4">
                    <button
                      type="button"
                      onClick={() => setInspectedRoom(room)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#121216]/25 px-3.5 py-2 text-xs font-bold text-[#121216] transition hover:border-[#5E450B] hover:text-[#5E450B] sm:text-sm"
                    >
                      <Eye className="h-4 w-4 text-[#5E450B]" />
                      <span>Suite Dossier</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenBooking(room.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#5E450B] uppercase transition hover:text-[#121216] sm:text-sm"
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

      {/* CASINO, SUPERBOOK & LEGENDARY SHOWS */}
      <section className="relative overflow-hidden border-y border-[#D4AF37]/30 bg-[#09090B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-4 py-1.5 text-xs font-semibold text-[#E8CA68] sm:text-sm">
                <Trophy className="h-4 w-4" />
                <span>Home of the SuperContest® &amp; WOW Casino Rewards</span>
              </div>
              <h2 className="font-serif text-3xl leading-[1.15] font-bold text-[#FAF7F2] sm:text-5xl">
                95,000 Sq. Ft. of Gaming &amp; the World’s Largest Race &amp; Sports SuperBook®
              </h2>
              <p className="text-base leading-relaxed text-[#DDD7CB] sm:text-lg">
                Experience high-energy Las Vegas gaming across state-of-the-art slots, video poker,
                classic blackjack and table games, a dedicated Poker Room, and the iconic panoramic
                screens of the Westgate SuperBook®.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/15 bg-[#111116] p-5">
                  <p className="font-serif text-xl font-bold text-[#E8CA68]">
                    Manilow: Las Vegas
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#DDD7CB]">
                    Exclusive headliner residency by legendary showman Barry Manilow at Westgate’s
                    International Theater.
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-[#111116] p-5">
                  <p className="font-serif text-xl font-bold text-[#E8CA68]">
                    Nightly Live Lineup
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#DDD7CB]">
                    Soul of Motown, The Magic of Jen Kramer, Elvis concert heritage, Chuck’s Arcade,
                    and free live shows at IBAR.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/casino-entertainment"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
                >
                  <span>Explore Casino &amp; Entertainment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_INFO.links.officialSuperBook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#D4AF37] sm:text-sm"
                >
                  <span>Official SuperBook® Details</span>
                  <ExternalLink className="h-4 w-4 text-[#D4AF37]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-[#D4AF37]/35">
                <VerifiedImage
                  src="superbook-video-wall.jpg"
                  alt="Westgate Las Vegas SuperBook panoramic sports wagering video wall"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15">
                <VerifiedImage
                  src="casino-table-games.jpg"
                  alt="Westgate Las Vegas Resort and Casino table games felt"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15">
                <VerifiedImage
                  src="casino-slots-floor.jpg"
                  alt="Guests celebrating at slot machines inside Westgate Las Vegas Casino"
                />
              </div>
            </div>
          </div>

          {/* Live Entertainment Strip - With Authentic Show Photography */}
          <div className="mt-16 border-t border-white/15 pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-[#E8CA68] uppercase sm:text-sm">
                Featured Westgate Stage Headliners &amp; Productions
              </h3>
              <Link
                to="/casino-entertainment"
                className="text-sm font-semibold text-[#E8CA68] hover:underline"
              >
                View All 6 Shows →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ENTERTAINMENT_LINEUP.slice(0, 3).map((show) => (
                <article
                  key={show.id}
                  className="group overflow-hidden rounded-2xl border border-white/15 bg-[#111116] transition hover:border-[#D4AF37]/50"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <VerifiedImage
                      src={show.image}
                      alt={`${show.title} at Westgate Las Vegas`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                      {show.category} · {show.venueNote}
                    </span>
                    <h4 className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                      {show.title}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-[#E8CA68]">{show.subtitle}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#DDD7CB]">
                      {show.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CULINARY ICONS SECTION */}
      <section className="bg-[#111116] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase sm:text-sm">
                <Utensils className="h-4 w-4 text-[#D4AF37]" />
                <span>13 Restaurants · 6 Bars · 24-Hour Espresso</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-5xl">
                Award-Winning Las Vegas Dining Under One Roof
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#DDD7CB] sm:text-lg">
                Dine at Edge Steakhouse, experience exhibition tableside teppanyaki at world-famous
                Benihana, savor handcrafted Tuscan pasta at Fresco Italiano, or unwind beside the
                Koi pond at Rikki Tiki Sushi.
              </p>
            </div>
            <Link
              to="/dining"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#D4AF37]/50 px-5 py-3 text-xs font-bold tracking-wider text-[#E8CA68] uppercase transition hover:bg-[#D4AF37] hover:text-[#09090B] sm:text-sm"
            >
              <span>Explore Full Dining Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {featuredDining.map((venue) => (
              <article
                key={venue.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#09090B] transition hover:border-[#D4AF37]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <VerifiedImage
                    src={venue.image}
                    alt={`${venue.name} at Westgate Las Vegas Resort & Casino`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {venue.rating && (
                    <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/45 bg-[#09090B]/95 px-3 py-1 font-mono text-xs font-semibold text-[#E8CA68]">
                      {venue.rating}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                      {venue.cuisine}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                      {venue.name}
                    </h3>
                    {venue.accolade && (
                      <p className="mt-1 text-sm font-semibold text-[#E8CA68]">{venue.accolade}</p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-[#DDD7CB]">
                      {venue.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-xs font-medium text-[#C8C1B4] sm:text-sm">
                    <span>{venue.hours}</span>
                    <span>{venue.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED GUEST RATINGS & REPUTATION BENCHMARK LEDGER */}
      <section className="border-y border-white/15 bg-[#09090B] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase sm:text-sm">
                Verified Public Listing Metrics
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
                Over 41,900 Combined Resort Reviews &amp; Acclaimed Onsite Venues
              </h2>
            </div>
            <a
              href={BUSINESS_INFO.links.googleMapsListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E8CA68] hover:underline sm:text-sm"
            >
              <span>Inspect Live Google Maps Listing</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_RATINGS_LEDGER.map((entry) => (
              <div
                key={`${entry.venue}-${entry.source}`}
                className="rounded-xl border border-white/15 bg-[#111116] p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#C8C1B4] uppercase">
                    {entry.source}
                  </span>
                  <span className="rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-0.5 font-mono text-xs font-bold text-[#E8CA68] tabular-nums sm:text-sm">
                    {entry.score}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-[#FAF7F2]">{entry.venue}</h3>
                <p className="mt-1 font-mono text-xs font-semibold text-[#E8CA68] tabular-nums sm:text-sm">
                  {entry.reviews}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#DDD7CB]">{entry.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WARM ALABASTER SECTION: RESORT SANCTUARY & PARADISE RD CONNECTIVITY */}
      <section className="surface-light bg-[#EFE9DC] py-20 text-[#121216] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Resort Sanctuary */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-[#5E450B] uppercase sm:text-sm">
                <Sparkles className="h-4 w-4" />
                <span>Resort Sanctuary &amp; Convention Hub</span>
              </div>
              <h2 className="font-serif text-3xl leading-[1.15] font-bold text-[#121216] sm:text-5xl">
                Poolside Cabanas, Serenity Spa &amp; Direct Strip Connectivity
              </h2>
              <p className="text-base leading-relaxed text-[#2D2A26] sm:text-lg">
                Unwind on the expansive tropical pool deck, recharge with waterfall body treatments
                at Serenity Spa &amp; Salon by Westgate, play across 6 tennis courts and pickleball
                courts, or celebrate vows at the 4.8-star Chapel of Crystals.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-[#121216]/15 bg-white">
                  <div className="aspect-[16/10] w-full">
                    <VerifiedImage
                      src="resort-pool-cabanas.webp"
                      alt="Outdoor resort pool deck and private cabanas at Westgate Las Vegas"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#121216]">
                      Outdoor Pool &amp; Cabanas
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2D2A26]">
                      Poolside loungers, hot tub, private cabanas, accessible pool lift, and Pool
                      Bar &amp; Grill.
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#121216]/15 bg-white">
                  <div className="aspect-[16/10] w-full">
                    <VerifiedImage
                      src="transit-monorail-station.webp"
                      alt="Onsite Westgate Las Vegas Monorail Station platform"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-bold text-[#121216]">
                      Onsite Monorail &amp; Loop
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2D2A26]">
                      Direct Westgate Monorail platform to the Strip plus Vegas Loop EV station to
                      LVCC.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/amenities"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#121216] px-5 py-3 text-xs font-bold tracking-wider text-[#FAF7F2] uppercase transition hover:bg-[#272730] sm:text-sm"
                >
                  <span>Explore All Resort Amenities</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
                </Link>
              </div>
            </div>

            {/* Connectivity & One-Click Route Ledger */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#121216]/15 bg-white p-6 shadow-md sm:p-8">
                <div className="flex items-center justify-between border-b border-[#121216]/15 pb-4">
                  <div>
                    <p className="font-mono text-xs font-bold tracking-[0.15em] text-[#5E450B] uppercase">
                      Verified Proximity &amp; Instant Routing
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#121216]">
                      3000 Paradise Rd, Las Vegas
                    </h3>
                  </div>
                  <Building2 className="h-6 w-6 text-[#5E450B]" />
                </div>

                <ul className="mt-4 divide-y divide-[#121216]/12">
                  {NEARBY_DISTANCES.map((item) => (
                    <li key={item.place} className="flex items-center justify-between gap-3 py-3.5">
                      <div>
                        <p className="text-sm font-bold text-[#121216]">{item.place}</p>
                        <p className="mt-0.5 text-xs leading-snug text-[#2D2A26] sm:text-sm">
                          {item.detail}
                        </p>
                      </div>
                      <a
                        href={buildGoogleDirectionsUrl(item.originQuery, item.mode)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Launch Google Maps route from ${item.place}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#5E450B]/35 bg-[#F8F5EE] px-3 py-1.5 font-mono text-xs font-bold text-[#5E450B] tabular-nums transition hover:bg-[#D4AF37] hover:text-[#09090B]"
                      >
                        <span>{item.distance}</span>
                        <Compass className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={BUSINESS_INFO.links.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-3 text-xs font-bold text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Live GPS Directions</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#121216]/25 px-4 py-3 text-xs font-bold text-[#121216] uppercase transition hover:border-[#5E450B]"
                  >
                    <Train className="h-4 w-4 text-[#5E450B]" />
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
