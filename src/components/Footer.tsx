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
    <footer className="border-t border-[#D4AF37]/30 bg-[#060608] pb-20 text-[#FAF7F2] lg:pb-0">
      {/* Pre-Footer Marquee CTA Strip */}
      <div className="border-b border-white/15 bg-[#111116]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
              3000 Paradise Rd · Adjacent to LVCC · One Block from the Strip
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
              Legendary. Vegas. Fun. - Ready When You Are.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-bold tracking-wide text-[#09090B] uppercase transition hover:bg-[#E8CA68]"
            >
              Check Official Rates
            </button>
            <a
              href={BUSINESS_INFO.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#09090B] px-5 py-3 text-sm font-semibold text-[#E8CA68] transition hover:bg-[#D4AF37]/15"
            >
              <Navigation className="h-4 w-4 text-[#D4AF37]" />
              <span>Get Directions</span>
            </a>
            <a
              href={BUSINESS_INFO.phone.href}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#09090B] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:border-[#D4AF37] hover:text-[#E8CA68]"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" />
              <span className="tabular-nums">{BUSINESS_INFO.phone.display}</span>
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
              <p className="font-serif text-2xl font-bold tracking-[0.06em] text-[#FAF7F2] uppercase">
                Westgate Las Vegas
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#E8CA68] uppercase">
                Resort &amp; Casino · {BUSINESS_INFO.formerName}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#DDD7CB]">
              {BUSINESS_INFO.summaryDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#FAF7F2]">
                <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                <span className="font-mono font-semibold tabular-nums">4.1 / 5</span>
                <span className="text-[#DDD7CB]">· 30,699 Google Reviews</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#FAF7F2]">
                <span className="font-mono font-semibold text-[#E8CA68] tabular-nums">4.2 / 5</span>
                <span className="text-[#DDD7CB]">· 11,237 Tripadvisor</span>
              </div>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-[#E8CA68] uppercase">
              Resort Guide
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DDD7CB]">
              <li>
                <Link to="/" className="transition hover:text-[#FAF7F2]">
                  Resort Overview
                </Link>
              </li>
              <li>
                <Link to="/accommodations" className="transition hover:text-[#FAF7F2]">
                  Rooms &amp; Sky Villas
                </Link>
              </li>
              <li>
                <Link to="/casino-entertainment" className="transition hover:text-[#FAF7F2]">
                  Casino, SuperBook® &amp; Shows
                </Link>
              </li>
              <li>
                <Link to="/dining" className="transition hover:text-[#FAF7F2]">
                  13 Restaurants &amp; Bars
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="transition hover:text-[#FAF7F2]">
                  Serenity Spa, Pool &amp; Meetings
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-[#FAF7F2]">
                  Verified Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition hover:text-[#FAF7F2]">
                  Policies &amp; Guest FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#FAF7F2]">
                  Location &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified External Destinations */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-[#E8CA68] uppercase">
              Verified Official Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DDD7CB]">
              <li>
                <a
                  href={BUSINESS_INFO.links.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FAF7F2]"
                >
                  <span>Official Westgate Las Vegas Site</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.officialBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FAF7F2]"
                >
                  <span>Official Room Reservations</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.googleMapsListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FAF7F2]"
                >
                  <span>Google Maps Verified Listing</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FAF7F2]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Google Maps Turn-by-Turn</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.appleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FAF7F2]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Apple Maps Turn-by-Turn</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.links.resortMapPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FAF7F2]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Official Property Map (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Address & Hours */}
          <div className="lg:col-span-3 space-y-3.5 text-sm text-[#DDD7CB]">
            <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-[#E8CA68] uppercase">
              Location &amp; Front Desk
            </h3>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="font-medium text-[#FAF7F2]">{BUSINESS_INFO.address.full}</p>
                <p className="mt-0.5 font-mono text-xs text-[#C8C1B4]">
                  Plus Code: {BUSINESS_INFO.address.plusCode}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
              <a
                href={BUSINESS_INFO.phone.href}
                className="font-mono font-semibold text-[#FAF7F2] tabular-nums transition hover:text-[#E8CA68]"
              >
                {BUSINESS_INFO.phone.display}
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="font-medium text-[#FAF7F2]">24-Hour Front Desk &amp; Casino</p>
                <p className="mt-0.5 text-sm text-[#DDD7CB]">
                  Check-in {BUSINESS_INFO.policies.checkIn} · Check-out{' '}
                  {BUSINESS_INFO.policies.checkOut}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Train className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <p className="text-sm text-[#DDD7CB]">
                Onsite Las Vegas Monorail Station &amp; Vegas Loop Westgate Station
              </p>
            </div>
          </div>
        </div>

        {/* KERIFEM DIGITAL VENTURES Mandatory Proposal Disclosure */}
        <div className="mt-12 rounded-xl border border-[#D4AF37]/30 bg-[#111116]/95 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div className="text-sm leading-relaxed text-[#DDD7CB]">
                <p className="font-semibold tracking-wide text-[#FAF7F2] uppercase">
                  Independent Commercial Website Proposal - KERIFEM DIGITAL VENTURES
                </p>
                <p className="mt-1.5">
                  This website is an independent proposed digital experience designed and engineered
                  by <span className="font-semibold text-[#E8CA68]">KERIFEM DIGITAL VENTURES</span>{' '}
                  using strictly verified public listing information for{' '}
                  <span className="font-medium text-[#FAF7F2]">
                    Westgate Las Vegas Resort &amp; Casino
                  </span>
                  . It has not yet been commissioned, endorsed, or approved by Westgate Resorts,
                  Ltd. All trademarks and property names belong to their respective owners.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#C8C1B4] sm:flex-row sm:text-sm">
          <p>
            Proposed Digital Solution by{' '}
            <strong className="text-[#FAF7F2]">KERIFEM DIGITAL VENTURES</strong> · Verified Source:
            Google Maps &amp; Westgate Las Vegas
          </p>
          <p className="font-mono text-xs tabular-nums sm:text-sm">
            {BUSINESS_INFO.coordinates.display} · Must be 21+ to gamble. Please play responsibly.
          </p>
        </div>
      </div>
    </footer>
  )
}
