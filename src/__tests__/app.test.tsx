import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { BookingModal } from '../components/BookingModal'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { ACCOMMODATIONS, BUSINESS_INFO, DINING_VENUES, GALLERY_PHOTOS, VERIFIED_FAQS } from '../data/resortData'
import { AccommodationsPage } from '../pages/AccommodationsPage'
import { AmenitiesPage } from '../pages/AmenitiesPage'
import { CasinoEntertainmentPage } from '../pages/CasinoEntertainmentPage'
import { ContactPage } from '../pages/ContactPage'
import { DiningPage } from '../pages/DiningPage'
import { FaqPage } from '../pages/FaqPage'
import { GalleryPage } from '../pages/GalleryPage'
import { HomePage } from '../pages/HomePage'

beforeAll(() => {
  // Mock IntersectionObserver for motion whileInView in jsdom
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: MockIntersectionObserver,
  })
})

afterEach(() => {
  cleanup()
})

describe('Westgate Las Vegas Resort & Casino — Verified Website QA Suite', () => {
  it('verifies single-source-of-truth business identity & contact constraints', () => {
    expect(BUSINESS_INFO.name).toBe('Westgate Las Vegas Resort & Casino')
    expect(BUSINESS_INFO.address.full).toBe('3000 Paradise Rd, Las Vegas, NV 89109')
    expect(BUSINESS_INFO.phone.href).toBe('tel:+17027325111')
    expect(BUSINESS_INFO.rating).toBe(4.1)
    expect(BUSINESS_INFO.reviewCount).toBe(30699)
    expect(ACCOMMODATIONS.length).toBe(7)
    expect(DINING_VENUES.length).toBe(12)
    expect(GALLERY_PHOTOS.length).toBe(21)
    expect(VERIFIED_FAQS.length).toBe(10)
  })

  it('renders Homepage with verified identity, phone CTA, and triggers booking modal callback', () => {
    let openedWithRoom: string | undefined
    render(
      <MemoryRouter>
        <Navbar onOpenBooking={(id) => { openedWithRoom = id || 'general' }} />
        <HomePage onOpenBooking={(id) => { openedWithRoom = id || 'general' }} />
        <Footer onOpenBooking={() => { openedWithRoom = 'footer' }} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Westgate Las Vegas')
    expect(screen.getAllByText(/30,699/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/KERIFEM DIGITAL VENTURES/).length).toBeGreaterThan(0)

    const reserveBtn = screen.getByRole('button', { name: /Configure Dates & Rates/i })
    fireEvent.click(reserveBtn)
    expect(openedWithRoom).toBe('luxe-king-room')
  })

  it('renders BookingModal with frontend-only transparency notice and valid official reservation URL', () => {
    render(<BookingModal isOpen={true} onClose={() => {}} initialRoomId="verona-sky-villa" />)
    expect(screen.getByText(/Plan Your Stay at Westgate Las Vegas/i)).toBeTruthy()
    expect(screen.getByText(/no payment or personal data is collected here/i)).toBeTruthy()

    const officialLink = screen.getByRole('link', { name: /Continue to Official Booking/i })
    expect(officialLink.getAttribute('href')).toContain('https://book.westgateresorts.com/?hotel=67577')
  })

  it('filters and sorts AccommodationsPage accurately across all 7 verified tiers', () => {
    render(
      <MemoryRouter>
        <AccommodationsPage onOpenBooking={() => {}} />
      </MemoryRouter>,
    )

    expect(screen.getAllByText('Verona Sky Villa & Specialty Suites').length).toBeGreaterThan(0)

    const suitesTab = screen.getByRole('tab', { name: 'Suites' })
    fireEvent.click(suitesTab)
    expect(screen.getAllByText('Studio Suite').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Family Suite').length).toBeGreaterThan(0)
  })

  it('renders CasinoEntertainmentPage and filters live shows by category', () => {
    render(
      <MemoryRouter>
        <CasinoEntertainmentPage />
      </MemoryRouter>,
    )

    expect(screen.getByText(/The Westgate SuperBook® Experience/i)).toBeTruthy()
    expect(screen.getByText('Manilow: Las Vegas')).toBeTruthy()

    const magicFilter = screen.getByRole('button', { name: 'Magic & Illusion' })
    fireEvent.click(magicFilter)
    expect(screen.getByText('The Magic of Jen Kramer')).toBeTruthy()
  })

  it('searches and filters DiningPage venues cleanly', () => {
    render(
      <MemoryRouter>
        <DiningPage />
      </MemoryRouter>,
    )

    expect(screen.getByText('Edge Steakhouse')).toBeTruthy()
    expect(screen.getByText('Benihana')).toBeTruthy()

    const searchInput = screen.getByLabelText(/Search restaurants and bars/i)
    fireEvent.change(searchInput, { target: { value: 'Starbucks' } })
    expect(screen.getByText('Viva Coffee & Espresso')).toBeTruthy()
  })

  it('updates Group & Convention Brief locally on AmenitiesPage', () => {
    render(
      <MemoryRouter>
        <AmenitiesPage />
      </MemoryRouter>,
    )

    expect(screen.getByText(/Serenity Spa & Salon by Westgate/i)).toBeTruthy()
    const groupInput = screen.getByPlaceholderText(/Pacific Tech Summit/i)
    fireEvent.change(groupInput, { target: { value: 'Nevada MedTech Expo' } })
    expect(screen.getByText(/Event \/ Group Name: Nevada MedTech Expo/)).toBeTruthy()
  })

  it('filters GalleryPage photos and opens accessible Lightbox viewer', () => {
    render(
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>,
    )

    const inspectButtons = screen.getAllByRole('button', { name: /Open full view:/i })
    expect(inspectButtons.length).toBe(21)

    fireEvent.click(inspectButtons[0])
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  it('filters and toggles verified FAQs on FaqPage', () => {
    render(
      <MemoryRouter>
        <FaqPage />
      </MemoryRouter>,
    )

    const search = screen.getByLabelText(/Search verified frequently asked questions/i)
    fireEvent.change(search, { target: { value: 'Monorail' } })
    expect(
      screen.getByText(/Does the resort have onsite Las Vegas Monorail and Vegas Loop stations\?/i),
    ).toBeTruthy()
  })

  it('switches arrival modes on ContactPage and contains zero unverified email or WhatsApp links', () => {
    const { container } = render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('button', { name: /Vegas Loop Station/i }))
    expect(screen.getByText(/Onsite EV Tunnel Link/i)).toBeTruthy()

    const anchors = Array.from(container.querySelectorAll('a'))
    for (const a of anchors) {
      const href = a.getAttribute('href') || ''
      expect(href.startsWith('mailto:')).toBe(false)
      expect(href.includes('wa.me')).toBe(false)
      expect(href.includes('whatsapp')).toBe(false)
    }
  })
})
