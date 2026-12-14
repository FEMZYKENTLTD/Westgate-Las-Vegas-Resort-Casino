import fs from 'node:fs'
import path from 'node:path'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { BookingModal } from '../components/BookingModal'
import { Footer } from '../components/Footer'
import { MobileQuickDock } from '../components/MobileQuickDock'
import { Navbar } from '../components/Navbar'
import {
  ACCOMMODATIONS,
  BUSINESS_INFO,
  DINING_VENUES,
  ENTERTAINMENT_LINEUP,
  GALLERY_PHOTOS,
  VERIFIED_FAQS,
  buildAppleMapsDirectionsUrl,
  buildGoogleDirectionsUrl,
} from '../data/resortData'
import { AccommodationsPage } from '../pages/AccommodationsPage'
import { AmenitiesPage } from '../pages/AmenitiesPage'
import { CasinoEntertainmentPage } from '../pages/CasinoEntertainmentPage'
import { ContactPage } from '../pages/ContactPage'
import { DiningPage } from '../pages/DiningPage'
import { FaqPage } from '../pages/FaqPage'
import { GalleryPage } from '../pages/GalleryPage'
import { HomePage } from '../pages/HomePage'

beforeAll(() => {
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

describe('Westgate Las Vegas Resort & Casino - Comprehensive Multi-Layer QA Suite', () => {
  it('enforces short hyphen (-) typography with zero long dashes across source, HTML, and docs', () => {
    const rootDir = process.cwd()
    const filesToCheck: string[] = [
      path.join(rootDir, 'index.html'),
      path.join(rootDir, 'README.md'),
    ]

    const collectFiles = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          collectFiles(full)
        } else if (/\.(tsx?|css|html|svg|xml|txt)$/.test(entry.name)) {
          filesToCheck.push(full)
        }
      }
    }
    collectFiles(path.join(rootDir, 'src'))
    collectFiles(path.join(rootDir, 'public'))

    const emChar = String.fromCharCode(0x2014)
    const enChar = String.fromCharCode(0x2013)
    const mdashEntity = ['&m', 'dash;'].join('')
    const ndashEntity = ['&n', 'dash;'].join('')
    const numEmEntity = ['&#82', '12;'].join('')
    const numEnEntity = ['&#82', '11;'].join('')
    const longDashPattern = new RegExp(
      `[${emChar}${enChar}]|${mdashEntity}|${ndashEntity}|${numEmEntity}|${numEnEntity}`,
    )
    for (const filePath of filesToCheck) {
      const content = fs.readFileSync(filePath, 'utf8')
      expect(
        longDashPattern.test(content),
        `Found long dash in ${path.relative(rootDir, filePath)}`,
      ).toBe(false)
    }
  })

  it('enforces human-crafted daylight hospitality typography, forbids font-mono/JetBrains Mono, forbids ghost photo overlays, and forbids sub-12px text classes', () => {
    const srcDir = path.resolve(process.cwd(), 'src')
    const uiFiles: string[] = []
    const walkUi = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === '__tests__') continue
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) walkUi(full)
        else if (entry.name.endsWith('.tsx')) uiFiles.push(full)
      }
    }
    walkUi(srcDir)

    const forbiddenTinySize = new RegExp('text-\\[(?:8|9|9\\.5|10|11)px\\]')
    const forbiddenFontMono = /\bfont-mono\b|JetBrains Mono/
    const forbiddenGhostOverlay = /\bopacity-35\b|\bhero-text-shadow\b/

    for (const filePath of uiFiles) {
      const content = fs.readFileSync(filePath, 'utf8')
      const rel = path.relative(process.cwd(), filePath)
      expect(forbiddenTinySize.test(content), `Sub-12px text class found in ${rel}`).toBe(false)
      expect(forbiddenFontMono.test(content), `font-mono coding font found in ${rel}`).toBe(false)
      expect(
        forbiddenGhostOverlay.test(content),
        `Ghost photo overlay or hero-text-shadow found in ${rel}`,
      ).toBe(false)
    }

    const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8')
    expect(indexHtml.includes('JetBrains+Mono')).toBe(false)
  })

  it('verifies single-source-of-truth business identity & contact constraints', () => {
    expect(BUSINESS_INFO.name).toBe('Westgate Las Vegas Resort & Casino')
    expect(BUSINESS_INFO.address.full).toBe('3000 Paradise Rd, Las Vegas, NV 89109')
    expect(BUSINESS_INFO.phone.href).toBe('tel:+17027325111')
    expect(BUSINESS_INFO.rating).toBe(4.1)
    expect(BUSINESS_INFO.reviewCount).toBe(30699)
    expect(ACCOMMODATIONS.length).toBe(8)
    expect(DINING_VENUES.length).toBe(14)
    expect(ENTERTAINMENT_LINEUP.length).toBe(6)
    expect(GALLERY_PHOTOS.length).toBe(40)
    expect(VERIFIED_FAQS.length).toBe(10)
  })

  it('guarantees every single room, dining, show, and gallery image exists on disk and room tiers have unique photos', () => {
    const imagesDir = path.resolve(process.cwd(), 'public/images')

    // Every room tier must have a unique primary image
    const primaryRoomImages = ACCOMMODATIONS.map((r) => r.image)
    expect(new Set(primaryRoomImages).size).toBe(ACCOMMODATIONS.length)

    const allReferencedFiles = new Set<string>([
      ...ACCOMMODATIONS.flatMap((r) => [r.image, ...r.galleryImages]),
      ...DINING_VENUES.map((d) => d.image),
      ...ENTERTAINMENT_LINEUP.map((e) => e.image),
      ...GALLERY_PHOTOS.map((g) => g.src),
      'hero-exterior-monorail.jpg',
      'exterior-night-aerial.jpg',
      'transit-monorail-station.webp',
      'amenity-conference-center.jpg',
      'amenity-boardroom.jpg',
    ])

    for (const filename of allReferencedFiles) {
      const fullPath = path.join(imagesDir, filename)
      expect(fs.existsSync(fullPath), `Missing image file: ${filename}`).toBe(true)
      const stat = fs.statSync(fullPath)
      expect(stat.size, `Image ${filename} appears empty or corrupt`).toBeGreaterThan(10_000)
    }
  })

  it('builds deterministic Google Maps and Apple Maps turn-by-turn URLs across origins and modes', () => {
    const gpsGoogle = buildGoogleDirectionsUrl('', 'driving')
    expect(gpsGoogle).toContain('https://www.google.com/maps/dir/?api=1')
    expect(gpsGoogle).toContain('3000+Paradise+Rd')
    expect(gpsGoogle).not.toContain('origin=')

    const lvccWalkGoogle = buildGoogleDirectionsUrl('Las Vegas Convention Center', 'walking')
    expect(lvccWalkGoogle).toContain('origin=Las+Vegas+Convention+Center')
    expect(lvccWalkGoogle).toContain('travelmode=walking')

    const transitApple = buildAppleMapsDirectionsUrl('Fashion Show Las Vegas', 'transit')
    expect(transitApple).toContain('https://maps.apple.com/?')
    expect(transitApple).toContain('saddr=Fashion+Show+Las+Vegas')
    expect(transitApple).toContain('dirflg=r')
  })

  it('renders Homepage with verified identity, rating ledger, mobile quick dock, and booking handoff', () => {
    let openedWithRoom: string | undefined
    render(
      <MemoryRouter>
        <Navbar
          onOpenBooking={(id) => {
            openedWithRoom = id || 'general'
          }}
        />
        <HomePage
          onOpenBooking={(id) => {
            openedWithRoom = id || 'general'
          }}
        />
        <Footer
          onOpenBooking={() => {
            openedWithRoom = 'footer'
          }}
        />
        <MobileQuickDock
          onOpenBooking={() => {
            openedWithRoom = 'mobile-dock'
          }}
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Westgate Las Vegas')
    expect(screen.getAllByText(/30,699/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/11,237/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/KERIFEM DIGITAL VENTURES/).length).toBeGreaterThan(0)

    // Verify unobstructed interactive Home thumbnail strip switches hero showcase cleanly
    const thumbGroup = screen.getByRole('group', { name: /Featured resort photo thumbnails/i })
    expect(thumbGroup).toBeTruthy()
    const superbookThumb = screen.getByRole('button', { name: /SuperBook® Wall/i })
    fireEvent.click(superbookThumb)
    expect(
      screen.getByText(/Panoramic HD video wall inside the World’s Largest Race & Sports SuperBook®/i),
    ).toBeTruthy()

    const reserveBtn = screen.getByRole('button', { name: /Configure Dates & Rates/i })
    fireEvent.click(reserveBtn)
    expect(openedWithRoom).toBe('luxe-king-room')
  })

  it('renders BookingModal with frontend-only transparency notice and valid official reservation URL', () => {
    render(<BookingModal isOpen={true} onClose={() => {}} initialRoomId="verona-sky-villa" />)
    expect(screen.getByText(/Plan Your Stay at Westgate Las Vegas/i)).toBeTruthy()
    expect(screen.getByText(/no payment or personal data is collected here/i)).toBeTruthy()

    const officialLink = screen.getByRole('link', { name: /Continue to Official Booking/i })
    expect(officialLink.getAttribute('href')).toContain(
      'https://book.westgateresorts.com/?hotel=67577',
    )
  })

  it('filters AccommodationsPage and opens Architectural Suite Dossier Modal with multi-photo gallery', () => {
    let reservedRoomId = ''
    render(
      <MemoryRouter>
        <AccommodationsPage
          onOpenBooking={(id) => {
            reservedRoomId = id || ''
          }}
        />
      </MemoryRouter>,
    )

    expect(screen.getAllByText('Verona Sky Villa').length).toBeGreaterThan(0)

    const dossierBtns = screen.getAllByRole('button', { name: /Inspect Suite Dossier/i })
    expect(dossierBtns.length).toBe(8)
    fireEvent.click(dossierBtns[0])

    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(screen.getByText(/Architectural Suite Dossier/i)).toBeTruthy()

    const modalReserveBtn = screen
      .getAllByRole('button', { name: /Check Official Rates/i })
      .at(-1)!
    fireEvent.click(modalReserveBtn)
    expect(reservedRoomId).toBe('luxe-king-room')
  })

  it('renders CasinoEntertainmentPage with verified show images and filters by category', () => {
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

  it('searches and filters all 14 illustrated DiningPage venues cleanly', () => {
    render(
      <MemoryRouter>
        <DiningPage />
      </MemoryRouter>,
    )

    expect(screen.getByText('Edge Steakhouse')).toBeTruthy()
    expect(screen.getByText('Rikki Tiki Sushi')).toBeTruthy()

    const searchInput = screen.getByLabelText(/Search restaurants and bars/i)
    fireEvent.change(searchInput, { target: { value: 'Starbucks' } })
    expect(screen.getByText('Viva Coffee & Espresso')).toBeTruthy()
  })

  it('switches Wayfinder zones and updates Group Brief locally on AmenitiesPage', () => {
    render(
      <MemoryRouter>
        <AmenitiesPage />
      </MemoryRouter>,
    )

    expect(screen.getByText(/Serenity Spa & Salon by Westgate/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /North Tower, Convention Center/i }))
    expect(screen.getByText(/Onsite Las Vegas Monorail Station/i)).toBeTruthy()

    const groupInput = screen.getByPlaceholderText(/Pacific Tech Summit/i)
    fireEvent.change(groupInput, { target: { value: 'Nevada MedTech Expo' } })
    expect(screen.getByText(/Event \/ Group Name: Nevada MedTech Expo/)).toBeTruthy()
  })

  it('filters 40 GalleryPage photos and opens accessible Lightbox viewer', () => {
    render(
      <MemoryRouter>
        <GalleryPage />
      </MemoryRouter>,
    )

    const inspectButtons = screen.getAllByRole('button', { name: /Open full view:/i })
    expect(inspectButtons.length).toBe(40)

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
      screen.getByText(
        /Does the resort have onsite Las Vegas Monorail and Vegas Loop stations\?/i,
      ),
    ).toBeTruthy()
  })

  it('renders live Google Map iframe, toggles Corridor Schematic, updates dynamic route URLs, and enforces zero unverified contact links on ContactPage', () => {
    const { container } = render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    )

    // Verify embedded Google Map iframe is present and valid
    const iframe = container.querySelector('iframe')
    expect(iframe).toBeTruthy()
    expect(iframe?.getAttribute('src')).toContain('maps.google.com/maps?q=Westgate+Las+Vegas')
    expect(iframe?.getAttribute('src')).toContain('output=embed')

    // Switch to Interactive Corridor Schematic SVG
    const schematicTab = screen.getByRole('tab', { name: /Transit & Corridor Schematic/i })
    fireEvent.click(schematicTab)
    expect(screen.getByText(/PARADISE RD CORRIDOR/i)).toBeTruthy()

    // Enter custom origin and switch to Walk mode -> verify Google & Apple Maps launch hrefs update
    const customInput = screen.getByLabelText(/Or Enter Custom Starting Address/i)
    fireEvent.change(customInput, { target: { value: 'Bellagio Las Vegas' } })
    fireEvent.click(screen.getByRole('button', { name: 'Walk' }))

    const googleLaunch = screen.getByRole('link', { name: /Open in Google Maps/i })
    expect(googleLaunch.getAttribute('href')).toContain('origin=Bellagio+Las+Vegas')
    expect(googleLaunch.getAttribute('href')).toContain('travelmode=walking')

    const appleLaunch = screen.getByRole('link', { name: /Open in Apple Maps/i })
    expect(appleLaunch.getAttribute('href')).toContain('saddr=Bellagio+Las+Vegas')
    expect(appleLaunch.getAttribute('href')).toContain('dirflg=w')

    // Switch onsite transit mode tabs
    fireEvent.click(screen.getByRole('button', { name: /Vegas Loop Station/i }))
    expect(screen.getAllByText(/Onsite EV Tunnel Link/i).length).toBeGreaterThan(0)

    // Strict zero-invented-contact enforcement
    const anchors = Array.from(container.querySelectorAll('a'))
    for (const a of anchors) {
      const href = a.getAttribute('href') || ''
      expect(href.startsWith('mailto:')).toBe(false)
      expect(href.includes('wa.me')).toBe(false)
      expect(href.includes('whatsapp')).toBe(false)
    }
  })
})
