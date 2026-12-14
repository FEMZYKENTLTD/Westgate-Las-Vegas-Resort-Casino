import { Suspense, lazy, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { BookingModal } from './components/BookingModal'
import { Footer } from './components/Footer'
import { MobileQuickDock } from './components/MobileQuickDock'
import { Navbar } from './components/Navbar'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'

const AccommodationsPage = lazy(() =>
  import('./pages/AccommodationsPage').then((m) => ({ default: m.AccommodationsPage })),
)
const CasinoEntertainmentPage = lazy(() =>
  import('./pages/CasinoEntertainmentPage').then((m) => ({ default: m.CasinoEntertainmentPage })),
)
const DiningPage = lazy(() =>
  import('./pages/DiningPage').then((m) => ({ default: m.DiningPage })),
)
const AmenitiesPage = lazy(() =>
  import('./pages/AmenitiesPage').then((m) => ({ default: m.AmenitiesPage })),
)
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
)
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })))
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)

function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F7F5F0] px-4 py-20 text-center">
      <p className="text-xs font-bold tracking-[0.14em] text-[#7A560C] uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-[#111318] sm:text-5xl">
        Return to Westgate Las Vegas
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-[#252932]">
        The page you requested could not be found. Explore our verified resort overview,
        accommodations, casino, or directions hub below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-md bg-[#141923] px-5 py-3 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A]"
        >
          Resort Overview
        </Link>
        <Link
          to="/contact"
          className="rounded-md border border-[#141923]/30 bg-white px-5 py-3 text-sm font-semibold text-[#111318] transition hover:border-[#141923]"
        >
          Location &amp; Directions
        </Link>
      </div>
    </section>
  )
}

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingRoomId, setBookingRoomId] = useState<string | undefined>(undefined)

  const handleOpenBooking = (roomId?: string) => {
    setBookingRoomId(roomId)
    setBookingOpen(true)
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#141923] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="flex min-h-screen flex-col bg-white text-[#111318]">
        <Navbar onOpenBooking={handleOpenBooking} />

        <main id="main-content" className="flex-1">
          <Suspense
            fallback={
              <div className="flex min-h-[55vh] items-center justify-center bg-[#F7F5F0]">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#141923] border-t-transparent" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
              <Route
                path="/accommodations"
                element={<AccommodationsPage onOpenBooking={handleOpenBooking} />}
              />
              <Route path="/casino-entertainment" element={<CasinoEntertainmentPage />} />
              <Route path="/dining" element={<DiningPage />} />
              <Route path="/amenities" element={<AmenitiesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer onOpenBooking={() => handleOpenBooking()} />

        <MobileQuickDock onOpenBooking={() => handleOpenBooking()} />

        <BookingModal
          key={bookingRoomId || 'default-booking'}
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialRoomId={bookingRoomId}
        />
      </div>
    </BrowserRouter>
  )
}

export default App
