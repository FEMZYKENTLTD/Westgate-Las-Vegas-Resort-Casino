import {
  Clock,
  Compass,
  ExternalLink,
  FileText,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  Star,
  Train,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/resortData'

interface FooterProps {
  onOpenBooking: () => void
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="border-t border-[#D8D2C5] bg-[#141923] pb-20 text-white lg:pb-0">
      {/* Pre-Footer Reservation & Directions Strip */}
      <div className="border-b border-white/15 bg-[#1B2230]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[#F4D98C] uppercase">
              3000 Paradise Rd · Adjacent to LVCC · One Block from the Strip
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold !text-white sm:text-4xl">
              Legendary. Vegas. Fun. - Plan Your Visit Today.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded-md bg-[#E8C56B] px-6 py-3 text-sm font-bold tracking-wide text-[#111318] uppercase transition hover:bg-[#F4D98C]"
            >
              Check Official Rates
            </button>
            <a
              href={BUSINESS_INFO.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Navigation className="h-4 w-4 text-[#F4D98C]" />
              <span>Get Directions</span>
            </a>
            <a
              href={BUSINESS_INFO.phone.href}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white tabular-nums transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#F4D98C]" />
              <span>{BUSINESS_INFO.phone.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Verified Resort Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-2xl font-bold tracking-[0.03em] text-white uppercase">
                Westgate Las Vegas
              </p>
              <p className="mt-0.5 text-xs font-bold tracking-[0.1em] text-[#F4D98C] uppercase">
                Resort &amp; Casino · {BUSINESS_INFO.formerName}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#E5E7EB]">
              {BUSINESS_INFO.summaryDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white">
                <Star className="h-3.5 w-3.5 fill-[#E8C56B] text-[#E8C56B]" />
                <span className="font-bold tabular-nums">4.1 / 5</span>
                <span className="text-[#E5E7EB]">· 30,699 Google Reviews</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white">
                <span className="font-bold text-[#F4D98C] tabular-nums">4.2 / 5</span>
                <span className="text-[#E5E7EB]">· 11,237 Tripadvisor</span>
              </div>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-bold tracking-[0.12em] !text-[#F4D98C] uppercase">
              Resort Guide
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5E7EB]">
              <li>
                <Link to="/" className="transition hover:text-white hover:underline">
                  Resort Overview
                </Link>
              </li>
              <li>
                <Link to="/accommodations" className="transition hover:text-white hover:underline">
                  Rooms &amp; Sky Villas
                </Link>
              </li>
              <li>
                <Link
                  to="/casino-entertainment"
                  className="transition hover:text-white hover:underline"
                >
                  Casino, SuperBook® &amp; Shows
                </Link>
              </li>
              <li>
                <Link to="/dining" className="transition hover:text-white hover:underline">
                  13 Restaurants &amp; Bars
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="transition hover:text-white hover:underline">
                  Serenity Spa, Pool &amp; Meetings
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-white hover:underline">
                  Verified Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition hover:text-white hover:underline">
                  Policies &amp; Guest FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white hover:underline">
                  Location &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified External Destinations */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold tracking-[0.12em] !text-[#F4D98C] uppercase">
              Verified Official Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5E7EB]">
              <li>
                <a
                  href={BUSINESS_INFO.links.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                >
                  <span>Official Westgate Las Vegas Site</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#E8C56B]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.officialBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                >
                  <span>Official Room Reservations</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#E8C56B]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.googleMapsListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                >
                  <span>Google Maps Verified Listing</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#E8C56B]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#E8C56B]" />
                  <span>Google Maps Turn-by-Turn</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.appleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                >
                  <Compass className="h-3.5 w-3.5 text-[#E8C56B]" />
                  <span>Apple Maps Turn-by-Turn</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.resortMapPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white hover:underline"
                >
                  <FileText className="h-3.5 w-3.5 text-[#E8C56B]" />
                  <span>Official Property Map (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Address & Hours */}
          <div className="lg:col-span-3 space-y-3.5 text-sm text-[#E5E7EB]">
            <h3 className="font-sans text-xs font-bold tracking-[0.12em] !text-[#F4D98C] uppercase">
              Location &amp; Front Desk
            </h3>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C56B]" />
              <div>
                <p className="font-semibold text-white">{BUSINESS_INFO.address.full}</p>
                <p className="mt-0.5 text-xs text-[#D1D5DB]">
                  Plus Code: {BUSINESS_INFO.address.plusCode}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#E8C56B]" />
              <a
                href={BUSINESS_INFO.phone.href}
                className="font-bold text-white tabular-nums transition hover:text-[#F4D98C]"
              >
                {BUSINESS_INFO.phone.display}
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C56B]" />
              <div>
                <p className="font-semibold text-white">24-Hour Front Desk &amp; Casino</p>
                <p className="mt-0.5 text-sm text-[#E5E7EB]">
                  Check-in {BUSINESS_INFO.policies.checkIn} · Check-out{' '}
                  {BUSINESS_INFO.policies.checkOut}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Train className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C56B]" />
              <p className="text-sm text-[#E5E7EB]">
                Onsite Las Vegas Monorail Station &amp; Vegas Loop Westgate Station
              </p>
            </div>
          </div>
        </div>

        {/* KERIFEM DIGITAL VENTURES Mandatory Proposal Disclosure */}
        <div className="mt-12 rounded-lg border border-white/20 bg-[#1B2230] p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#E8C56B]" />
            <div className="text-sm leading-relaxed text-[#E5E7EB]">
              <p className="font-bold tracking-wide text-white uppercase">
                Independent Commercial Website Proposal - KERIFEM DIGITAL VENTURES
              </p>
              <p className="mt-1.5">
                This website is an independent proposed digital experience designed and engineered
                by <span className="font-bold text-[#F4D98C]">KERIFEM DIGITAL VENTURES</span> using
                strictly verified public listing information for{' '}
                <span className="font-semibold text-white">
                  Westgate Las Vegas Resort &amp; Casino
                </span>
                . It has not yet been commissioned, endorsed, or approved by Westgate Resorts, Ltd.
                All trademarks and property names belong to their respective owners.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#D1D5DB] sm:flex-row sm:text-sm">
          <p>
            Proposed Digital Solution by{' '}
            <strong className="text-white">KERIFEM DIGITAL VENTURES</strong> · Verified Source:
            Google Maps &amp; Westgate Las Vegas
          </p>
          <p className="text-xs tabular-nums sm:text-sm">
            {BUSINESS_INFO.coordinates.display} · Must be 21+ to gamble. Please play responsibly.
          </p>
        </div>
      </div>
    </footer>
  )
}
