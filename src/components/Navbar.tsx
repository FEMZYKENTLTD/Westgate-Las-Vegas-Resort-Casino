import {
  Calendar,
  ExternalLink,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Star,
  Train,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BUSINESS_INFO } from '../data/resortData'

interface NavbarProps {
  onOpenBooking: (roomId?: string) => void
}

const NAV_ITEMS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/accommodations', label: 'Accommodations' },
  { to: '/casino-entertainment', label: 'Casino & Shows' },
  { to: '/dining', label: 'Dining' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Location & Directions' },
]

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Top Verified Utility Bar */}
      <div className="hidden border-b border-white/15 bg-[#141923] text-xs text-[#F3F4F6] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_INFO.links.googleMapsListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:underline"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E8C56B]" />
              <span>{BUSINESS_INFO.address.full}</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
            <span className="text-white/30">|</span>
            <a
              href={BUSINESS_INFO.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F4D98C] transition hover:text-white"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Get Turn-by-Turn Directions</span>
            </a>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#E5E7EB]">
              <Train className="h-3.5 w-3.5 text-[#E8C56B]" />
              <span>Onsite Monorail &amp; Vegas Loop</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-white tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#E8C56B] text-[#E8C56B]" />
              <span className="font-bold">4.1</span>
              <span className="text-[#E5E7EB]">(30,699 Google Reviews) · 4-Star Hotel</span>
            </span>
            <span className="text-white/30">|</span>
            <a
              href={BUSINESS_INFO.phone.href}
              className="inline-flex items-center gap-1.5 font-bold text-[#F4D98C] tabular-nums transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{BUSINESS_INFO.phone.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`border-b bg-white transition-shadow duration-200 ${
          scrolled ? 'border-[#D8D2C5] shadow-md' : 'border-[#E5E0D5]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand Crest */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="Westgate Las Vegas Resort & Casino Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#141923] transition group-hover:bg-[#232B3A]">
              <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
                <path d="M20 4L25 14H15L20 4Z" fill="#E8C56B" />
                <path d="M11 8L15.5 16H8.5L11 8Z" fill="#D4AF37" />
                <path d="M29 8L31.5 16H24.5L29 8Z" fill="#D4AF37" />
                <path
                  d="M7 19H11L14.5 31L18.5 20.5H21.5L25.5 31L29 19H33L27.5 35H24L20 25L16 35H12.5L7 19Z"
                  fill="#FFFFFF"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-lg font-bold tracking-[0.04em] text-[#111318] uppercase sm:text-xl">
                Westgate Las Vegas
              </span>
              <span className="mt-0.5 block text-xs font-bold tracking-[0.08em] text-[#7A560C] uppercase">
                Resort &amp; Casino
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex xl:items-center xl:gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative rounded-md px-3 py-2 text-sm transition ${
                    isActive
                      ? 'bg-[#F7F5F0] font-bold text-[#111318]'
                      : 'font-semibold text-[#252932] hover:bg-[#F7F5F0] hover:text-[#111318]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-3 bottom-0.5 h-[2px] bg-[#7A560C]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href={BUSINESS_INFO.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get turn-by-turn directions to Westgate Las Vegas"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#CFC8BB] bg-white text-[#111318] transition hover:border-[#141923] lg:hidden"
            >
              <Navigation className="h-4 w-4" />
            </a>

            <a
              href={BUSINESS_INFO.phone.href}
              aria-label={`Call front desk ${BUSINESS_INFO.phone.display}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#CFC8BB] bg-white text-[#111318] transition hover:border-[#141923] lg:hidden"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-4 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:px-5 sm:text-sm"
            >
              <Calendar className="h-4 w-4 text-[#E8C56B]" />
              <span>Reserve Stay</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#CFC8BB] bg-white text-[#111318] transition hover:border-[#141923] xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#CFC8BB] bg-[#F7F5F0] shadow-lg xl:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-5 sm:px-6" aria-label="Mobile navigation">
            <div className="grid gap-1.5 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-md px-4 py-3 text-base transition ${
                      isActive
                        ? 'border border-[#141923] bg-white font-bold text-[#111318]'
                        : 'font-semibold text-[#252932] hover:bg-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="mt-5 grid gap-3 border-t border-[#D8D2C5] pt-5 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.phone.href}
                className="flex items-center justify-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-sm font-bold text-[#111318] hover:border-[#141923]"
              >
                <Phone className="h-4 w-4 text-[#7A560C]" />
                <span>Call {BUSINESS_INFO.phone.display}</span>
              </a>
              <a
                href={BUSINESS_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-sm font-bold text-[#111318] hover:border-[#141923]"
              >
                <Navigation className="h-4 w-4 text-[#7A560C]" />
                <span>Directions · 3000 Paradise Rd</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
