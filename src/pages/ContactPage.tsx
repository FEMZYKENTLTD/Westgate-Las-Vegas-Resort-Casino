import {
  Car,
  Check,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Footprints,
  Info,
  Navigation,
  Phone,
  Plane,
  Train,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { DirectionsHub } from '../components/DirectionsHub'
import { VerifiedImage } from '../components/VerifiedImage'
import {
  BUSINESS_INFO,
  NEARBY_DISTANCES,
  buildGoogleDirectionsUrl,
} from '../data/resortData'

const TRANSIT_MODES = [
  {
    id: 'monorail',
    label: 'Las Vegas Monorail',
    icon: Train,
    badge: 'Onsite Station',
    image: 'transit-monorail-station.webp',
    imageAlt: 'Onsite Westgate Las Vegas Monorail Station platform',
    summary:
      'Step directly from the resort concourse onto the onsite Westgate Las Vegas Monorail Station for rapid, traffic-free connections up and down the Las Vegas Strip corridor.',
    bullets: [
      'Dedicated Westgate Station located right on property',
      'Direct rail link to Strip resorts, entertainment venues & LVCC station',
      'Wheelchair-accessible paths to elevators and station platforms',
    ],
  },
  {
    id: 'vegas-loop',
    label: 'Vegas Loop Station',
    icon: Zap,
    badge: 'Onsite EV Tunnel Link',
    image: 'hero-exterior-monorail.jpg',
    imageAlt: 'Westgate Las Vegas arrival drive and transit hub',
    summary:
      'The Vegas Loop Westgate Station (EV cars only) links Westgate Las Vegas directly to the Las Vegas Convention Center (LVCC) and Resorts World Las Vegas.',
    bullets: [
      'Onsite Loop Entry/Exit station at Westgate Las Vegas',
      'Rapid underground all-electric connection to LVCC halls',
      'Integrates with Resorts World and expanding Strip Loop corridors',
    ],
  },
  {
    id: 'airport-car',
    label: 'Airport, Driving & EV',
    icon: Car,
    badge: '3.5 Miles from LAS',
    image: 'exterior-night-aerial.jpg',
    imageAlt: 'Nighttime Paradise Road approach to Westgate Las Vegas Resort & Casino',
    summary:
      'Located at 3000 Paradise Rd, just 3.5 miles (approx. 9-minute drive) north of Harry Reid International Airport (formerly McCarran International Airport).',
    bullets: [
      'Daily paid self-parking onsite (fee varies) + RV/bus/truck parking',
      'Complimentary EV Charging Stations in North Parking Garage (first come, first served)',
      'Airport shuttle, limo/town car service & wheelchair-equipped vehicle valet available',
    ],
  },
  {
    id: 'walk-lvcc',
    label: 'Convention Walk',
    icon: Footprints,
    badge: '7-Minute Walk',
    image: 'amenity-conference-center.jpg',
    imageAlt: 'Westgate Las Vegas Conference Center adjacent to LVCC',
    summary:
      'Situated directly opposite and adjacent to the Las Vegas Convention Center - making Westgate one of the most convenient convention headquarters in Nevada.',
    bullets: [
      '7-minute pedestrian walk to Las Vegas Convention Center',
      '1 block east of the Las Vegas Strip (3-minute drive)',
      '3-minute drive to Fashion Show Mall · 12-minute drive to Fremont Street',
    ],
  },
] as const

export function ContactPage() {
  const [activeTransit, setActiveTransit] =
    useState<(typeof TRANSIT_MODES)[number]['id']>('monorail')
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null)
  const [arrivalNote, setArrivalNote] = useState('')
  const [noteCopied, setNoteCopied] = useState(false)

  const currentMode = TRANSIT_MODES.find((m) => m.id === activeTransit) || TRANSIT_MODES[0]

  const copyValue = async (text: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2400)
    } catch {
      setCopiedField(null)
    }
  }

  const copyPersonalItinerary = async () => {
    const summary = `WESTGATE LAS VEGAS ARRIVAL CARD
Address: ${BUSINESS_INFO.address.full} (Plus Code: ${BUSINESS_INFO.address.plusCode})
GPS: ${BUSINESS_INFO.coordinates.lat}, ${BUSINESS_INFO.coordinates.lng}
24-Hour Front Desk: ${BUSINESS_INFO.phone.display}
Check-In: ${BUSINESS_INFO.policies.checkIn} | Check-Out: ${BUSINESS_INFO.policies.checkOut}
Google Maps: ${BUSINESS_INFO.links.googleMapsListing}
Turn-by-Turn Directions: ${BUSINESS_INFO.links.googleMapsDirections}
Personal Notes: ${arrivalNote || 'None added'}`
    try {
      await navigator.clipboard.writeText(summary)
      setNoteCopied(true)
      setTimeout(() => setNoteCopied(false), 2500)
    } catch {
      setNoteCopied(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-[#09090B] py-20 sm:py-24">
        <div className="absolute inset-0 opacity-35">
          <VerifiedImage
            src="exterior-night-aerial.jpg"
            alt="Nighttime aerial view of Westgate Las Vegas Resort & Casino at 3000 Paradise Rd"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/88 to-[#09090B]/62" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <p className="hero-text-shadow font-mono text-xs font-semibold tracking-[0.18em] text-[#E8CA68] uppercase sm:text-sm">
            Interactive Map, Turn-by-Turn Directions &amp; Verified Contact
          </p>
          <h1 className="hero-text-shadow mt-3 max-w-3xl font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            3000 Paradise Rd, Las Vegas, NV 89109
          </h1>
          <p className="hero-text-shadow mt-4 max-w-2xl text-base leading-[1.7] text-[#F2EDE4] sm:text-lg">
            Directly opposite the Las Vegas Convention Center, one block from the Las Vegas Strip,
            and 3.5 miles from Harry Reid International Airport - with onsite Monorail and Vegas Loop
            stations.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
            >
              <Navigation className="h-4 w-4" />
              <span>Google Maps Directions</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS_INFO.links.appleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#09090B]/90 px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase backdrop-blur-sm transition hover:border-[#D4AF37] hover:text-[#E8CA68] sm:text-sm"
            >
              <Compass className="h-4 w-4 text-[#D4AF37]" />
              <span>Apple Maps Directions</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS_INFO.phone.href}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#09090B]/90 px-5 py-3 font-mono text-sm font-semibold text-[#E8CA68] tabular-nums backdrop-blur-sm transition hover:border-[#D4AF37]"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" />
              <span>{BUSINESS_INFO.phone.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Directions Hub + Verified Contact Desk */}
      <section className="bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          {/* Full-Width Flagship Directions & Live Map Hub */}
          <DirectionsHub />

          {/* Lower 2-Column Grid: Verified Contact Details & Onsite Transit Guide */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Verified Contact Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#111116] p-6 sm:p-7 space-y-6">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                    Verified Street Address
                  </span>
                  <p className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                    {BUSINESS_INFO.address.full}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#DDD7CB] sm:text-sm">
                    Plus Code: {BUSINESS_INFO.address.plusCode} ·{' '}
                    {BUSINESS_INFO.coordinates.display}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => copyValue(BUSINESS_INFO.address.full, 'address')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#09090B] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#D4AF37] sm:text-sm"
                    >
                      {copiedField === 'address' ? (
                        <Check className="h-4 w-4 text-[#E8CA68]" />
                      ) : (
                        <Copy className="h-4 w-4 text-[#D4AF37]" />
                      )}
                      <span>{copiedField === 'address' ? 'Address Copied' : 'Copy Address'}</span>
                    </button>
                    <a
                      href={BUSINESS_INFO.links.resortMapPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/45 bg-[#09090B] px-3.5 py-2 text-xs font-semibold text-[#E8CA68] transition hover:bg-[#D4AF37]/15 sm:text-sm"
                    >
                      <FileText className="h-4 w-4 text-[#D4AF37]" />
                      <span>Official Property Map PDF</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/15 pt-5">
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                    24-Hour Resort Telephone
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={BUSINESS_INFO.phone.href}
                      className="font-mono text-2xl font-bold text-[#E8CA68] tabular-nums hover:underline"
                    >
                      {BUSINESS_INFO.phone.display}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(BUSINESS_INFO.phone.display, 'phone')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#09090B] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] hover:border-[#D4AF37] sm:text-sm"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-[#E8CA68]" />
                      ) : (
                        <Copy className="h-4 w-4 text-[#D4AF37]" />
                      )}
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#DDD7CB]">
                    24-Hour Front Desk, Security &amp; Concierge · Multilingual staff (
                    {BUSINESS_INFO.spokenLanguages.join(', ')}).
                  </p>
                </div>

                <div className="border-t border-white/15 pt-5">
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                    Operating Hours &amp; Check-In
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg border border-white/10 bg-[#09090B] p-3.5">
                      <span className="text-xs font-medium text-[#C8C1B4] uppercase">
                        Check-In Time
                      </span>
                      <p className="mt-1 font-mono text-base font-bold text-[#FAF7F2]">
                        {BUSINESS_INFO.policies.checkIn}
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#09090B] p-3.5">
                      <span className="text-xs font-medium text-[#C8C1B4] uppercase">
                        Check-Out Time
                      </span>
                      <p className="mt-1 font-mono text-base font-bold text-[#FAF7F2]">
                        {BUSINESS_INFO.policies.checkOut}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/15 bg-[#09090B] p-4 text-sm leading-relaxed text-[#DDD7CB]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <p>
                    <strong className="font-semibold text-[#FAF7F2]">
                      Verified Channels Notice:
                    </strong>{' '}
                    Only verified destination links from the official Google Maps listing are
                    enabled on this website (Telephone, Google Maps, Apple Maps address routing, and
                    Official Westgate Resorts portals). No public email or WhatsApp address is
                    published on the listing.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Onsite Transit Mode Explorer & Pocket Arrival Card */}
            <div className="lg:col-span-7 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#111116]">
                <div className="relative aspect-[16/8] overflow-hidden bg-[#09090B]">
                  <VerifiedImage src={currentMode.image} alt={currentMode.imageAlt} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/50 bg-[#09090B]/95 px-3.5 py-1 font-mono text-xs font-semibold text-[#E8CA68] backdrop-blur-sm">
                    {currentMode.badge}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                    Onsite Transit &amp; Arrival Infrastructure
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TRANSIT_MODES.map((mode) => {
                      const Icon = mode.icon
                      const active = activeTransit === mode.id
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setActiveTransit(mode.id)}
                          className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/18 text-[#FAF7F2]'
                              : 'border-white/15 bg-[#09090B] text-[#DDD7CB] hover:border-white/30'
                          }`}
                        >
                          <Icon className="h-4 w-4 text-[#D4AF37]" />
                          <span className="mt-1.5 text-xs font-bold sm:text-sm">{mode.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-5 rounded-xl border border-white/15 bg-[#09090B] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-serif text-2xl font-bold text-[#FAF7F2]">
                        {currentMode.label}
                      </h2>
                      <span className="rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#E8CA68]">
                        {currentMode.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#DDD7CB] sm:text-base">
                      {currentMode.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {currentMode.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#FAF7F2]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Personal Arrival Card Utility (Frontend Only) */}
              <div className="rounded-2xl border border-white/15 bg-[#111116] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                      Pocket Arrival Card (Local Browser Tool)
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                      Copy Arrival Details &amp; Personal Notes
                    </h3>
                  </div>
                  <Plane className="h-5 w-5 text-[#D4AF37]" />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#DDD7CB]">
                  Add your confirmation number, flight arrival time, or convention booth note below
                  and copy a clean pocket summary to your phone’s Notes app. Nothing is sent to a
                  server.
                </p>
                <textarea
                  rows={2}
                  value={arrivalNote}
                  onChange={(e) => setArrivalNote(e.target.value)}
                  placeholder="Optional personal note (e.g., Flight lands 2:15 PM at LAS · Meet colleagues at Velvet Bar 6:00 PM)"
                  className="mt-3 w-full rounded-xl border border-white/20 bg-[#09090B] p-3.5 text-sm text-[#FAF7F2] placeholder:text-[#C8C1B4] focus:border-[#D4AF37] focus:outline-none"
                />
                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={copyPersonalItinerary}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
                  >
                    {noteCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{noteCopied ? 'Arrival Card Copied' : 'Copy Pocket Arrival Card'}</span>
                  </button>
                  <a
                    href={BUSINESS_INFO.phone.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:border-[#D4AF37] sm:text-sm"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    <span>Call {BUSINESS_INFO.phone.display}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Landmarks Grid with 1-Click Turn-by-Turn Route Links */}
          <div className="rounded-2xl border border-white/15 bg-[#111116] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-[#E8CA68] uppercase sm:text-sm">
                  Verified Las Vegas Travel Times &amp; Direct Route Links
                </h3>
              </div>
              <span className="text-sm text-[#DDD7CB]">
                Click any landmark card to launch turn-by-turn directions to Westgate
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {NEARBY_DISTANCES.map((d) => (
                <a
                  key={d.place}
                  href={buildGoogleDirectionsUrl(d.originQuery, d.mode)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-white/15 bg-[#09090B] p-4 transition hover:border-[#D4AF37]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-xs font-bold text-[#E8CA68] tabular-nums sm:text-sm">
                        {d.distance}
                      </p>
                      <Navigation className="h-4 w-4 text-[#D4AF37] transition group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1.5 text-base font-bold text-[#FAF7F2] group-hover:text-[#E8CA68]">
                      {d.place}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#DDD7CB]">{d.detail}</p>
                  </div>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                    <span>Launch Route</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
