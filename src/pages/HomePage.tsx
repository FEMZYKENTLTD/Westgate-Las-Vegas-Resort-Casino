import { motion } from 'motion/react'
import {
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Train,
  Trophy,
  Utensils,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ACCOMMODATIONS,
  BUSINESS_INFO,
  DINING_VENUES,
  ENTERTAINMENT_LINEUP,
  NEARBY_DISTANCES,
  assetUrl,
} from '../data/resortData'

interface HomePageProps {
  onOpenBooking: (roomId?: string) => void
}

export function HomePage({ onOpenBooking }: HomePageProps) {
  const [quickRoomId, setQuickRoomId] = useState('luxe-king-room')

  const featuredRooms = [
    ACCOMMODATIONS[0], // Luxe King
    ACCOMMODATIONS[1], // Signature Double Double
    ACCOMMODATIONS[5], // One-Bedroom Villa
    ACCOMMODATIONS[6], // Verona Sky Villa
  ]

  const featuredDining = DINING_VENUES.slice(0, 3)

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-end overflow-hidden border-b border-[#D4AF37]/25">
        <div className="absolute inset-0">
          <img
            src={assetUrl('hero-exterior-monorail.jpg')}
            alt="Westgate Las Vegas Resort & Casino golden marquee and onsite Las Vegas Monorail at dusk"
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/72 to-[#09090B]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/90 via-[#09090B]/45 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-14 sm:px-6 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            {/* Verified Rating Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#09090B]/85 px-4 py-1.5 text-xs backdrop-blur-md">
              <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#E8CA68] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                4.1 / 5
              </span>
              <span className="text-white/30">·</span>
              <span className="text-[#FAF7F2]">30,699 Verified Google Reviews</span>
              <span className="text-white/30">·</span>
              <span className="font-mono text-[11px] tracking-wider text-[#D4AF37] uppercase">
                4-Star Hotel
              </span>
            </div>

            <p className="mt-6 font-mono text-xs tracking-[0.26em] text-[#E8CA68] uppercase">
              3000 Paradise Rd · Adjacent to Las Vegas Convention Center
            </p>

            <h1 className="mt-2.5 font-serif text-5xl leading-[1.03] font-bold tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
              Westgate Las Vegas{' '}
              <span className="italic font-medium text-[#E8CA68]">Resort &amp; Casino</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
              One block from the Las Vegas Strip with onsite{' '}
              <strong className="font-medium text-[#FAF7F2]">Las Vegas Monorail</strong> and{' '}
              <strong className="font-medium text-[#FAF7F2]">Vegas Loop</strong> stations. Home to
              the World’s Largest Race &amp; Sports SuperBook®, 95,000 sq. ft. of casino gaming,
              palatial Sky Villas, Barry Manilow, Edge Steakhouse, and Benihana.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
              >
                <Calendar className="h-4 w-4" />
                <span>Check Official Rates</span>
              </button>

              <Link
                to="/accommodations"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#09090B]/70 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#E8CA68]"
              >
                <span>Explore Rooms &amp; Villas</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={BUSINESS_INFO.phone.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/50 px-5 py-3.5 font-mono text-sm text-[#E8CA68] tabular-nums backdrop-blur-sm transition hover:border-[#D4AF37]"
              >
                <Phone className="h-4 w-4" />
                <span>{BUSINESS_INFO.phone.display}</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Interactive Stay Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-12 rounded-2xl border border-[#D4AF37]/35 bg-[#111116]/92 p-5 shadow-2xl backdrop-blur-md"
          >
            <div className="grid items-end gap-4 md:grid-cols-12">
              <div className="md:col-span-5">
                <label
                  htmlFor="hero-room-select"
                  className="block font-mono text-[11px] tracking-[0.18em] text-[#D4AF37] uppercase"
                >
                  Select Accommodation Category
                </label>
                <select
                  id="hero-room-select"
                  value={quickRoomId}
                  onChange={(e) => setQuickRoomId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                >
                  {ACCOMMODATIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.sqFt} ({r.sleeps})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                <div className="rounded-lg border border-white/10 bg-[#09090B] px-3.5 py-2">
                  <span className="block font-mono text-[10px] tracking-wider text-[#A6A196] uppercase">
                    Check-In
                  </span>
                  <span className="font-mono text-sm font-medium text-[#FAF7F2] tabular-nums">
                    {BUSINESS_INFO.policies.checkIn}
                  </span>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#09090B] px-3.5 py-2">
                  <span className="block font-mono text-[10px] tracking-wider text-[#A6A196] uppercase">
                    Check-Out
                  </span>
                  <span className="font-mono text-sm font-medium text-[#FAF7F2] tabular-nums">
                    {BUSINESS_INFO.policies.checkOut}
                  </span>
                </div>
              </div>

              <div className="md:col-span-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking(quickRoomId)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-3 text-xs font-semibold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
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
      <section className="border-b border-white/10 bg-[#0D0D11]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-5 lg:divide-x">
          {[
            { value: '95,000 SQ FT', label: 'Nonstop Casino Gaming Floor' },
            { value: '#1 LARGEST', label: 'World’s Largest Race & Sports Book' },
            { value: '15,400 SQ FT', label: 'Palatial Verona Sky Villa' },
            { value: '225,000 SQ FT', label: 'Conference Space · 36 Meeting Rooms' },
            { value: 'ON-SITE', label: 'Las Vegas Monorail & Vegas Loop' },
          ].map((stat) => (
            <div key={stat.label} className="py-7 sm:px-5 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-xl font-semibold tracking-tight text-[#E8CA68] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#A6A196]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WARM ALABASTER SECTION: ACCOMMODATIONS & SKY VILLAS */}
      <section className="bg-[#F8F5EE] py-20 text-[#121216] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[#9E7E21] uppercase">
                Accommodations · 400 to 15,400 Sq. Ft.
              </p>
              <h2 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#121216] sm:text-5xl">
                Some of the Most Spacious Rooms &amp; Sky Villas in Las Vegas
              </h2>
              <p className="mt-3 text-base text-[#5C574F]">
                From newly renovated Luxe King guestrooms and Florentine marble Signature Rooms to
                multi-bedroom villas and the 15,400 sq. ft. Verona Sky Villa overlooking the Strip.
              </p>
            </div>
            <Link
              to="/accommodations"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#121216]/20 bg-white px-5 py-3 text-xs font-semibold tracking-wider text-[#121216] uppercase transition hover:border-[#9E7E21] hover:text-[#9E7E21]"
            >
              <span>Compare All 7 Room Tiers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {featuredRooms.map((room) => (
              <article
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#121216]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#181820]">
                  <img
                    src={assetUrl(room.image)}
                    alt={`${room.name} at Westgate Las Vegas Resort & Casino`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {room.badge && (
                    <span className="absolute top-4 left-4 rounded-full bg-[#09090B]/88 px-3.5 py-1 font-mono text-[11px] font-medium text-[#E8CA68] backdrop-blur-sm">
                      {room.badge}
                    </span>
                  )}
                  <span className="absolute right-4 bottom-4 rounded-md bg-[#09090B]/88 px-3 py-1 font-mono text-xs text-[#FAF7F2] tabular-nums">
                    {room.sqFt}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C574F]">
                      <span className="font-mono uppercase">{room.category}</span>
                      <span>{room.sleeps}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#121216]">
                      {room.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
                      {room.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#121216]/10 pt-4">
                    <span className="text-xs font-medium text-[#121216]">{room.bedding}</span>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(room.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#9E7E21] uppercase transition hover:text-[#121216]"
                    >
                      <span>Check Availability</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CASINO, SUPERBOOK & LEGENDARY SHOWS */}
      <section className="relative overflow-hidden border-y border-[#D4AF37]/25 bg-[#09090B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-xs text-[#E8CA68]">
                <Trophy className="h-3.5 w-3.5" />
                <span>Home of the SuperContest® &amp; WOW Casino Rewards</span>
              </div>
              <h2 className="font-serif text-4xl font-bold leading-tight text-[#FAF7F2] sm:text-5xl">
                95,000 Sq. Ft. of Gaming &amp; the World’s Largest Race &amp; Sports SuperBook®
              </h2>
              <p className="text-base leading-relaxed text-[#A6A196]">
                Experience high-energy Las Vegas gaming across state-of-the-art slots, video poker,
                classic blackjack and table games, a dedicated Poker Room, and the iconic panoramic
                screens of the Westgate SuperBook®.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#111116] p-4">
                  <p className="font-serif text-xl font-semibold text-[#E8CA68]">
                    Manilow: Las Vegas
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6A196]">
                    Exclusive headliner residency by legendary showman Barry Manilow on the historic
                    Westgate stage.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#111116] p-4">
                  <p className="font-serif text-xl font-semibold text-[#E8CA68]">
                    Nightly Live Lineup
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6A196]">
                    Soul of Motown, The Magic of Jen Kramer, Elvis concert heritage, Chuck’s Arcade,
                    and free live shows at IBAR.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/casino-entertainment"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                >
                  <span>Explore Casino &amp; Entertainment</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_INFO.links.officialSuperBook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-xs font-medium text-[#FAF7F2] transition hover:border-[#D4AF37]"
                >
                  <span>Official SuperBook® Details</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 overflow-hidden rounded-2xl border border-[#D4AF37]/30">
                <img
                  src={assetUrl('superbook-video-wall.jpg')}
                  alt="Westgate Las Vegas SuperBook panoramic sports wagering video wall"
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={assetUrl('casino-table-games.jpg')}
                  alt="Westgate Las Vegas Resort and Casino table games felt"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={assetUrl('casino-slots-floor.jpg')}
                  alt="Guests celebrating at slot machines inside Westgate Las Vegas Casino"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Live Entertainment Strip */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-mono text-xs tracking-[0.22em] text-[#D4AF37] uppercase">
                Featured Westgate Entertainment &amp; Experiences
              </h3>
              <Link
                to="/casino-entertainment"
                className="text-xs font-medium text-[#E8CA68] hover:underline"
              >
                View All Shows →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ENTERTAINMENT_LINEUP.slice(0, 3).map((show) => (
                <div
                  key={show.id}
                  className="rounded-xl border border-white/10 bg-[#111116] p-5 transition hover:border-[#D4AF37]/45"
                >
                  <span className="font-mono text-[10px] tracking-widest text-[#D4AF37] uppercase">
                    {show.category}
                  </span>
                  <h4 className="mt-1 font-serif text-2xl font-semibold text-[#FAF7F2]">
                    {show.title}
                  </h4>
                  <p className="text-xs text-[#E8CA68]">{show.subtitle}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A6A196]">
                    {show.description}
                  </p>
                </div>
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
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] text-[#D4AF37] uppercase">
                <Utensils className="h-3.5 w-3.5" />
                <span>13 Restaurants · 6 Bars · 24-Hour Espresso</span>
              </div>
              <h2 className="mt-2 font-serif text-4xl font-bold text-[#FAF7F2] sm:text-5xl">
                Award-Winning Las Vegas Dining Under One Roof
              </h2>
              <p className="mt-3 text-base text-[#A6A196]">
                Dine at Edge Steakhouse, experience exhibition tableside teppanyaki at world-famous
                Benihana, savor handcrafted Tuscan pasta at Fresco Italiano, or unwind beside the
                Koi pond at Rikki Tiki Sushi.
              </p>
            </div>
            <Link
              to="/dining"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-[#D4AF37]/40 px-5 py-3 text-xs font-semibold tracking-wider text-[#E8CA68] uppercase transition hover:bg-[#D4AF37] hover:text-[#09090B]"
            >
              <span>Explore Full Dining Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {featuredDining.map((venue) => (
              <article
                key={venue.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#09090B] transition hover:border-[#D4AF37]/45"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={assetUrl(venue.image || 'dining-edge-steakhouse.jpg')}
                    alt={`${venue.name} at Westgate Las Vegas Resort & Casino`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {venue.rating && (
                    <span className="absolute top-3 left-3 rounded-full bg-[#09090B]/90 px-3 py-1 font-mono text-[11px] text-[#E8CA68]">
                      {venue.rating}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#D4AF37] uppercase">
                      {venue.cuisine}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                      {venue.name}
                    </h3>
                    {venue.accolade && (
                      <p className="mt-1 text-xs font-medium text-[#E8CA68]">{venue.accolade}</p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-[#A6A196]">
                      {venue.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A6A196]">
                    <span>{venue.hours}</span>
                    <span>{venue.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WARM ALABASTER SECTION: RESORT SANCTUARY & PARADISE RD CONNECTIVITY */}
      <section className="bg-[#EFE9DC] py-20 text-[#121216] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Resort Sanctuary */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[#9E7E21] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Resort Sanctuary &amp; Convention Hub</span>
              </div>
              <h2 className="font-serif text-4xl font-bold leading-tight text-[#121216] sm:text-5xl">
                Poolside Cabanas, Serenity Spa &amp; Direct Strip Connectivity
              </h2>
              <p className="text-base leading-relaxed text-[#5C574F]">
                Unwind on the expansive tropical pool deck, recharge with waterfall body treatments
                at Serenity Spa &amp; Salon by Westgate, play across 6 tennis courts and pickleball
                courts, or celebrate vows at the 4.8-star Chapel of Crystals.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-[#121216]/10 bg-white">
                  <img
                    src={assetUrl('resort-pool-cabanas.webp')}
                    alt="Outdoor resort pool deck and private cabanas at Westgate Las Vegas"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-serif text-xl font-bold">Outdoor Pool &amp; Cabanas</h3>
                    <p className="mt-1 text-xs text-[#5C574F]">
                      Poolside loungers, hot tub, private cabanas, accessible pool lift, and Pool Bar &amp; Grill.
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#121216]/10 bg-white">
                  <img
                    src={assetUrl('amenity-serenity-spa.jpg')}
                    alt="Serenity Spa and Salon interior at Westgate Las Vegas Resort"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-serif text-xl font-bold">Serenity Spa &amp; Salon</h3>
                    <p className="mt-1 text-xs text-[#5C574F]">
                      Massage therapy, skin care, nail lounge, dry bar, and tranquil cascading waterfalls.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/amenities"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#121216] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition hover:bg-[#272730]"
                >
                  <span>Explore All Resort Amenities</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
                </Link>
              </div>
            </div>

            {/* Connectivity & Distances Ledger */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#121216]/12 bg-white p-6 shadow-md sm:p-8">
                <div className="flex items-center justify-between border-b border-[#121216]/10 pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#9E7E21] uppercase">
                      Verified Proximity
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#121216]">
                      3000 Paradise Rd, Las Vegas
                    </h3>
                  </div>
                  <Building2 className="h-6 w-6 text-[#9E7E21]" />
                </div>

                <ul className="mt-4 divide-y divide-[#121216]/10">
                  {NEARBY_DISTANCES.map((item) => (
                    <li key={item.place} className="flex items-start justify-between gap-3 py-3">
                      <div>
                        <p className="text-sm font-semibold text-[#121216]">{item.place}</p>
                        <p className="text-xs text-[#5C574F]">{item.detail}</p>
                      </div>
                      <span className="shrink-0 rounded-md bg-[#F8F5EE] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#9E7E21] tabular-nums">
                        {item.distance}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={BUSINESS_INFO.links.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Google Maps Directions</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#121216]/20 px-4 py-2.5 text-xs font-semibold text-[#121216] uppercase transition hover:border-[#9E7E21]"
                  >
                    <Train className="h-3.5 w-3.5 text-[#9E7E21]" />
                    <span>Transit &amp; Arrival Guide</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
