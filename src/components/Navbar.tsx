import { AnimatePresence, motion } from 'motion/react'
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
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)))
      }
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
    <header className="sticky top-0 z-40 w-full">
      {/* Scroll Progress Champagne Hairline */}
      <div className="h-[2px] w-full bg-[#09090B]">
        <div
          className="h-full bg-gradient-to-r from-[#B89228] via-[#D4AF37] to-[#E8CA68] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Verified Utility Bar */}
      <div className="hidden border-b border-white/15 bg-[#050507] text-xs text-[#DDD7CB] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_INFO.links.googleMapsListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#EDE8DD] transition hover:text-[#E8CA68]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{BUSINESS_INFO.address.full}</span>
              <ExternalLink className="h-3 w-3 text-[#C8C1B4]" />
            </a>
            <span className="text-white/30">|</span>
            <a
              href={BUSINESS_INFO.links.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#E8CA68] transition hover:text-[#FAF7F2]"
            >
              <Navigation className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Get Turn-by-Turn Directions</span>
            </a>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#DDD7CB]">
              <Train className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Onsite Monorail &amp; Vegas Loop</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[#FAF7F2] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="font-semibold">4.1</span>
              <span className="text-[#DDD7CB]">(30,699 Google Reviews) · 4-Star Hotel</span>
            </span>
            <span className="text-white/30">|</span>
            <a
              href={BUSINESS_INFO.phone.href}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#E8CA68] tabular-nums transition hover:text-[#FAF7F2]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{BUSINESS_INFO.phone.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#D4AF37]/35 bg-[#09090B]/97 shadow-2xl backdrop-blur-md'
            : 'border-white/15 bg-[#09090B]/94 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand Crest */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3"
            aria-label="Westgate Las Vegas Resort & Casino Home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/55 bg-[#111116] transition group-hover:border-[#E8CA68]">
              <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
                <path d="M20 4L25 14H15L20 4Z" fill="#E8CA68" />
                <path d="M11 8L15.5 16H8.5L11 8Z" fill="#D4AF37" />
                <path d="M29 8L31.5 16H24.5L29 8Z" fill="#D4AF37" />
                <path
                  d="M7 19H11L14.5 31L18.5 20.5H21.5L25.5 31L29 19H33L27.5 35H24L20 25L16 35H12.5L7 19Z"
                  fill="#FAF7F2"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-lg font-bold tracking-[0.08em] text-[#FAF7F2] uppercase sm:text-xl">
                Westgate
              </span>
              <span className="mt-0.5 block font-mono text-xs font-semibold tracking-[0.12em] text-[#E8CA68] uppercase">
                Las Vegas Resort &amp; Casino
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
                  `relative rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'font-semibold text-[#E8CA68]'
                      : 'text-[#EDE8DD] hover:bg-white/[0.06] hover:text-[#FAF7F2]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-[#D4AF37]"
                      />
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#E8CA68] transition hover:border-[#D4AF37] lg:hidden"
            >
              <Navigation className="h-4 w-4" />
            </a>

            <a
              href={BUSINESS_INFO.phone.href}
              aria-label={`Call front desk ${BUSINESS_INFO.phone.display}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#E8CA68] transition hover:border-[#D4AF37] lg:hidden"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:px-5 sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              <span>Reserve Stay</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#FAF7F2] transition hover:border-[#D4AF37] xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-[#D4AF37]/35 bg-[#111116] xl:hidden"
          >
            <nav className="mx-auto max-w-7xl px-4 py-5 sm:px-6" aria-label="Mobile navigation">
              <div className="grid gap-1.5 sm:grid-cols-2">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition ${
                        isActive
                          ? 'border border-[#D4AF37]/45 bg-[#D4AF37]/15 font-semibold text-[#E8CA68]'
                          : 'text-[#FAF7F2] hover:bg-white/[0.06]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="mt-5 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phone.href}
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#09090B] px-4 py-3 text-sm font-semibold text-[#FAF7F2] hover:border-[#D4AF37]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>Call {BUSINESS_INFO.phone.display}</span>
                </a>
                <a
                  href={BUSINESS_INFO.links.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#09090B] px-4 py-3 text-sm font-semibold text-[#FAF7F2] hover:border-[#D4AF37]"
                >
                  <Navigation className="h-4 w-4 text-[#D4AF37]" />
                  <span>Directions · 3000 Paradise Rd</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
