import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Westgate Las Vegas Resort & Casino | 3000 Paradise Rd, Las Vegas, NV',
  '/accommodations': 'Rooms, Suites & Sky Villas | Westgate Las Vegas Resort & Casino',
  '/casino-entertainment': 'Casino, SuperBook® & Live Entertainment | Westgate Las Vegas',
  '/dining': 'Restaurants, Fine Dining & Bars | Westgate Las Vegas Resort & Casino',
  '/amenities': 'Serenity Spa, Pool, Conventions & Amenities | Westgate Las Vegas',
  '/gallery': 'Resort Photo Gallery | Westgate Las Vegas Resort & Casino',
  '/faq': 'Verified Guest FAQs & Policies | Westgate Las Vegas Resort & Casino',
  '/contact': 'Location, Monorail, Directions & Contact | Westgate Las Vegas',
}

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const title =
      ROUTE_TITLES[pathname] ||
      'Westgate Las Vegas Resort & Casino | 3000 Paradise Rd, Las Vegas, NV'
    document.title = title
  }, [pathname])

  return null
}
