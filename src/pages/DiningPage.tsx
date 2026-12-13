import { Clock, ExternalLink, MapPin, Phone, Search, UtensilsCrossed } from 'lucide-react'
import { useMemo, useState } from 'react'
import { VerifiedImage } from '../components/VerifiedImage'
import { BUSINESS_INFO, DINING_VENUES } from '../data/resortData'

const DINING_TABS = ['All', 'Fine Dining', 'Lounges & Bars', 'Casual & 24-Hour'] as const

export function DiningPage() {
  const [activeTab, setActiveTab] = useState<(typeof DINING_TABS)[number]>('All')
  const [query, setQuery] = useState('')

  const filteredVenues = useMemo(() => {
    return DINING_VENUES.filter((v) => {
      const matchesTab = activeTab === 'All' || v.category === activeTab
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.cuisine.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        (v.accolade && v.accolade.toLowerCase().includes(q)) ||
        v.location.toLowerCase().includes(q)
      return matchesTab && matchesQuery
    })
  }, [activeTab, query])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-[#09090B] py-20 sm:py-24">
        <div className="absolute inset-0 opacity-35">
          <VerifiedImage
            src="dining-edge-steakhouse.jpg"
            alt="Edge Steakhouse prime steak presentation at Westgate Las Vegas"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/88 to-[#09090B]/62" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#09090B]/92 px-4 py-1.5 text-xs font-semibold text-[#E8CA68] sm:text-sm">
            <UtensilsCrossed className="h-4 w-4" />
            <span>13 Restaurants · 6 Bars · 24-Hour Coffeehouse · In-Room Dining</span>
          </div>
          <h1 className="hero-text-shadow mt-4 max-w-3xl font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            Culinary Craftsmanship From Prime Steak to Tableside Hibachi
          </h1>
          <p className="hero-text-shadow mt-4 max-w-2xl text-base leading-[1.7] text-[#F2EDE4] sm:text-lg">
            Whether celebrating over dry-aged cuts at Edge Steakhouse, gathering around the hibachi
            table at Benihana, savoring Tuscan pasta at Fresco Italiano, or grabbing 24-hour
            Starbucks™ espresso at Viva Coffee, every craving is met inside the resort.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-[68px] z-30 border-b border-white/15 bg-[#111116]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dining categories">
            {DINING_TABS.map((tab) => {
              const count =
                tab === 'All'
                  ? DINING_VENUES.length
                  : DINING_VENUES.filter((d) => d.category === tab).length
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    activeTab === tab
                      ? 'bg-[#D4AF37] font-bold text-[#09090B]'
                      : 'border border-white/20 bg-[#09090B] text-[#FAF7F2] hover:border-[#D4AF37]/60'
                  }`}
                >
                  {tab}{' '}
                  <span className="ml-1 font-mono text-xs opacity-90 tabular-nums">({count})</span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C8C1B4]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search steak, sushi, pizza, coffee..."
              aria-label="Search restaurants and bars"
              className="w-full rounded-lg border border-white/20 bg-[#09090B] py-2.5 pr-3.5 pl-10 text-sm text-[#FAF7F2] placeholder:text-[#C8C1B4] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Venues Grid (100% Illustrated) */}
      <section className="bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filteredVenues.length === 0 ? (
            <div className="rounded-2xl border border-white/15 bg-[#111116] p-12 text-center">
              <p className="font-serif text-2xl font-bold text-[#FAF7F2]">
                No matching dining venues found
              </p>
              <p className="mt-2 text-base text-[#DDD7CB]">
                Try clearing your search or switching back to “All” categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('All')
                  setQuery('')
                }}
                className="mt-5 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-bold text-[#09090B]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredVenues.map((venue) => (
                <article
                  key={venue.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#111116] transition hover:border-[#D4AF37]/50"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#181820]">
                      <VerifiedImage
                        src={venue.image}
                        alt={`${venue.name} at Westgate Las Vegas Resort & Casino`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      {venue.rating && (
                        <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/45 bg-[#09090B]/95 px-3 py-1 font-mono text-xs font-semibold text-[#E8CA68] backdrop-blur-sm">
                          {venue.rating}
                        </span>
                      )}
                      {venue.priceLevel && (
                        <span className="absolute top-3 right-3 rounded-md border border-white/15 bg-[#09090B]/95 px-2.5 py-1 font-mono text-xs font-semibold text-[#FAF7F2]">
                          {venue.priceLevel}
                        </span>
                      )}
                    </div>

                    <div className="p-6">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                        {venue.category} · {venue.cuisine}
                      </span>

                      <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                        {venue.name}
                      </h2>

                      {venue.accolade && (
                        <p className="mt-1 text-sm font-semibold text-[#E8CA68]">
                          {venue.accolade}
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#DDD7CB]">
                        {venue.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/15 bg-[#0D0D11] px-6 py-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#DDD7CB] sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#D4AF37]" />
                        {venue.hours}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#D4AF37]" />
                        {venue.location}
                      </span>
                    </div>

                    <div className="pt-1">
                      <a
                        href={venue.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#E8CA68] uppercase hover:underline sm:text-sm"
                      >
                        <span>View Official Menu &amp; Details</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Dining Specials & Catering Callout */}
          <div className="mt-14 rounded-2xl border border-[#D4AF37]/35 bg-[#111116] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase sm:text-sm">
                  Happy Hours, Banquet Catering &amp; Room Service
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-bold text-[#FAF7F2]">
                  Planning a Group Dinner or Convention Reception?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#DDD7CB] sm:text-base">
                  Signature fine dining restaurants open at 5:00 PM (Benihana opens at 4:45 PM),
                  while Viva Coffee &amp; Espresso operates 24 hours daily. Call the resort desk at{' '}
                  {BUSINESS_INFO.phone.display} or visit the official Westgate Dining portal for
                  live reservations and catering menus.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.links.officialDining}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
                >
                  <span>Official Dining Portal</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS_INFO.phone.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-mono text-sm font-semibold text-[#FAF7F2] tabular-nums transition hover:border-[#D4AF37]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{BUSINESS_INFO.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
