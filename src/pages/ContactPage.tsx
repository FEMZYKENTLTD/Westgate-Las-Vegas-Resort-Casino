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
      {/* Clean Split Header */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
              Interactive Map, Turn-by-Turn Directions &amp; Verified Contact
            </p>
            <h1 className="mt-2.5 font-serif text-4xl leading-[1.14] font-bold text-[#111318] sm:text-5xl">
              3000 Paradise Rd, Las Vegas, NV 89109
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#252932] sm:text-lg">
              Directly opposite the Las Vegas Convention Center, one block from the Las Vegas Strip,
              and 3.5 miles from Harry Reid International Airport - with onsite Monorail and Vegas
              Loop stations.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
              >
                <Navigation className="h-4 w-4 text-[#E8C56B]" />
                <span>Google Maps Directions</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.links.appleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-5 py-3 text-xs font-bold tracking-wide text-[#111318] uppercase transition hover:border-[#141923] sm:text-sm"
              >
                <Compass className="h-4 w-4 text-[#7A560C]" />
                <span>Apple Maps Directions</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.phone.href}
                className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-5 py-3 text-sm font-bold text-[#111318] tabular-nums transition hover:border-[#141923]"
              >
                <Phone className="h-4 w-4 text-[#7A560C]" />
                <span>{BUSINESS_INFO.phone.display}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#CFC8BB] bg-white shadow-sm">
              <div className="aspect-[16/10] w-full">
                <VerifiedImage
                  src="exterior-night-aerial.jpg"
                  alt="Nighttime aerial view of Westgate Las Vegas Resort & Casino at 3000 Paradise Rd"
                  priority
                />
              </div>
              <p className="border-t border-[#E5E0D5] px-4 py-2.5 text-xs font-semibold text-[#252932]">
                Westgate Las Vegas Resort &amp; Casino at 3000 Paradise Rd (Plus Code: 4RPX+64)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Directions Hub + Verified Contact Desk */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          {/* Full-Width Flagship Directions & Live Map Hub */}
          <DirectionsHub />

          {/* Lower 2-Column Grid: Verified Contact Details & Onsite Transit Guide */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Verified Contact Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-6 sm:p-7 space-y-6">
                <div>
                  <span className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                    Verified Street Address
                  </span>
                  <p className="mt-1.5 font-serif text-2xl font-bold text-[#111318]">
                    {BUSINESS_INFO.address.full}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#454B57] sm:text-sm">
                    Plus Code: {BUSINESS_INFO.address.plusCode} ·{' '}
                    {BUSINESS_INFO.coordinates.display}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => copyValue(BUSINESS_INFO.address.full, 'address')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                    >
                      {copiedField === 'address' ? (
                        <Check className="h-4 w-4 text-[#7A560C]" />
                      ) : (
                        <Copy className="h-4 w-4 text-[#7A560C]" />
                      )}
                      <span>{copiedField === 'address' ? 'Address Copied' : 'Copy Address'}</span>
                    </button>
                    <a
                      href={BUSINESS_INFO.links.resortMapPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                    >
                      <FileText className="h-4 w-4 text-[#7A560C]" />
                      <span>Official Property Map PDF</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#D8D2C5] pt-5">
                  <span className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                    24-Hour Resort Telephone
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={BUSINESS_INFO.phone.href}
                      className="text-2xl font-bold text-[#111318] tabular-nums hover:underline"
                    >
                      {BUSINESS_INFO.phone.display}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue(BUSINESS_INFO.phone.display, 'phone')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-3.5 py-2 text-xs font-bold text-[#111318] hover:border-[#141923] sm:text-sm"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-[#7A560C]" />
                      ) : (
                        <Copy className="h-4 w-4 text-[#7A560C]" />
                      )}
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#252932]">
                    24-Hour Front Desk, Security &amp; Concierge · Multilingual staff (
                    {BUSINESS_INFO.spokenLanguages.join(', ')}).
                  </p>
                </div>

                <div className="border-t border-[#D8D2C5] pt-5">
                  <span className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                    Operating Hours &amp; Check-In
                  </span>
                  <div className="mt-2.5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-md border border-[#D8D2C5] bg-white p-3.5">
                      <span className="text-xs font-bold text-[#454B57] uppercase">
                        Check-In Time
                      </span>
                      <p className="mt-1 text-base font-bold text-[#111318] tabular-nums">
                        {BUSINESS_INFO.policies.checkIn}
                      </p>
                    </div>
                    <div className="rounded-md border border-[#D8D2C5] bg-white p-3.5">
                      <span className="text-xs font-bold text-[#454B57] uppercase">
                        Check-Out Time
                      </span>
                      <p className="mt-1 text-base font-bold text-[#111318] tabular-nums">
                        {BUSINESS_INFO.policies.checkOut}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-md border border-[#D8D2C5] bg-white p-4 text-sm leading-relaxed text-[#252932]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7A560C]" />
                  <p>
                    <strong className="font-bold text-[#111318]">Verified Channels Notice:</strong>{' '}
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
              <div className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm">
                <div className="aspect-[16/8] overflow-hidden border-b border-[#D8D2C5] bg-[#EFECE4]">
                  <VerifiedImage src={currentMode.image} alt={currentMode.imageAlt} />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                      Onsite Transit &amp; Arrival Infrastructure
                    </p>
                    <span className="rounded-md bg-[#F7F5F0] px-3 py-1 text-xs font-bold text-[#111318]">
                      {currentMode.badge}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TRANSIT_MODES.map((mode) => {
                      const Icon = mode.icon
                      const active = activeTransit === mode.id
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setActiveTransit(mode.id)}
                          className={`flex flex-col items-start rounded-md border p-3.5 text-left transition ${
                            active
                              ? 'border-[#141923] bg-[#141923] text-white'
                              : 'border-[#CFC8BB] bg-[#F7F5F0] text-[#111318] hover:border-[#141923]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 ${active ? 'text-[#E8C56B]' : 'text-[#7A560C]'}`}
                          />
                          <span className="mt-1.5 text-xs font-bold sm:text-sm">{mode.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-5 rounded-md border border-[#D8D2C5] bg-[#F7F5F0] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-serif text-2xl font-bold text-[#111318]">
                        {currentMode.label}
                      </h2>
                      <span className="rounded-md border border-[#CFC8BB] bg-white px-3 py-0.5 text-xs font-bold text-[#7A560C]">
                        {currentMode.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#252932] sm:text-base">
                      {currentMode.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {currentMode.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#111318]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7A560C]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Personal Arrival Card Utility (Frontend Only) */}
              <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
                      Pocket Arrival Card (Local Browser Tool)
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#111318]">
                      Copy Arrival Details &amp; Personal Notes
                    </h3>
                  </div>
                  <Plane className="h-5 w-5 text-[#7A560C]" />
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">
                  Add your confirmation number, flight arrival time, or convention booth note below
                  and copy a clean pocket summary to your phone’s Notes app. Nothing is sent to a
                  server.
                </p>
                <textarea
                  rows={2}
                  value={arrivalNote}
                  onChange={(e) => setArrivalNote(e.target.value)}
                  placeholder="Optional personal note (e.g., Flight lands 2:15 PM at LAS · Meet colleagues at Velvet Bar 6:00 PM)"
                  className="mt-3 w-full rounded-md border border-[#CFC8BB] bg-white p-3.5 text-sm font-medium text-[#111318] placeholder:text-[#454B57] focus:border-[#141923] focus:outline-none"
                />
                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={copyPersonalItinerary}
                    className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-4 py-2.5 text-xs font-bold text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                  >
                    {noteCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{noteCopied ? 'Arrival Card Copied' : 'Copy Pocket Arrival Card'}</span>
                  </button>
                  <a
                    href={BUSINESS_INFO.phone.href}
                    className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-4 py-2.5 text-xs font-bold text-[#111318] hover:border-[#141923] sm:text-sm"
                  >
                    <Phone className="h-4 w-4 text-[#7A560C]" />
                    <span>Call {BUSINESS_INFO.phone.display}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Landmarks Grid with 1-Click Turn-by-Turn Route Links */}
          <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#7A560C]" />
                <h3 className="font-sans text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                  Verified Las Vegas Travel Times &amp; Direct Route Links
                </h3>
              </div>
              <span className="text-sm font-medium text-[#252932]">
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
                  className="group flex flex-col justify-between rounded-md border border-[#D8D2C5] bg-white p-4 transition hover:border-[#141923]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#7A560C] tabular-nums sm:text-sm">
                        {d.distance}
                      </p>
                      <Navigation className="h-4 w-4 text-[#141923] transition group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1.5 text-base font-bold text-[#111318] group-hover:text-[#7A560C]">
                      {d.place}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#252932]">{d.detail}</p>
                  </div>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#141923] uppercase">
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
