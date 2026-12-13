export const assetUrl = (filename: string): string => {
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}images/${filename}`
}

export type TravelModeOption = 'driving' | 'walking' | 'transit'

export const DESTINATION_QUERY =
  'Westgate Las Vegas Resort & Casino, 3000 Paradise Rd, Las Vegas, NV 89109'

export function buildGoogleDirectionsUrl(
  origin?: string,
  travelMode: TravelModeOption = 'driving',
): string {
  const params = new URLSearchParams({
    api: '1',
    destination: DESTINATION_QUERY,
    travelmode: travelMode,
  })
  const trimmed = origin?.trim()
  if (trimmed) {
    params.set('origin', trimmed)
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`
}

export function buildAppleMapsDirectionsUrl(
  origin?: string,
  travelMode: TravelModeOption = 'driving',
): string {
  const dirFlag = travelMode === 'walking' ? 'w' : travelMode === 'transit' ? 'r' : 'd'
  const params = new URLSearchParams({
    daddr: '3000 Paradise Rd, Las Vegas, NV 89109',
    dirflg: dirFlag,
  })
  const trimmed = origin?.trim()
  if (trimmed) {
    params.set('saddr', trimmed)
  }
  return `https://maps.apple.com/?${params.toString()}`
}

export const BUSINESS_INFO = {
  name: 'Westgate Las Vegas Resort & Casino',
  formerName: 'Formerly the Las Vegas Hilton',
  tagline: 'Legendary. Vegas. Fun.',
  category: '4-Star Resort Hotel & Casino',
  rating: 4.1,
  reviewCount: 30699,
  tripadvisorRating: 4.2,
  tripadvisorReviews: 11237,
  address: {
    street: '3000 Paradise Rd',
    city: 'Las Vegas',
    state: 'NV',
    zip: '89109',
    country: 'United States',
    full: '3000 Paradise Rd, Las Vegas, NV 89109',
    plusCode: '4RPX+64 Las Vegas, Nevada',
  },
  coordinates: {
    lat: 36.1355819,
    lng: -115.1521936,
    display: '36.1356° N, 115.1522° W',
  },
  phone: {
    display: '(702) 732-5111',
    href: 'tel:+17027325111',
    raw: '+17027325111',
  },
  links: {
    googleMapsListing: 'https://maps.app.goo.gl/M1eaUP1kziGvjjEG9',
    googleMapsDirections: buildGoogleDirectionsUrl('', 'driving'),
    appleMapsDirections: buildAppleMapsDirectionsUrl('', 'driving'),
    googleMapsEmbed:
      'https://maps.google.com/maps?q=Westgate+Las+Vegas+Resort+%26+Casino,+3000+Paradise+Rd,+Las+Vegas,+NV+89109&hl=en&z=16&output=embed',
    officialWebsite:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/',
    officialBooking:
      'https://book.westgateresorts.com/?hotel=67577&dest=las-vegas&Chain=19007',
    officialAccommodations:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/accommodations/',
    officialDining:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/',
    officialCasino:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/casino/',
    officialSuperBook:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/casino/race-sports-book/',
    officialRewards:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/vegas-rewards-programs/',
    officialCasinoCredit:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/casino-credit/',
    officialSpa:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/amenities/spa/',
    officialMeetings:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/groups-meetings/',
    officialSpecials:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/specials/',
    resortMapPdf: 'https://webmedia.westgateresorts.com/documents/getDocument?id=17267',
  },
  policies: {
    checkIn: '3:00 PM',
    checkOut: '11:00 AM',
    minCheckInAge: 18,
    frontDesk: '24-Hour Front Desk & 24-Hour Security',
    deposit: '$50 credit card charge per day',
    resortFee: '$49.99 USD + tax per night',
    rollawayBed: '$30 per night',
    petPolicy: 'Dog-friendly / Pet-friendly (conditions and fees may apply)',
    smokingPolicy: 'Smoke-free guestrooms',
    wifi: 'Paid Wi-Fi / High-speed Internet access (fees may apply)',
    parking:
      'Daily Self Parking (paid, fee varies) · RV/Bus/Truck parking available · Complimentary EV Charging Stations in North Parking Garage (first come, first served)',
  },
  spokenLanguages: [
    'English',
    'Spanish',
    'Chinese',
    'Danish',
    'Tagalog',
    'French',
    'German',
    'Italian',
    'Japanese',
    'Korean',
  ],
  summaryDescription:
    'Opposite and adjacent to the Las Vegas Convention Center, this modern 4-star casino resort hotel on the Las Vegas Monorail and Vegas Loop route sits just one block from the world-famous Las Vegas Strip and 3.5 miles from Harry Reid International Airport (formerly McCarran International Airport).',
} as const

export interface DirectionOriginPreset {
  id: string
  label: string
  shortLabel: string
  originQuery: string
  recommendedMode: TravelModeOption
  verifiedDistance: string
  verifiedNote: string
}

export const VERIFIED_DIRECTION_ORIGINS: DirectionOriginPreset[] = [
  {
    id: 'live-gps',
    label: 'My Current Location (Device GPS)',
    shortLabel: 'My Location',
    originQuery: '',
    recommendedMode: 'driving',
    verifiedDistance: 'Live Turn-by-Turn',
    verifiedNote:
      'Uses your device’s real-time GPS location in Google Maps or Apple Maps to calculate live traffic & arrival.',
  },
  {
    id: 'las-airport',
    label: 'Harry Reid Intl. Airport (LAS)',
    shortLabel: 'LAS Airport',
    originQuery: 'Harry Reid International Airport, Las Vegas, NV',
    recommendedMode: 'driving',
    verifiedDistance: '3.5 Miles · ~9-Min Drive',
    verifiedNote:
      'Direct northbound corridor up Paradise Rd straight to 3000 Paradise Rd. Airport shuttle & limo/town car service also available.',
  },
  {
    id: 'lvcc',
    label: 'Las Vegas Convention Center (LVCC)',
    shortLabel: 'LVCC Halls',
    originQuery: 'Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109',
    recommendedMode: 'walking',
    verifiedDistance: 'Adjacent · 7-Min Walk',
    verifiedNote:
      'Directly opposite the resort property - walk in 7 minutes or ride the onsite Vegas Loop EV station directly to LVCC.',
  },
  {
    id: 'las-vegas-strip',
    label: 'Las Vegas Strip · Fashion Show Mall',
    shortLabel: 'The Strip',
    originQuery: 'Fashion Show Las Vegas, 3200 Las Vegas Blvd S, Las Vegas, NV 89109',
    recommendedMode: 'driving',
    verifiedDistance: '1 Block · ~3-Min Drive',
    verifiedNote:
      'Just one block east of Las Vegas Blvd, or board the onsite Las Vegas Monorail Station for direct Strip rail access.',
  },
  {
    id: 'fremont-downtown',
    label: 'Fremont Street · Downtown Las Vegas',
    shortLabel: 'Fremont St',
    originQuery: 'Fremont Street Experience, Las Vegas, NV',
    recommendedMode: 'driving',
    verifiedDistance: '~12-Min Drive',
    verifiedNote:
      'Fast north-south connection linking Paradise Rd to Historic Downtown Las Vegas and Fremont Street.',
  },
]

export const VERIFIED_RATINGS_LEDGER = [
  {
    venue: 'Westgate Las Vegas Resort & Casino',
    source: 'Google Maps Verified Listing',
    score: '4.1 / 5',
    reviews: '30,699 Reviews',
    highlight: '4-Star Hotel · Adjacent to LVCC & Monorail',
  },
  {
    venue: 'Westgate Las Vegas Resort & Casino',
    source: 'Tripadvisor Verified Aggregate',
    score: '4.2 / 5',
    reviews: '11,237 Reviews',
    highlight: 'Cross-platform verified guest score on listing',
  },
  {
    venue: 'Chapel of Crystals - Las Vegas',
    source: 'Google Maps Onsite Venue',
    score: '4.8 ★',
    reviews: '1,317 Reviews',
    highlight: 'Floor 1 Wedding Chapel · Opens 10:00 AM',
  },
  {
    venue: 'Edge Steakhouse',
    source: 'Google Maps Onsite Dining',
    score: '4.5 ★',
    reviews: '757 Reviews',
    highlight: 'Rated #1 Restaurant in Las Vegas on TripAdvisor',
  },
  {
    venue: 'Benihana Las Vegas',
    source: 'Google Maps Onsite Dining',
    score: '4.3 ★',
    reviews: '1,752 Reviews',
    highlight: 'World-famous tableside teppanyaki · Opens 4:45 PM',
  },
  {
    venue: 'Fresco Italiano',
    source: 'Google Maps Onsite Dining',
    score: '4.1 ★',
    reviews: '755 Reviews',
    highlight: 'Handcrafted Tuscan Italian · Opens 5:00 PM',
  },
] as const

export interface AccommodationItem {
  id: string
  name: string
  category: 'Guestrooms' | 'Suites' | 'Villas & Sky Villas'
  sqFt: string
  sqFtNum: number
  sleeps: string
  bedding: string
  image: string
  galleryImages: string[]
  badge?: string
  description: string
  highlights: string[]
  kitchenette: string
  virtualTourUrl?: string
  bookingUrl: string
}

export const ACCOMMODATIONS: AccommodationItem[] = [
  {
    id: 'luxe-king-room',
    name: 'Luxe King Room',
    category: 'Guestrooms',
    sqFt: '400 sq ft',
    sqFtNum: 400,
    sleeps: 'Up to 2 Guests',
    bedding: '1 King Bed',
    image: 'luxe-king-room.jpg',
    galleryImages: ['luxe-king-room.jpg', 'hero-exterior-monorail.jpg'],
    badge: 'Newly Renovated',
    description:
      'Newly renovated guestrooms combining contemporary Las Vegas glamour with generous 400 sq. ft. proportions, custom sapphire-and-ivory accents, dedicated work desk, and blackout drapes.',
    highlights: [
      '400 sq. ft. non-smoking layout',
      '60" LED Flat-Screen TV & Wi-Fi access',
      'Dedicated work desk & ergonomic chair',
      'In-room safe, iron & hairdryer',
      'ADA hearing-impaired guest room kit available',
    ],
    kitchenette: 'Mini Refrigerator',
    virtualTourUrl: 'https://kuula.co/post/7YvJs',
    bookingUrl: BUSINESS_INFO.links.officialBooking,
  },
  {
    id: 'signature-double-double',
    name: 'Signature Double Double / King Room',
    category: 'Guestrooms',
    sqFt: '400 sq ft',
    sqFtNum: 400,
    sleeps: 'Up to 4 Guests',
    bedding: '2 Double Beds (or 1 King option)',
    image: 'signature-room-view.jpg',
    galleryImages: ['signature-room-view.jpg', 'room-signature-stripview.webp'],
    badge: 'Strip or Country Club Views',
    description:
      'Centrally positioned within the resort with sweeping views overlooking the Las Vegas Strip or Las Vegas Country Club, finished with imported Florentine Carrara marble floors and extensive crown molding.',
    highlights: [
      'Simmons Beautyrest Chadfield Recharge Signature mattresses',
      'Imported Florentine Carrara marble entry & bath finishes',
      '60" LED Flat-Screen TV & Cat 5 / Wi-Fi access',
      'Lit makeup mirror, oversized vanity & tub/shower combination',
      'Lavish blackout drapery',
    ],
    kitchenette: 'Mini Refrigerator',
    virtualTourUrl: 'https://my.matterport.com/show/?m=xsz2Ton2voV',
    bookingUrl: BUSINESS_INFO.links.officialBooking,
  },
  {
    id: 'wildcard-room',
    name: 'Westgate Wildcard Room',
    category: 'Guestrooms',
    sqFt: '400 sq ft',
    sqFtNum: 400,
    sleeps: 'Up to 2-4 Guests',
    bedding: '1 King or 2 Double Beds (Assigned at Check-In)',
    image: 'room-signature-stripview.webp',
    galleryImages: ['room-signature-stripview.webp', 'signature-room-view.jpg'],
    badge: 'Best Value Rate',
    description:
      'Designed for spontaneous Vegas stays - room configuration is assigned at check-in, delivering full 400 sq. ft. Westgate comfort with walk-in shower and charging nightstands at an exceptional rate.',
    highlights: [
      'Room type assigned upon arrival at Front Desk',
      '60-inch LED TV & accent sitting chair',
      'Private bathroom with separate vanity & walk-in shower',
      'Nightstands with integrated charging ports',
      'Work desk, in-room safe & free local calls',
    ],
    kitchenette: 'Mini Refrigerator',
    bookingUrl: BUSINESS_INFO.links.officialBooking,
  },
  {
    id: 'studio-suite',
    name: 'Studio Suite',
    category: 'Suites',
    sqFt: '400 sq ft',
    sqFtNum: 400,
    sleeps: 'Up to 2 Guests',
    bedding: '1 King Bed',
    image: 'studio-suite-jetted.jpg',
    galleryImages: ['studio-suite-jetted.jpg', 'specialty-suite-strip-view.jpg'],
    badge: 'Classic Gold & Black Décor',
    description:
      'Tailored for discerning leisure and convention travelers alike, featuring classic gold-and-black Las Vegas styling, a wet bar, rain head shower system, and Strip or Country Club views.',
    highlights: [
      'Classic gold and black architectural palette',
      '60" LED Smart TV',
      'Luxury bath with rain head shower system',
      'Views of the Las Vegas Strip or Las Vegas Country Club',
      'Shower seat & ADA hearing-impaired kit available',
    ],
    kitchenette: 'Wet Bar with Microwave & Mini Refrigerator',
    virtualTourUrl: 'https://my.matterport.com/show/?m=iBGsp6rjLgw',
    bookingUrl: BUSINESS_INFO.links.officialBooking,
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    category: 'Suites',
    sqFt: '700 sq ft',
    sqFtNum: 700,
    sleeps: 'Up to 8 Guests',
    bedding: '1 King Bed + Bunk Set (3 Double Beds) + Sofa',
    image: 'room-family-suite.jpg',
    galleryImages: ['room-family-suite.jpg', 'amenity-chucks-arcade.jpg'],
    badge: 'Sleeps up to 8 · In-Suite Arcade',
    description:
      'An expansive 700 sq. ft. multi-generational retreat accommodating up to eight guests with two private rain-shower bathrooms, kitchen pantry counter, Pac-Man table arcade, and video game console.',
    highlights: [
      'Two full private bathrooms with rain head shower systems',
      'In-suite table arcade & video game console',
      '60" LED Smart TV, lounge seating & writing desk',
      'Original vibrant artwork & blackout curtains',
      'Non-smoking climate-controlled layout',
    ],
    kitchenette: 'Kitchen Pantry with Sink, Microwave, Coffee/Tea Maker & Mini Fridge',
    bookingUrl: BUSINESS_INFO.links.officialBooking,
  },
  {
    id: 'one-bedroom-villa',
    name: 'One-Bedroom & Two-Bedroom Villas',
    category: 'Villas & Sky Villas',
    sqFt: '900+ sq ft',
    sqFtNum: 900,
    sleeps: 'Up to 4-6 Guests',
    bedding: '1 King Bed + Queen Sleeper Sofa (2-Bed Option Available)',
    image: 'one-bedroom-villa-living.jpg',
    galleryImages: ['one-bedroom-villa-living.jpg', 'studio-suite-jetted.jpg'],
    badge: 'Jetted Tub & Separate Parlor',
    description:
      'A 900 sq. ft. residential-scale villa with separate living room, kitchen/dining area, dual Smart TVs, rain head shower system, and a signature two-person jetted tub.',
    highlights: [
      'Separate Living Room & Kitchen/Dining Room',
      'Two 60" LED Smart TVs',
      'Two-person jetted tub + rain head shower system',
      'Views of the Las Vegas Strip or Country Club fairway',
      'Two-Bedroom Villa configuration also available with Matterport tour',
    ],
    kitchenette: 'Separate Kitchen & Dining Area',
    virtualTourUrl: 'https://my.matterport.com/show/?m=5M24pcHiMb5',
    bookingUrl: BUSINESS_INFO.links.officialBooking,
  },
  {
    id: 'specialty-sky-suites',
    name: 'Elvis Presley Villa & Specialty High Roller Suites',
    category: 'Villas & Sky Villas',
    sqFt: 'Custom Multi-Room Suites',
    sqFtNum: 3200,
    sleeps: 'Private VIP & Group Entertaining',
    bedding: 'Bespoke Luxury Suites & Penthouse Terraces',
    image: 'sky-villa-elvis.jpg',
    galleryImages: [
      'sky-villa-elvis.jpg',
      'sky-villa-elvis-foyer.jpg',
      'specialty-suite-strip-view.jpg',
    ],
    badge: 'Historic Penthouse Collection',
    description:
      'Celebrate Las Vegas showbusiness history in Westgate’s famed Specialty Suites and Sky Villas, honoring the legendary residency heritage of the former Las Vegas Hilton with classical colonnades, sunken fireplace tubs, and private Strip terraces.',
    highlights: [
      'Archway gallery colonnades & curated archival Elvis Presley tributes',
      'Sunken marble soaking tub beside an in-suite fireplace',
      'Panoramic private balcony views of the glittering Las Vegas skyline',
      'Includes themed High Roller, Hospitality & Penthouse suites',
      'Dedicated VIP concierge & catering coordination',
    ],
    kitchenette: 'Private Entertaining Bar & Hospitality Pantry',
    bookingUrl:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/accommodations/specialty-suites-sky-villas/',
  },
  {
    id: 'verona-sky-villa',
    name: 'Verona Sky Villa',
    category: 'Villas & Sky Villas',
    sqFt: '15,400 sq ft',
    sqFtNum: 15400,
    sleeps: 'Palatial Private Hosting',
    bedding: 'Three-Bedroom Palatial Sky Villa Estate',
    image: 'verona-sky-villa-salon.jpg',
    galleryImages: [
      'verona-sky-villa-salon.jpg',
      'verona-sky-villa-bath.jpg',
      'specialty-suite-strip-view.jpg',
    ],
    badge: 'Crown Jewel · 15,400 sq ft',
    description:
      'Experience Las Vegas from the summit in one of the largest hotel suites in the world - the 15,400 sq. ft. Verona Sky Villa featuring imported Italian marble, hand-painted fresco ceilings, crystal chandeliers, private pool, full bar, and media room.',
    highlights: [
      '15,400 sq. ft. palatial Verona Sky Villa residence',
      'Private sky-high pool & sweeping Las Vegas Strip vistas',
      'Hand-crafted Italian marble, grand salon & crystal chandeliers',
      'Full private entertaining bar & dedicated media room',
      'Featured in film, music & international VIP stays',
    ],
    kitchenette: 'Full Entertaining Bar & Butler Kitchen',
    bookingUrl:
      'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/accommodations/specialty-suites-sky-villas/',
  },
]

export interface DiningVenue {
  id: string
  name: string
  category: 'Fine Dining' | 'Lounges & Bars' | 'Casual & 24-Hour'
  cuisine: string
  rating?: string
  priceLevel?: string
  hours: string
  location: string
  image: string
  accolade?: string
  description: string
  url: string
}

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'edge-steakhouse',
    name: 'Edge Steakhouse',
    category: 'Fine Dining',
    cuisine: 'Prime American Steakhouse',
    rating: '4.5 ★ (757 Google reviews)',
    priceLevel: '$$-$$$',
    hours: 'Opens 5:00 PM (Fine Dining)',
    location: 'Floor 1 · Resort Promenade',
    image: 'dining-edge-steakhouse.jpg',
    accolade: 'Rated #1 Restaurant in Las Vegas on TripAdvisor',
    description:
      'An acclaimed American steakhouse blending dry-aged and prime cuts with specialty appetizers, artisanal sides, and a curated cellar in an intimate contemporary dining room.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/edge-steakhouse/',
  },
  {
    id: 'benihana',
    name: 'Benihana',
    category: 'Fine Dining',
    cuisine: 'Exhibition Japanese Teppanyaki',
    rating: '4.3 ★ (1,752 Google reviews)',
    priceLevel: '$$$',
    hours: 'Opens 4:45 PM',
    location: 'Floor 1 · Japanese Garden Wing',
    image: 'dining-benihana-chef.webp',
    accolade: 'World-Famous Tableside Hibachi',
    description:
      'World-famous exhibition-style Japanese teppanyaki served amid tranquil gardens and water features, with master chefs preparing steak, lobster, chicken, and vegetables tableside.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/benihana/',
  },
  {
    id: 'fresco-italiano',
    name: 'Fresco Italiano',
    category: 'Fine Dining',
    cuisine: 'Tuscan-Inspired Italian',
    rating: '4.1 ★ (755 Google reviews)',
    priceLevel: '$$',
    hours: 'Opens 5:00 PM',
    location: 'Floor 1 · Main Concourse',
    image: 'dining-fresco-pasta.jpg',
    accolade: 'Handcrafted Pasta, Risotto & Wood-Roasted Classics',
    description:
      'Savory selections of prime meats, coastal seafood, house-made pasta, and slow-simmered sauces served in a warm Tuscan-inspired dining room.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/fresco-italiano/',
  },
  {
    id: 'rikki-tiki-sushi',
    name: 'Rikki Tiki Sushi',
    category: 'Fine Dining',
    cuisine: 'Authentic Japanese Sushi',
    hours: 'Opens 5:00 PM',
    location: 'Japanese Garden & Koi Pond Setting',
    image: 'dining-rikki-tiki.jpg',
    accolade: 'Koi Pond & Lush Garden Ambience',
    description:
      'Fresh, authentic Japanese nigiri, sashimi, and specialty dragon and tempura rolls set beside lush indoor gardens and the tranquil sound of cascading water in the Koi pond.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/sushi/',
  },
  {
    id: 'silk-road-asian-bistro',
    name: 'Silk Road Asian Bistro',
    category: 'Fine Dining',
    cuisine: 'Pan-Asian Noodle & Wok Bistro',
    hours: 'Opens 5:00 PM',
    location: 'Floor 1 · Asian Culinary Wing',
    image: 'dining-benihana-hibachi.jpg',
    accolade: 'Authentic Chinese, Vietnamese & Japanese Wok Specialties',
    description:
      'Intimate Asian bistro serving authentic regional wok dishes, rich slow-simmered broths, handmade noodles, and traditional delicacies.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/silk-road-asian/',
  },
  {
    id: 'velvet-bar',
    name: 'Velvet Bar',
    category: 'Lounges & Bars',
    cuisine: 'Craft Cocktails & Lounge',
    hours: 'Evening Lounge Service',
    location: 'Main Resort Level',
    image: 'dining-velvet-bar.jpg',
    accolade: "Inspired by Kirk Kerkorian's Royal Vision",
    description:
      'Timeless cocktail lounge where classic Las Vegas heritage and modern luxury converge for handcrafted martinis, reserve spirits, and pre-theater pours.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/velvet-bar/',
  },
  {
    id: 'international-bar',
    name: 'The International Bar (IBAR)',
    category: 'Lounges & Bars',
    cuisine: 'Cocktails & Free Live Entertainment',
    hours: 'Daily · Live Acts & DJs',
    location: 'Adjacent to Casino Floor',
    image: 'dining-ibar.jpg',
    accolade: 'Complimentary Live Music & Tribute Acts',
    description:
      'High-energy cocktail lounge steps from the casino floor featuring live local bands, tribute performers, video poker bar tops, and Las Vegas DJs with no cover charge.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/international-bar/',
  },
  {
    id: 'superbook-bar',
    name: 'Westgate SuperBook® Bar',
    category: 'Lounges & Bars',
    cuisine: 'Sports Lounge & Drafts',
    hours: 'Game-Day & Daily Service',
    location: 'Inside Race & Sports SuperBook®',
    image: 'superbook-video-wall.jpg',
    accolade: 'Panoramic Front-Row Sports Viewing',
    description:
      'Front-row bar seating, bar-top gaming, and cold pours right beneath the iconic 220-foot panoramic video wall inside the World’s Largest Race & Sports Book.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/superbook-bar/',
  },
  {
    id: 'pool-bar-grill',
    name: 'Pool Bar & Grill',
    category: 'Lounges & Bars',
    cuisine: 'Poolside Cocktails & Grill Favorites',
    hours: 'Daytime Pool Deck Hours',
    location: 'Outdoor Pool & Cabana Deck',
    image: 'pool-deck-loungers.jpg',
    accolade: 'Cabana & Sun-Shelf Beverage Service',
    description:
      'Refreshing frozen cocktails, chilled beers, and grilled poolside fare served steps from your lounger, hot tub, or private cabana.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/pool-grill-bar/',
  },
  {
    id: 'sids-cafe',
    name: "Sid's Cafe",
    category: 'Casual & 24-Hour',
    cuisine: 'American Cafe & Breakfast Classics',
    hours: 'Breakfast, Lunch & Main Plates',
    location: 'Floor 1 · Resort Concourse',
    image: 'dining-sids-cafe.jpg',
    accolade: 'Signature Monkey Bread, Steak & Eggs & Burgers',
    description:
      'Diverse, crowd-pleasing menu spanning Eggs Benedict, Steak & Eggs, warm Monkey Bread, crisp salads, signature burgers, club sandwiches, and house desserts.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/sids-cafe/',
  },
  {
    id: 'viva-coffee',
    name: 'Viva Coffee & Espresso',
    category: 'Casual & 24-Hour',
    cuisine: '24-Hour Coffeehouse & Bakery',
    hours: 'Open 24 Hours Daily',
    location: 'Floor 1 · Main Promenade',
    image: 'dining-viva-coffee.jpg',
    accolade: 'We Proudly Serve Starbucks™ Coffee',
    description:
      'Open 24 hours a day, 7 days a week for handcrafted Starbucks™ espresso drinks, fresh morning pastries, artisan grab-and-go sandwiches, crisp salads, and ice cream.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/viva-coffee/',
  },
  {
    id: 'drafts-sports-express',
    name: 'Drafts Sports Bar & Grill Express',
    category: 'Casual & 24-Hour',
    cuisine: 'Gourmet Burgers, Wings & Draft Beer',
    hours: 'Daily Game-Time & Late Bite Hours',
    location: 'SuperBook® Concourse',
    image: 'dining-drafts-express.jpg',
    accolade: 'Steps from the SuperBook® Wagering Windows',
    description:
      'Hand-smashed burgers, crispy wings, loaded fries, and ice-cold draft beers overlooking the SuperBook® odds boards and live sports screens.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/drafts-sports-bar-and-grill-express/',
  },
  {
    id: 'cordovano-joes-pizza',
    name: "Cordovano Joe's Authentic New York Style Pizza",
    category: 'Casual & 24-Hour',
    cuisine: 'Hand-Tossed NY Pizza & Slices',
    hours: 'Daily & Late-Night Slices',
    location: 'Resort Concourse & Room Delivery',
    image: 'dining-cordovano-pizza.jpg',
    accolade: 'Oven-Baked Whole Pies & Giant NY Slices',
    description:
      'Piping-hot authentic New York-style hand-tossed pizzas topped with zesty tomato sauce, whole-milk mozzarella, pepperoni, and Italian sausage.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/pizza/',
  },
  {
    id: 'loco-bueno-quick-eats',
    name: 'Loco Bueno Tacos, Food Court & Room Service',
    category: 'Casual & 24-Hour',
    cuisine: 'Street Tacos, Boba, Krispy Kreme & In-Room Dining',
    hours: 'Daily Concourse & In-Room Hours',
    location: 'Concourse & Private Guestrooms',
    image: 'dining-loco-bueno.jpg',
    accolade: 'Includes Dragon Boba & Dirty Soda + Krispy Kreme',
    description:
      'Savor slow-braised street tacos with house salsas and chicharrones at Loco Bueno Tacos, alongside Dragon Boba & Dirty Soda, Krispy Kreme, The Food Court, Catering, and private In-Room Dining.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/loco-bueno-tacos/',
  },
]

export interface EntertainmentItem {
  id: string
  title: string
  subtitle: string
  category: string
  venueNote: string
  image: string
  description: string
  url: string
}

export const ENTERTAINMENT_LINEUP: EntertainmentItem[] = [
  {
    id: 'barry-manilow',
    title: 'Manilow: Las Vegas',
    subtitle: 'Exclusive Headliner Residency · Barry Manilow',
    category: 'Headliner Concert',
    venueNote: 'International Theater · Westgate Las Vegas',
    image: 'show-barry-manilow.webp',
    description:
      'An unforgettable musical extravaganza of chart-topping hits and legendary showmanship from Barry Manilow, performing exclusively on the historic International Theater stage.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/barry-manilow-greatest-hits-concert-tour/',
  },
  {
    id: 'soul-of-motown',
    title: 'Soul of Motown',
    subtitle: 'High-Energy Vocal Tribute Concert',
    category: 'Live Music',
    venueNote: 'Westgate Cabaret',
    image: 'show-soul-of-motown.jpg',
    description:
      'Critically acclaimed concert celebration honoring Motown’s greatest vocal harmonies, timeless R&B grooves, and electrifying stage choreography.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/',
  },
  {
    id: 'jen-kramer',
    title: 'The Magic of Jen Kramer',
    subtitle: 'Sleight-of-Hand, Mind Reading & Illusion',
    category: 'Magic & Illusion',
    venueNote: 'Westgate Cabaret',
    image: 'show-jen-kramer.jpg',
    description:
      'Interactive, mind-bending magic, jaw-dropping sleight-of-hand, and theatrical illusion welcoming couples, convention guests, and families alike.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/entertainment/the-magic-of-jen-kramer/',
  },
  {
    id: 'king-heritage',
    title: 'The King Tribute & 1970 Concert Heritage',
    subtitle: 'Honoring the Historic Stage of the Former Las Vegas Hilton',
    category: 'Vegas Heritage',
    venueNote: 'Historic Showroom Legacy',
    image: 'show-elvis-tribute.jpg',
    description:
      'Celebrate the iconic stage where Elvis Presley performed 636 consecutive sold-out shows and set Las Vegas attendance records, honored through tribute concerts and heritage exhibits.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/entertainment/the-king-tribute/',
  },
  {
    id: 'ibar-live',
    title: 'International Bar Free Live Entertainment',
    subtitle: 'No-Cover Live Bands, Tribute Acts & Vegas DJs',
    category: 'Nightlife',
    venueNote: 'Adjacent to Casino Floor · Free Admission',
    image: 'dining-ibar.jpg',
    description:
      'Complimentary live music, tribute vocalists, and late-night DJ sets right beside the 95,000 sq. ft. casino floor with handcrafted cocktails.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/international-bar-entertainment-las-vegas/',
  },
  {
    id: 'chucks-arcade',
    title: "Chuck's Arcade",
    subtitle: 'Retro Classics & Modern Interactive Games',
    category: 'Family & Recreation',
    venueNote: 'North Tower · Daily 10:00 AM - 10:00 PM',
    image: 'amenity-chucks-arcade.jpg',
    description:
      'Located in the North Tower (open daily 10:00 AM - 10:00 PM), featuring beloved retro arcade cabinets alongside contemporary interactive skill games.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/amenities/chucks-arcade/',
  },
]

export const RETAIL_SHOPS = [
  'Westgate Gift Shop',
  'Cabana Shop',
  "L'CORE",
  'Lamborghini Store',
  'Source Electronics',
  'Garden of Zen',
  'Chapel of Crystals',
  "Rockin' Ink Tattoo",
  "Kate's Island Shop",
  'Hashtag Vegas',
] as const

export const CONCOURSE_WAYFINDER_ZONES = [
  {
    id: 'floor-1-promenade',
    zone: 'Floor 1 · Resort Promenade & Retail',
    summary: '24-hour reception, signature fine dining, wedding chapel, coffeehouse, and 10 luxury & specialty boutiques.',
    venues: [
      '24-Hour Front Desk, Concierge & Bell Desk',
      'Edge Steakhouse · Benihana · Fresco Italiano · Rikki Tiki Sushi · Silk Road',
      "Sid's Cafe · Viva Coffee & Espresso (24 Hours · Starbucks™)",
      'Chapel of Crystals (4.8 ★ · Opens 10:00 AM)',
      '10 Retail Shops incl. Lamborghini Store, L’CORE & Westgate Gift Shop',
    ],
  },
  {
    id: 'casino-superbook-wing',
    zone: 'Casino Floor & SuperBook® Wing',
    summary: '95,000 sq. ft. chandelier-lit casino floor, Race & Sports SuperBook®, nightlife lounges, and game-day quick eats.',
    venues: [
      'Westgate SuperBook® (World’s Largest Race & Sports Book) & SuperBook Bar',
      'Slots, Video Poker, Table Games & Dedicated Las Vegas Poker Room',
      'WOW Casino Rewards Desk & Casino Host / Credit Office',
      'The International Bar (IBAR) & Velvet Bar',
      "Drafts Sports Bar & Grill Express · Loco Bueno Tacos · Cordovano Joe's Pizza",
    ],
  },
  {
    id: 'north-tower-conventions',
    zone: 'North Tower, Convention Center & Transit',
    summary: 'Direct rail and EV tunnel stations, 225,000 sq. ft. convention complex, arcade, and EV charging garage.',
    venues: [
      'Onsite Las Vegas Monorail Station (Elevated Strip Rail Platform)',
      'Onsite Vegas Loop Westgate Station (EV Link to LVCC & Resorts World)',
      '225,000 sq. ft. Conference Center (36 Meeting Rooms) & FedEx Business Center',
      "Chuck's Arcade (North Tower · Daily 10:00 AM - 10:00 PM)",
      'North Parking Garage - Complimentary EV Charging Stations',
    ],
  },
  {
    id: 'pool-spa-deck',
    zone: 'Resort Deck · Pool, Serenity Spa & Courts',
    summary: 'Palm-lined outdoor oasis, full-service waterfall spa & salon, fitness center, and racquet courts.',
    venues: [
      'Outdoor Pool, Hot Tub, Private Cabanas & Accessible Pool Lift',
      'Pool Bar & Grill',
      'Serenity Spa & Salon by Westgate (Massage, Skin, Nail Lounge & Dry Bar)',
      'Wheelchair-Accessible Fitness Center',
      '6 Outdoor Tennis Courts (Lessons Available) & Pickleball Courts',
    ],
  },
] as const

export const NEARBY_DISTANCES = [
  {
    place: 'Las Vegas Monorail Station',
    distance: 'On-Site Station',
    detail: 'Direct elevated platform access steps from tower elevators',
    originQuery: 'Las Vegas Monorail Westgate Station, Las Vegas, NV',
    mode: 'walking' as TravelModeOption,
  },
  {
    place: 'Vegas Loop Westgate Station',
    distance: 'On-Site Station',
    detail: 'EV tunnel link to LVCC & Resorts World Las Vegas',
    originQuery: 'Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV',
    mode: 'driving' as TravelModeOption,
  },
  {
    place: 'Las Vegas Convention Center (LVCC)',
    distance: 'Adjacent · 7-Min Walk',
    detail: 'Directly opposite the resort property on Paradise Rd',
    originQuery: 'Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109',
    mode: 'walking' as TravelModeOption,
  },
  {
    place: 'Las Vegas Strip',
    distance: '1 Block · 3-Min Drive',
    detail: 'Immediate access via Monorail or Paradise Rd / Elvis Presley Blvd',
    originQuery: 'Las Vegas Strip, Las Vegas, NV',
    mode: 'driving' as TravelModeOption,
  },
  {
    place: 'Fashion Show Mall',
    distance: '3-Min Drive',
    detail: 'Premier Strip shopping & dining boulevard',
    originQuery: 'Fashion Show Las Vegas, 3200 Las Vegas Blvd S, Las Vegas, NV 89109',
    mode: 'driving' as TravelModeOption,
  },
  {
    place: 'Harry Reid Intl. Airport (LAS)',
    distance: '3.5 Miles · 9-Min Drive',
    detail: 'Formerly McCarran International Airport via Paradise Rd',
    originQuery: 'Harry Reid International Airport, Las Vegas, NV',
    mode: 'driving' as TravelModeOption,
  },
  {
    place: 'Fremont Street Downtown',
    distance: '12-Min Drive',
    detail: 'Historic Downtown Las Vegas entertainment district',
    originQuery: 'Fremont Street Experience, Las Vegas, NV',
    mode: 'driving' as TravelModeOption,
  },
] as const

export interface GalleryPhoto {
  id: string
  src: string
  title: string
  category:
    | 'Exterior & Transit'
    | 'Rooms & Sky Villas'
    | 'Casino & SuperBook®'
    | 'Shows & Entertainment'
    | 'Dining & Lounges'
    | 'Pool, Spa & Conventions'
  caption: string
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ext-marquee-monorail',
    src: 'hero-exterior-monorail.jpg',
    title: 'Iconic Golden Marquee & Las Vegas Monorail',
    category: 'Exterior & Transit',
    caption:
      'The signature Westgate marquee ("Legendary. Vegas. Fun.") with the onsite Las Vegas Monorail gliding past the hotel tower at dusk.',
  },
  {
    id: 'ext-monorail-platform',
    src: 'transit-monorail-station.webp',
    title: 'Onsite Westgate Las Vegas Monorail Platform',
    category: 'Exterior & Transit',
    caption:
      'Dedicated Westgate Las Vegas Monorail Station platform providing direct, traffic-free rail transit along the Las Vegas Strip.',
  },
  {
    id: 'ext-night-aerial',
    src: 'exterior-night-aerial.jpg',
    title: 'Illuminated Resort Tower & Paradise Road Arrival',
    category: 'Exterior & Transit',
    caption:
      'Nighttime architectural view of Westgate Las Vegas Resort & Casino at 3000 Paradise Rd, one block off the Strip.',
  },
  {
    id: 'ext-tower-sunset',
    src: 'tower-sunset-pool.webp',
    title: 'Tri-Wing Architectural Tower at Sunset',
    category: 'Exterior & Transit',
    caption:
      'The landmark curved 30-story resort tower rising above palm-lined cabanas and turquoise pool waters.',
  },
  {
    id: 'villa-verona-salon',
    src: 'verona-sky-villa-salon.jpg',
    title: 'Verona Sky Villa - 15,400 Sq. Ft. Grand Salon',
    category: 'Rooms & Sky Villas',
    caption:
      'Inside the palatial Verona Sky Villa featuring imported Italian marble floors, coffered ceilings, and crystal chandeliers.',
  },
  {
    id: 'villa-verona-bath',
    src: 'verona-sky-villa-bath.jpg',
    title: 'Verona Sky Villa - Marble Bath & Fireplace',
    category: 'Rooms & Sky Villas',
    caption:
      'Dual vanities, soaking tubs, fireplace, and desert mountain views inside the Verona Sky Villa.',
  },
  {
    id: 'villa-elvis-suite',
    src: 'sky-villa-elvis.jpg',
    title: 'Elvis Presley Sky Villa - Colonnade & Sunken Tub',
    category: 'Rooms & Sky Villas',
    caption:
      'Classical columns, fireplace soaking tub, and archival tribute portrait honoring Westgate’s historic showroom legacy.',
  },
  {
    id: 'villa-elvis-foyer',
    src: 'sky-villa-elvis-foyer.jpg',
    title: 'Specialty Sky Villa - Heritage Portrait Gallery',
    category: 'Rooms & Sky Villas',
    caption:
      'Curated museum-grade portraits and plaque tributes inside Westgate’s penthouse villa corridor.',
  },
  {
    id: 'room-luxe-king',
    src: 'luxe-king-room.jpg',
    title: 'Newly Renovated Luxe King Room',
    category: 'Rooms & Sky Villas',
    caption:
      'Contemporary 400 sq. ft. Luxe King Room with writing desk and golden Westgate marquee views.',
  },
  {
    id: 'room-signature-strip',
    src: 'room-signature-stripview.webp',
    title: 'Signature King Room Overlooking the Strip at Night',
    category: 'Rooms & Sky Villas',
    caption:
      'Signature guestroom with Westgate monogram bedding and glittering Las Vegas Strip & High Roller views.',
  },
  {
    id: 'room-signature-fairway',
    src: 'signature-room-view.jpg',
    title: 'Signature Double Double Overlooking Country Club Fairways',
    category: 'Rooms & Sky Villas',
    caption:
      'Simmons Beautyrest bedding and panoramic emerald views over the Las Vegas Country Club.',
  },
  {
    id: 'room-family-suite',
    src: 'room-family-suite.jpg',
    title: '700 Sq. Ft. Family Suite with Table Arcade',
    category: 'Rooms & Sky Villas',
    caption:
      'Multi-generational Family Suite sleeping up to 8 with triple bunk set, Pac-Man table arcade, and 2 full baths.',
  },
  {
    id: 'room-studio-jetted',
    src: 'studio-suite-jetted.jpg',
    title: 'Gold & Black Suite Styling with Jetted Tub',
    category: 'Rooms & Sky Villas',
    caption:
      'Classic gold-and-black Las Vegas suite finishes overlooking the illuminated evening skyline.',
  },
  {
    id: 'room-one-bed-villa',
    src: 'one-bedroom-villa-living.jpg',
    title: 'One-Bedroom Villa Living & Entertaining Parlor',
    category: 'Rooms & Sky Villas',
    caption:
      'Spacious 900 sq. ft. separate parlor seating and floor-to-ceiling windows for relaxing or hosting.',
  },
  {
    id: 'room-specialty-strip',
    src: 'specialty-suite-strip-view.jpg',
    title: 'Specialty Suite Private Balcony Skyline View',
    category: 'Rooms & Sky Villas',
    caption:
      'Open-air penthouse terrace vistas over glittering Las Vegas lights.',
  },
  {
    id: 'casino-superbook',
    src: 'superbook-video-wall.jpg',
    title: 'Westgate Las Vegas SuperBook®',
    category: 'Casino & SuperBook®',
    caption:
      'The World’s Largest Race & Sports Book featuring its panoramic high-definition video wall and Super Select seating.',
  },
  {
    id: 'casino-tables',
    src: 'casino-table-games.jpg',
    title: 'Classic Casino Table Games',
    category: 'Casino & SuperBook®',
    caption:
      'Custom Westgate Las Vegas Resort & Casino felt tables across the 95,000 sq. ft. gaming floor.',
  },
  {
    id: 'casino-slots',
    src: 'casino-slots-floor.jpg',
    title: '95,000 Sq. Ft. Slot & Gaming Action',
    category: 'Casino & SuperBook®',
    caption:
      'State-of-the-art slot reels, video poker, and WOW Casino Rewards play beneath crystal chandeliers.',
  },
  {
    id: 'show-manilow',
    src: 'show-barry-manilow.webp',
    title: 'Manilow: Las Vegas at International Theater',
    category: 'Shows & Entertainment',
    caption:
      'Legendary headliner Barry Manilow performing live beneath the illuminated MANILOW marquee at Westgate Las Vegas.',
  },
  {
    id: 'show-motown',
    src: 'show-soul-of-motown.jpg',
    title: 'Soul of Motown Concert Residency',
    category: 'Shows & Entertainment',
    caption:
      'High-energy vocalists celebrating classic Motown harmonies inside the Westgate Cabaret.',
  },
  {
    id: 'show-jen-kramer',
    src: 'show-jen-kramer.jpg',
    title: 'The Magic of Jen Kramer',
    category: 'Shows & Entertainment',
    caption:
      'Acclaimed magician Jen Kramer on stage at Westgate Las Vegas Resort & Casino.',
  },
  {
    id: 'show-elvis-stage',
    src: 'show-elvis-tribute.jpg',
    title: 'The King Tribute & 1970 Showroom Legacy',
    category: 'Shows & Entertainment',
    caption:
      'Honoring the iconic stage where Elvis Presley made Las Vegas concert history.',
  },
  {
    id: 'show-chucks-arcade',
    src: 'amenity-chucks-arcade.jpg',
    title: "Chuck's Arcade - North Tower",
    category: 'Shows & Entertainment',
    caption:
      'Retro classics and modern arcade favorites open daily 10:00 AM - 10:00 PM in the North Tower.',
  },
  {
    id: 'dining-edge',
    src: 'dining-edge-steakhouse.jpg',
    title: 'Edge Steakhouse - Prime Cuts & Sides',
    category: 'Dining & Lounges',
    caption:
      'Signature prime steak presentation and artisanal accompaniments at Edge Steakhouse (4.5 ★ on Google).',
  },
  {
    id: 'dining-benihana-1',
    src: 'dining-benihana-chef.webp',
    title: 'Benihana - Master Teppanyaki Chef',
    category: 'Dining & Lounges',
    caption:
      'Exhibition-style Japanese teppanyaki culinary artistry at world-famous Benihana (4.3 ★ · 1,752 Google reviews).',
  },
  {
    id: 'dining-benihana-2',
    src: 'dining-benihana-hibachi.jpg',
    title: 'Benihana & Asian Culinary Wing',
    category: 'Dining & Lounges',
    caption:
      'Tableside flame artistry and craft cocktails on Floor 1.',
  },
  {
    id: 'dining-fresco-1',
    src: 'dining-fresco-pasta.jpg',
    title: 'Fresco Italiano - Handcrafted Pappardelle',
    category: 'Dining & Lounges',
    caption:
      'Braised short rib pappardelle and Tuscan-inspired Italian classics at Fresco Italiano (4.1 ★ on Google).',
  },
  {
    id: 'dining-fresco-2',
    src: 'dining-fresco-meatballs.webp',
    title: 'Fresco Italiano - Signature Antipasti',
    category: 'Dining & Lounges',
    caption:
      'House-crafted meatballs in rich tomato ragù with whipped ricotta.',
  },
  {
    id: 'dining-rikki-tiki',
    src: 'dining-rikki-tiki.jpg',
    title: 'Rikki Tiki Sushi - Specialty Rolls',
    category: 'Dining & Lounges',
    caption:
      'Fresh Japanese sushi and specialty dragon rolls served beside lush gardens and a Koi pond.',
  },
  {
    id: 'dining-velvet',
    src: 'dining-velvet-bar.jpg',
    title: 'Velvet Bar - Craft Cocktail Lounge',
    category: 'Dining & Lounges',
    caption:
      'Handcrafted martinis, reserve spirits, and warm ambient lighting inspired by Kirk Kerkorian’s vision.',
  },
  {
    id: 'dining-ibar-lounge',
    src: 'dining-ibar.jpg',
    title: 'The International Bar (IBAR)',
    category: 'Dining & Lounges',
    caption:
      'Cocktail lounge and video poker bar steps from the casino floor with free live entertainment.',
  },
  {
    id: 'dining-sids',
    src: 'dining-sids-cafe.jpg',
    title: "Sid's Cafe - Resort Concourse",
    category: 'Dining & Lounges',
    caption:
      'Chandelier-lit American cafe serving signature breakfast classics, Monkey Bread, burgers, and salads.',
  },
  {
    id: 'dining-drafts',
    src: 'dining-drafts-express.jpg',
    title: 'Drafts Sports Bar & Grill Express',
    category: 'Dining & Lounges',
    caption:
      'Casual sports dining directly overlooking the Westgate SuperBook® screens.',
  },
  {
    id: 'dining-cordovano',
    src: 'dining-cordovano-pizza.jpg',
    title: "Cordovano Joe's Authentic NY Pizza",
    category: 'Dining & Lounges',
    caption:
      'Authentic New York-style pepperoni and Italian sausage slices served fresh on Westgate Resorts parchment.',
  },
  {
    id: 'dining-loco-tacos',
    src: 'dining-loco-bueno.jpg',
    title: 'Loco Bueno Street Tacos Platter',
    category: 'Dining & Lounges',
    caption:
      'Slow-braised street tacos with house salsas, rice, beans, and crisp chicharrones.',
  },
  {
    id: 'pool-cabanas-wide',
    src: 'resort-pool-cabanas.webp',
    title: 'Resort Pool Deck & Private Cabanas',
    category: 'Pool, Spa & Conventions',
    caption:
      'Expansive outdoor pool deck lined with palm trees, resort loungers, and private cabanas.',
  },
  {
    id: 'pool-loungers',
    src: 'pool-deck-loungers.jpg',
    title: 'Sunlit Pool Oasis & Pool Bar Pavilion',
    category: 'Pool, Spa & Conventions',
    caption:
      'Relaxing shallow sun shelves, accessible pool lift, and central Pool Bar & Grill pavilion.',
  },
  {
    id: 'spa-serenity',
    src: 'amenity-serenity-spa.jpg',
    title: 'Serenity Spa & Salon by Westgate',
    category: 'Pool, Spa & Conventions',
    caption:
      'Full-service salon, dry bar, nail lounge, and waterfall spa sanctuary.',
  },
  {
    id: 'conv-classroom',
    src: 'amenity-conference-center.jpg',
    title: '225,000 Sq. Ft. Conference Center',
    category: 'Pool, Spa & Conventions',
    caption:
      'Configurable conference and seminar space across 36 meeting rooms adjacent to the LVCC.',
  },
  {
    id: 'conv-boardroom',
    src: 'amenity-boardroom.jpg',
    title: 'Executive Boardroom Suite',
    category: 'Pool, Spa & Conventions',
    caption:
      'Private executive boardroom inside Westgate Las Vegas Resort & Casino.',
  },
]

export interface FaqItem {
  id: string
  category:
    | 'Stay & Policies'
    | 'Location & Transit'
    | 'Casino & Dining'
    | 'Amenities & Accessibility'
  question: string
  answer: string
}

export const VERIFIED_FAQS: FaqItem[] = [
  {
    id: 'checkin-checkout',
    category: 'Stay & Policies',
    question: 'What are the check-in and check-out times at Westgate Las Vegas Resort & Casino?',
    answer:
      'Check-in time is 3:00 PM and check-out time is 11:00 AM. The resort operates a 24-hour front desk and 24-hour security, and the minimum age to check in is 18.',
  },
  {
    id: 'resort-fee-deposit',
    category: 'Stay & Policies',
    question: 'What are the published resort fee and incidental deposit policies?',
    answer:
      'According to Westgate Las Vegas Resort & Casino general policies, the resort fee is $49.99 USD + tax per night, and the incidental deposit is a $50 credit card charge per day. Rollaway/extra beds are available for $30 per night, and Wi-Fi access is available (fees may apply).',
  },
  {
    id: 'pet-policy',
    category: 'Stay & Policies',
    question: 'Is Westgate Las Vegas Resort & Casino pet-friendly?',
    answer:
      'Yes. Both the Google Maps listing and official resort overview verify that Westgate Las Vegas Resort & Casino is pet-friendly / dog-friendly (conditions and fees may apply). All guestrooms are non-smoking.',
  },
  {
    id: 'location-lvcc-strip',
    category: 'Location & Transit',
    question: 'How close is the resort to the Las Vegas Convention Center, the Strip, and the airport?',
    answer:
      'Located at 3000 Paradise Rd, Las Vegas, NV 89109, the resort sits directly opposite/adjacent to the Las Vegas Convention Center (a 7-minute walk), one block from the Las Vegas Strip (3-minute drive), and 3.5 miles (approximately a 9-minute drive) from Harry Reid International Airport (formerly McCarran International Airport).',
  },
  {
    id: 'monorail-vegas-loop',
    category: 'Location & Transit',
    question: 'Does the resort have onsite Las Vegas Monorail and Vegas Loop stations?',
    answer:
      'Yes. Westgate Las Vegas Resort & Casino features both an onsite Las Vegas Monorail Station for effortless transit along the Strip corridor and an onsite Vegas Loop Westgate Station (EV cars only) connecting directly to the Las Vegas Convention Center (LVCC) and Resorts World Las Vegas.',
  },
  {
    id: 'parking-ev',
    category: 'Location & Transit',
    question: 'Is parking and EV charging available onsite?',
    answer:
      'Yes. Daily paid self-parking is available onsite (fee varies), along with RV/bus/truck parking and wheelchair-accessible parking. Complimentary EV Charging Stations are located onsite in the North Parking Garage on a first-come, first-served basis.',
  },
  {
    id: 'superbook-casino',
    category: 'Casino & Dining',
    question: 'What gaming facilities are available inside the casino?',
    answer:
      'The resort features 95,000 square feet of gaming action, including state-of-the-art slots, video poker, classic table games, a dedicated Las Vegas Poker Room, WOW Casino Rewards, and the Westgate SuperBook® - the World’s Largest Race & Sports Book and home of the SuperContest®.',
  },
  {
    id: 'dining-hours',
    category: 'Casino & Dining',
    question: 'What restaurants and 24-hour dining options are located inside the resort?',
    answer:
      'Westgate offers 13 restaurants, 6 bars, and 24-hour coffeehouse service. Signature venues include Edge Steakhouse (opens 5:00 PM), Benihana (opens 4:45 PM), Fresco Italiano (opens 5:00 PM), Rikki Tiki Sushi, and Silk Road Asian Bistro, alongside Sid’s Cafe, Viva Coffee & Espresso (open 24 hours serving Starbucks™ coffee), Velvet Bar, International Bar, Drafts Sports Bar & Grill Express, Cordovano Joe’s Pizza, Loco Bueno Tacos, The Food Court, and In-Room Dining.',
  },
  {
    id: 'meetings-chapel-spa',
    category: 'Amenities & Accessibility',
    question: 'Does Westgate host weddings, spa days, and large conventions?',
    answer:
      'Yes. Onsite facilities include Chapel of Crystals - Las Vegas (4.8 ★ · Floor 1, opens 10:00 AM), Serenity Spa & Salon by Westgate, an outdoor pool deck with hot tub and private cabanas, 6 tennis courts, pickleball courts, a fitness center, FedEx Business Center, and 225,000 square feet of conference center space across 36 meeting rooms.',
  },
  {
    id: 'accessibility-features',
    category: 'Amenities & Accessibility',
    question: 'What accessibility accommodations are provided at the resort?',
    answer:
      'Westgate provides wheelchair-accessible registration, concierge, lounge, business center, fitness center, parking, and public washrooms; roll-in showers and ADA hearing-impaired room kits; assistive listening devices; braille signage; elevator audible annunciators; valet for wheelchair-equipped vehicles; and pool lifts for mobility-impaired guests.',
  },
]
