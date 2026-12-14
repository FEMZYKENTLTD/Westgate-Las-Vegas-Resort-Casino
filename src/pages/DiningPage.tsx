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
      {/* Clean Split Header */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#7A560C] uppercase sm:text-sm">
              <UtensilsCrossed className="h-4 w-4" />
              <span>13 Restaurants · 6 Bars · 24-Hour Coffeehouse</span>
            </div>
            <h1 className="mt-3.5 font-serif text-4xl leading-[1.14] font-bold text-[#111318] sm:text-5xl">
              Culinary Craftsmanship From Prime Steak to Tableside Hibachi
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#252932] sm:text-lg">
              Whether celebrating over dry-aged cuts at Edge Steakhouse, gathering around the
              hibachi table at Benihana, savoring Tuscan pasta at Fresco Italiano, or grabbing
              24-hour Starbucks™ espresso at Viva Coffee, every craving is met inside the resort.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#CFC8BB] bg-white shadow-sm">
              <div className="aspect-[16/10] w-full">
                <VerifiedImage
                  src="dining-edge-steakhouse.jpg"
                  alt="Edge Steakhouse prime steak presentation at Westgate Las Vegas"
                  priority
                />
              </div>
              <p className="border-t border-[#E5E0D5] px-4 py-2.5 text-xs font-semibold text-[#252932]">
                Edge Steakhouse - 4.7 ★ (1,341 Google Reviews) signature fine dining
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-[68px] z-30 border-b border-[#D8D2C5] bg-white/98 backdrop-blur-sm">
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
                  className={`rounded-md px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    activeTab === tab
                      ? 'bg-[#141923] text-white'
                      : 'border border-[#CFC8BB] bg-[#F7F5F0] text-[#111318] hover:border-[#141923]'
                  }`}
                >
                  {tab} <span className="ml-1 text-xs opacity-90 tabular-nums">({count})</span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#454B57]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search steak, sushi, pizza, coffee..."
              aria-label="Search restaurants and bars"
              className="w-full rounded-md border border-[#CFC8BB] bg-white py-2.5 pr-3.5 pl-10 text-sm font-medium text-[#111318] placeholder:text-[#454B57] focus:border-[#141923] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Venues Grid (100% Illustrated, Zero Covered Thumbnails) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filteredVenues.length === 0 ? (
            <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-12 text-center">
              <p className="font-serif text-2xl font-bold text-[#111318]">
                No matching dining venues found
              </p>
              <p className="mt-2 text-base text-[#252932]">
                Try clearing your search or switching back to “All” categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('All')
                  setQuery('')
                }}
                className="mt-5 rounded-md bg-[#141923] px-5 py-2.5 text-sm font-bold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredVenues.map((venue) => (
                <article
                  key={venue.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm transition hover:border-[#141923]/50"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E0D5] bg-[#EFECE4]">
                      <VerifiedImage
                        src={venue.image}
                        alt={`${venue.name} at Westgate Las Vegas Resort & Casino`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <span className="tracking-wide text-[#7A560C] uppercase">
                          {venue.category} · {venue.cuisine}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {venue.rating && (
                            <span className="rounded-md bg-[#F7F5F0] px-2 py-0.5 text-[#111318] tabular-nums">
                              {venue.rating}
                            </span>
                          )}
                          {venue.priceLevel && (
                            <span className="rounded-md border border-[#D8D2C5] bg-white px-2 py-0.5 text-[#111318]">
                              {venue.priceLevel}
                            </span>
                          )}
                        </div>
                      </div>

                      <h2 className="mt-2 font-serif text-2xl font-bold text-[#111318]">
                        {venue.name}
                      </h2>

                      {venue.accolade && (
                        <p className="mt-1 text-sm font-bold text-[#7A560C]">{venue.accolade}</p>
                      )}

                      <p className="mt-2.5 text-sm leading-relaxed text-[#252932]">
                        {venue.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#E5E0D5] bg-[#F7F5F0] px-6 py-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#252932] sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-[#7A560C]" />
                        {venue.hours}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#7A560C]" />
                        {venue.location}
                      </span>
                    </div>

                    <div className="pt-1">
                      <a
                        href={venue.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#141923] uppercase hover:underline sm:text-sm"
                      >
                        <span>View Official Menu &amp; Details</span>
                        <ExternalLink className="h-4 w-4 text-[#7A560C]" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Dining Specials & Catering Callout */}
          <div className="mt-14 rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                  Happy Hours, Banquet Catering &amp; Room Service
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-bold text-[#111318]">
                  Planning a Group Dinner or Convention Reception?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#252932] sm:text-base">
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
                  className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                >
                  <span>Official Dining Portal</span>
                  <ExternalLink className="h-4 w-4 text-[#E8C56B]" />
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
          </div>
        </div>
      </section>
    </div>
  )
}
