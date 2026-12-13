import {
  Accessibility,
  Briefcase,
  Check,
  Copy,
  Dumbbell,
  ExternalLink,
  Heart,
  Phone,
  ShoppingBag,
  Sparkles,
  Waves,
} from 'lucide-react'
import { useState } from 'react'
import { BUSINESS_INFO, RETAIL_SHOPS, assetUrl } from '../data/resortData'

export function AmenitiesPage() {
  const [groupName, setGroupName] = useState('')
  const [sleepingRooms, setSleepingRooms] = useState('25')
  const [eventDates, setEventDates] = useState('2027-02-10 to 2027-02-13')
  const [eventType, setEventType] = useState('Convention / Corporate Conference')
  const [copiedBrief, setCopiedBrief] = useState(false)

  const generatedBrief = `WESTGATE LAS VEGAS — GROUP & CONVENTION BRIEF
Property: ${BUSINESS_INFO.name} (${BUSINESS_INFO.address.full})
Event / Group Name: ${groupName || 'TBD Group'}
Event Category: ${eventType}
Preferred Dates: ${eventDates}
Estimated Sleeping Rooms: ${sleepingRooms} rooms/night
Facility Interest: 225,000 sq. ft. Conference Center (36 Meeting Rooms) & FedEx Business Center`

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(generatedBrief)
      setCopiedBrief(true)
      setTimeout(() => setCopiedBrief(false), 2800)
    } catch {
      setCopiedBrief(false)
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/25 bg-[#09090B] py-20 sm:py-24">
        <div className="absolute inset-0 opacity-35">
          <img
            src={assetUrl('resort-pool-cabanas.webp')}
            alt="Outdoor pool and cabanas at Westgate Las Vegas Resort & Casino"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/80 to-[#09090B]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-mono text-xs tracking-[0.24em] text-[#E8CA68] uppercase">
            Resort Experiences, Wellness, Weddings &amp; Conventions
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            Everything Required to Unwind, Celebrate &amp; Convene Onsite
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A6A196]">
            From cascading waterfalls inside Serenity Spa and private poolside cabanas to 6 tennis
            courts, pickleball, Chapel of Crystals, 10 retail boutiques, and 225,000 sq. ft. of
            convention space adjacent to the LVCC.
          </p>
        </div>
      </section>

      {/* Spa, Pool, Chapel & Recreation */}
      <section className="bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          {/* Serenity Spa */}
          <div className="grid items-center gap-8 rounded-2xl border border-white/12 bg-[#111116] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6 overflow-hidden rounded-xl">
              <img
                src={assetUrl('amenity-serenity-spa.jpg')}
                alt="Serenity Spa & Salon by Westgate interior"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#D4AF37] uppercase">
                <Sparkles className="h-4 w-4" />
                <span>Wellness &amp; Full Salon</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
                Serenity Spa &amp; Salon by Westgate
              </h2>
              <p className="text-sm leading-relaxed text-[#A6A196]">
                Recharge in tranquil surroundings accented by cascading waterfalls. Services span
                custom massage treatments, restorative body wraps, advanced skin care, waxing, spray
                tanning, full nail lounge services, dry bar styling, and in-room salon packages.
              </p>
              <a
                href={BUSINESS_INFO.links.officialSpa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
              >
                <span>Explore Official Spa Menu</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Pool Deck & Cabanas */}
          <div className="grid items-center gap-8 rounded-2xl border border-white/12 bg-[#111116] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:order-2 overflow-hidden rounded-xl">
              <img
                src={assetUrl('pool-deck-loungers.jpg')}
                alt="Poolside loungers and Pool Bar pavilion at Westgate Las Vegas"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#D4AF37] uppercase">
                <Waves className="h-4 w-4" />
                <span>Tropical Pool Deck</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
                Outdoor Pool, Hot Tub &amp; Private Cabanas
              </h2>
              <p className="text-sm leading-relaxed text-[#A6A196]">
                Surrounded by desert palms and the iconic curved resort tower, the expansive pool
                deck features sunlit lounge seating, a relaxing hot tub, private cabanas, accessible
                mobility lift access, and chilled refreshments from the Pool Bar &amp; Grill.
              </p>
            </div>
          </div>

          {/* 3-Card Row: Chapel of Crystals, Courts & Fitness, Guest Services */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/12 bg-[#111116] p-6">
              <Heart className="h-6 w-6 text-[#D4AF37]" />
              <p className="mt-3 font-mono text-[11px] text-[#E8CA68] uppercase">
                4.8 ★ (1,317 Google Reviews) · Floor 1
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                Chapel of Crystals — Las Vegas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A196]">
                Celebrate your Las Vegas wedding or vow renewal right onsite on Floor 1 (opens
                10:00 AM), paired seamlessly with resort catering, Serenity Salon styling, and suite
                accommodations.
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#111116] p-6">
              <Dumbbell className="h-6 w-6 text-[#D4AF37]" />
              <p className="mt-3 font-mono text-[11px] text-[#E8CA68] uppercase">
                Active Recreation
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                Fitness, 6 Tennis Courts &amp; Pickleball
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A196]">
                Maintain your routine inside the wheelchair-accessible Fitness Center, book private
                tennis lessons across 6 outdoor tennis courts, or rally on dedicated pickleball
                courts.
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#111116] p-6">
              <ShoppingBag className="h-6 w-6 text-[#D4AF37]" />
              <p className="mt-3 font-mono text-[11px] text-[#E8CA68] uppercase">
                10 Onsite Boutiques
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                Retail Shopping Promenade
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {RETAIL_SHOPS.map((shop) => (
                  <span
                    key={shop}
                    className="rounded-md border border-white/10 bg-[#09090B] px-2.5 py-1 text-xs text-[#FAF7F2]/85"
                  >
                    {shop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Alabaster Section: Meetings, Conventions & Brief Builder */}
      <section className="bg-[#F8F5EE] py-20 text-[#121216] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[#9E7E21] uppercase">
                <Briefcase className="h-4 w-4" />
                <span>Adjacent to Las Vegas Convention Center</span>
              </div>
              <h2 className="font-serif text-4xl font-bold text-[#121216] sm:text-5xl">
                225,000 Sq. Ft. of Conference Space &amp; 36 Meeting Rooms
              </h2>
              <p className="text-base leading-relaxed text-[#5C574F]">
                Connected directly to the Las Vegas Convention Center via a 7-minute walk and the
                onsite Vegas Loop station, Westgate offers 36 configurable meeting rooms, full
                banquet catering, assistive listening equipment, and an onsite FedEx Business
                Center.
              </p>

              <ul className="space-y-2.5 text-sm text-[#121216]">
                {[
                  '225,000 sq. ft. dedicated conference & exhibit footprint',
                  '36 flexible breakout & boardrooms with AV support',
                  'Onsite FedEx Business Center for printing & freight',
                  'Multilingual hospitality staff (10 languages spoken)',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#9E7E21]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.links.officialMeetings}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#121216] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition hover:bg-[#272730]"
                >
                  <span>Official Groups &amp; Meetings Portal</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
                <a
                  href={BUSINESS_INFO.phone.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#121216]/20 bg-white px-5 py-3 font-mono text-xs font-semibold text-[#121216] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#9E7E21]" />
                  <span>{BUSINESS_INFO.phone.display}</span>
                </a>
              </div>
            </div>

            {/* Frontend-Only Group RFP Brief Builder */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#121216]/12 bg-white p-6 shadow-md sm:p-8">
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#9E7E21] uppercase">
                  Frontend Group Planning Utility
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#121216]">
                  Prepare Your Meeting Brief
                </h3>
                <p className="mt-1 text-xs text-[#5C574F]">
                  Build a structured summary locally in your browser to copy into Westgate’s
                  official RFP portal or share with your team—no data is transmitted from this
                  page.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="text-xs font-semibold text-[#121216]">Organization / Group Name</span>
                    <input
                      type="text"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                      placeholder="e.g., Pacific Tech Summit 2027"
                      className="mt-1 w-full rounded-lg border border-[#121216]/20 bg-[#F8F5EE] px-3.5 py-2 text-sm text-[#121216] focus:border-[#9E7E21] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-[#121216]">Event Type</span>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#121216]/20 bg-[#F8F5EE] px-3 py-2 text-sm text-[#121216] focus:border-[#9E7E21] focus:outline-none"
                    >
                      <option>Convention / Corporate Conference</option>
                      <option>Executive Board Meeting</option>
                      <option>Wedding &amp; Banquet Reception</option>
                      <option>Tour / Sports Room Block</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-[#121216]">Sleeping Rooms / Night</span>
                    <input
                      type="number"
                      min="5"
                      max="2500"
                      value={sleepingRooms}
                      onChange={(e) => setSleepingRooms(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#121216]/20 bg-[#F8F5EE] px-3.5 py-2 font-mono text-sm text-[#121216] tabular-nums focus:border-[#9E7E21] focus:outline-none"
                    />
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="text-xs font-semibold text-[#121216]">Target Dates</span>
                    <input
                      type="text"
                      value={eventDates}
                      onChange={(e) => setEventDates(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#121216]/20 bg-[#F8F5EE] px-3.5 py-2 text-sm text-[#121216] focus:border-[#9E7E21] focus:outline-none"
                    />
                  </label>
                </div>

                <pre className="mt-4 overflow-x-auto rounded-xl bg-[#121216] p-4 font-mono text-[11px] leading-relaxed text-[#FAF7F2]">
                  {generatedBrief}
                </pre>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
                  >
                    {copiedBrief ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copiedBrief ? 'Copied to Clipboard' : 'Copy Formatted Brief'}</span>
                  </button>
                  <a
                    href={BUSINESS_INFO.links.officialMeetings}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#121216]/20 px-4 py-2.5 text-xs font-semibold text-[#121216] uppercase hover:border-[#9E7E21]"
                  >
                    <span>Open Official RFP Form</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Comprehensive ADA Accessibility */}
          <div className="mt-14 rounded-2xl border border-[#121216]/12 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Accessibility className="h-6 w-6 text-[#9E7E21]" />
              <h3 className="font-serif text-2xl font-bold text-[#121216]">
                Verified Property-Wide Accessibility Features
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#5C574F]">
              Westgate Las Vegas Resort &amp; Casino provides accessible routes to registration,
              pool decks, passenger drop-off areas, parking, activity centers, and restaurants,
              including pool lifts for mobility-impaired guests and elevator audible annunciators.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'Roll-In Showers & Accessible Baths',
                'ADA Hearing-Impaired Room Kits',
                'Pool Lifts on Resort Pool Deck',
                'Wheelchair-Accessible Registration & Concierge',
                'Assistive Listening Devices in Meeting Rooms',
                'Braille Signage & Visual Hallway Alarms',
                'Valet for Wheelchair-Equipped Vehicles',
                'Wheelchair-Accessible Fitness & Business Center',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[#EFE9DC] px-3.5 py-1.5 text-xs font-medium text-[#121216]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
