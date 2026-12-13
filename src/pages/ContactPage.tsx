import {
  Car,
  Check,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Footprints,
  Info,
  MapPin,
  Phone,
  Plane,
  Train,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { BUSINESS_INFO, NEARBY_DISTANCES, assetUrl } from '../data/resortData'

const TRANSIT_MODES = [
  {
    id: 'monorail',
    label: 'Las Vegas Monorail',
    icon: Train,
    badge: 'Onsite Station',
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
    summary:
      'Situated directly opposite and adjacent to the Las Vegas Convention Center—making Westgate one of the most convenient convention headquarters in Nevada.',
    bullets: [
      '7-minute pedestrian walk to Las Vegas Convention Center',
      '1 block east of the Las Vegas Strip (3-minute drive)',
      '3-minute drive to Fashion Show Mall · 12-minute drive to Fremont Street',
    ],
  },
] as const

export function ContactPage() {
  const [activeTransit, setActiveTransit] = useState<(typeof TRANSIT_MODES)[number]['id']>('monorail')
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
24-Hour Front Desk: ${BUSINESS_INFO.phone.display}
Check-In: ${BUSINESS_INFO.policies.checkIn} | Check-Out: ${BUSINESS_INFO.policies.checkOut}
Google Maps: ${BUSINESS_INFO.links.googleMapsListing}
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
      <section className="relative overflow-hidden border-b border-[#D4AF37]/25 bg-[#09090B] py-20 sm:py-24">
        <div className="absolute inset-0 opacity-35">
          <img
            src={assetUrl('exterior-night-aerial.jpg')}
            alt="Nighttime aerial view of Westgate Las Vegas Resort & Casino at 3000 Paradise Rd"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/80 to-[#09090B]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-mono text-xs tracking-[0.24em] text-[#E8CA68] uppercase">
            Location, Directions &amp; Verified Contact
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            3000 Paradise Rd, Las Vegas, NV 89109
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A196]">
            Directly opposite the Las Vegas Convention Center, one block from the Las Vegas Strip,
            and 3.5 miles from Harry Reid International Airport—with onsite Monorail and Vegas Loop
            stations.
          </p>
        </div>
      </section>

      {/* Verified Contact Cards & Interactive Map / Directions */}
      <section className="bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Verified Contact Details */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#111116] p-6 sm:p-7 space-y-6">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
                    Verified Street Address
                  </span>
                  <p className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                    {BUSINESS_INFO.address.full}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#A6A196]">
                    Plus Code: {BUSINESS_INFO.address.plusCode} · {BUSINESS_INFO.coordinates.display}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => copyValue(BUSINESS_INFO.address.full, 'address')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] transition hover:border-[#D4AF37]"
                    >
                      {copiedField === 'address' ? (
                        <Check className="h-3.5 w-3.5 text-[#E8CA68]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                      )}
                      <span>{copiedField === 'address' ? 'Address Copied' : 'Copy Address'}</span>
                    </button>
                    <a
                      href={BUSINESS_INFO.links.googleMapsDirections}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>Turn-by-Turn Directions</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#09090B] px-3 py-1.5 text-xs text-[#FAF7F2] hover:border-[#D4AF37]"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-[#E8CA68]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                      )}
                      <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-[#A6A196]">
                    24-Hour Front Desk, Security &amp; Concierge · Multilingual staff (English,
                    Spanish, Chinese, Danish, Tagalog, French, German, Italian, Japanese, Korean).
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
                    Operating Hours &amp; Check-In
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-[#09090B] p-3">
                      <span className="text-[#A6A196]">Check-In Time</span>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-[#FAF7F2]">
                        {BUSINESS_INFO.policies.checkIn}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#09090B] p-3">
                      <span className="text-[#A6A196]">Check-Out Time</span>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-[#FAF7F2]">
                        {BUSINESS_INFO.policies.checkOut}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#09090B] p-3.5 text-xs text-[#A6A196]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <p>
                    <strong className="text-[#FAF7F2]">Verified Channels Notice:</strong> Only
                    verified destination links from the official Google Maps listing are enabled on
                    this website (Telephone, Google Maps, and Official Westgate Resorts portals).
                    No public email or WhatsApp address is published on the listing.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Architectural Location & Transit Explorer */}
            <div className="lg:col-span-7 space-y-6">
              {/* Visual Location Card */}
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#111116]">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <img
                    src={assetUrl('hero-exterior-monorail.jpg')}
                    alt="Westgate Las Vegas marquee and Monorail track at 3000 Paradise Rd"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="rounded-xl border border-[#D4AF37]/40 bg-[#09090B]/90 px-4 py-2.5 backdrop-blur-md">
                      <p className="font-mono text-xs font-semibold text-[#E8CA68]">
                        36.1356° N, 115.1522° W
                      </p>
                      <p className="text-xs text-[#FAF7F2]">
                        Paradise Rd &amp; Elvis Presley Blvd Corridor
                      </p>
                    </div>
                    <a
                      href={BUSINESS_INFO.links.googleMapsListing}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#09090B] uppercase shadow-lg transition hover:bg-[#E8CA68]"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Open Verified Google Maps Listing</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Interactive Transit Mode Switcher */}
                <div className="p-6 sm:p-7">
                  <p className="font-mono text-xs tracking-[0.2em] text-[#D4AF37] uppercase">
                    Interactive Arrival &amp; Transit Guide
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {TRANSIT_MODES.map((mode) => {
                      const Icon = mode.icon
                      const active = activeTransit === mode.id
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setActiveTransit(mode.id)}
                          className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#FAF7F2]'
                              : 'border-white/10 bg-[#09090B] text-[#A6A196] hover:border-white/25'
                          }`}
                        >
                          <Icon className="h-4 w-4 text-[#D4AF37]" />
                          <span className="mt-1.5 text-xs font-semibold">{mode.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#09090B] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-serif text-2xl font-bold text-[#FAF7F2]">
                        {currentMode.label}
                      </h2>
                      <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-0.5 font-mono text-[11px] text-[#E8CA68]">
                        {currentMode.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6A196]">
                      {currentMode.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {currentMode.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-[#FAF7F2]/90">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Personal Arrival Card Utility (Frontend Only) */}
              <div className="rounded-2xl border border-white/12 bg-[#111116] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-[#D4AF37] uppercase">
                      Pocket Arrival Card (Local Browser Tool)
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                      Copy Arrival Details &amp; Personal Notes
                    </h3>
                  </div>
                  <Plane className="h-5 w-5 text-[#D4AF37]" />
                </div>
                <p className="mt-1 text-xs text-[#A6A196]">
                  Add your confirmation number, flight arrival time, or convention booth note below
                  and copy a clean pocket summary to your phone’s Notes app. Nothing is sent to a
                  server.
                </p>
                <textarea
                  rows={2}
                  value={arrivalNote}
                  onChange={(e) => setArrivalNote(e.target.value)}
                  placeholder="Optional personal note (e.g., Flight lands 2:15 PM at LAS · Meet colleagues at Velvet Bar 6:00 PM)"
                  className="mt-3 w-full rounded-xl border border-white/15 bg-[#09090B] p-3 text-xs text-[#FAF7F2] placeholder:text-[#A6A196] focus:border-[#D4AF37] focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={copyPersonalItinerary}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                  >
                    {noteCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{noteCopied ? 'Arrival Card Copied' : 'Copy Pocket Arrival Card'}</span>
                  </button>
                  <a
                    href={BUSINESS_INFO.phone.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-[#FAF7F2] hover:border-[#D4AF37]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Call {BUSINESS_INFO.phone.display}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Landmarks Grid */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#111116] p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#D4AF37]" />
              <h3 className="font-mono text-xs tracking-[0.2em] text-[#E8CA68] uppercase">
                Verified Las Vegas Travel Times From 3000 Paradise Rd
              </h3>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {NEARBY_DISTANCES.map((d) => (
                <div key={d.place} className="rounded-xl border border-white/10 bg-[#09090B] p-4">
                  <p className="font-mono text-xs font-semibold text-[#E8CA68] tabular-nums">
                    {d.distance}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#FAF7F2]">{d.place}</p>
                  <p className="mt-1 text-xs text-[#A6A196]">{d.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
