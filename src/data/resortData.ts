export const assetUrl = (filename: string): string => {
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}images/${filename}`
}

export const BUSINESS_INFO = {
  name: 'Westgate Las Vegas Resort & Casino',
  formerName: 'Formerly the Las Vegas Hilton',
  tagline: 'Legendary. Vegas. Fun.',
  category: '4-Star Resort Hotel & Casino',
  rating: 4.1,
  reviewCount: 30699,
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
    googleMapsDirections:
      'https://www.google.com/maps/dir/?api=1&destination=3000+Paradise+Rd,+Las+Vegas,+NV+89109',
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
  summaryDescription:
    'Opposite and adjacent to the Las Vegas Convention Center, this modern 4-star casino resort hotel on the Las Vegas Monorail and Vegas Loop route sits just one block from the world-famous Las Vegas Strip and 3.5 miles from Harry Reid International Airport (formerly McCarran International Airport).',
} as const

export interface AccommodationItem {
  id: string
  name: string
  category: 'Guestrooms' | 'Suites' | 'Villas & Sky Villas'
  sqFt: string
  sqFtNum: number
  sleeps: string
  bedding: string
  image: string
  secondaryImage?: string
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
    name: 'Signature Double Double Room',
    category: 'Guestrooms',
    sqFt: '400 sq ft',
    sqFtNum: 400,
    sleeps: 'Up to 4 Guests',
    bedding: '2 Double Beds (or 1 King option)',
    image: 'signature-room-view.jpg',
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
    sleeps: 'Up to 2–4 Guests',
    bedding: '1 King or 2 Double Beds (Assigned at Check-In)',
    image: 'specialty-suite-strip-view.jpg',
    badge: 'Best Value Rate',
    description:
      'Designed for spontaneous Vegas stays—room configuration is assigned at check-in, delivering full 400 sq. ft. Westgate comfort with walk-in shower and charging nightstands at an exceptional rate.',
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
    image: 'one-bedroom-villa-living.jpg',
    badge: 'Sleeps up to 8 · 2 Baths',
    description:
      'An expansive 700 sq. ft. multi-generational retreat accommodating up to eight guests with two private rain-shower bathrooms, kitchen pantry counter, table arcade, and video game console.',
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
    name: 'One-Bedroom Villa',
    category: 'Villas & Sky Villas',
    sqFt: '900 sq ft',
    sqFtNum: 900,
    sleeps: 'Up to 4 Guests',
    bedding: '1 King Bed + 1 Queen Sleeper Sofa',
    image: 'one-bedroom-villa-living.jpg',
    secondaryImage: 'studio-suite-jetted.jpg',
    badge: 'Jetted Tub & Separate Living',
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
    id: 'verona-sky-villa',
    name: 'Verona Sky Villa & Specialty Suites',
    category: 'Villas & Sky Villas',
    sqFt: 'Up to 15,400 sq ft',
    sqFtNum: 15400,
    sleeps: 'Private VIP Hosting',
    bedding: 'Palatial Multi-Suite Villa Residence',
    image: 'verona-sky-villa-salon.jpg',
    secondaryImage: 'verona-sky-villa-bath.jpg',
    badge: 'Crown Jewel · 15,400 sq ft',
    description:
      'Experience Las Vegas from the top in Westgate’s legendary Sky Villas. Crowned by the 15,400 sq. ft. Verona Sky Villa with imported Italian marble, crystal chandeliers, private pool, full bar, and media room.',
    highlights: [
      '15,400 sq. ft. palatial Verona Sky Villa residence',
      'Private sky-high pool & sweeping Las Vegas Strip vistas',
      'Hand-crafted Italian marble, grand salon & crystal chandeliers',
      'Full private entertaining bar & dedicated media room',
      'Also joined by themed High Roller & Specialty Suites',
    ],
    kitchenette: 'Full Entertaining Bar & Butler Pantry',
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
  image?: string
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
    priceLevel: '$$–$$$',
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
    image: 'dining-benihana-hibachi.jpg',
    accolade: 'Koi Pond & Lush Garden Ambience',
    description:
      'Fresh, authentic Japanese nigiri, sashimi, and specialty rolls set beside lush indoor gardens and the tranquil sound of cascading water in the Koi pond.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/sushi/',
  },
  {
    id: 'silk-road-asian-bistro',
    name: 'Silk Road Asian Bistro',
    category: 'Fine Dining',
    cuisine: 'Pan-Asian Noodle & Wok Bistro',
    hours: 'Opens 5:00 PM',
    location: 'Floor 1',
    image: 'dining-fresco-meatballs.webp',
    description:
      'Intimate Asian bistro serving authentic regional wok dishes, flavorful broths, and traditional delicacies.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/silk-road-asian/',
  },
  {
    id: 'velvet-bar',
    name: 'Velvet Bar',
    category: 'Lounges & Bars',
    cuisine: 'Craft Cocktails & Lounge',
    hours: 'Evening Lounge Service',
    location: 'Main Resort Level',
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
    accolade: 'Complimentary Live Music & Tribute Acts',
    description:
      'High-energy cocktail bar steps from the casino floor featuring live local bands, tribute performers, and Las Vegas DJs with no cover charge.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/international-bar/',
  },
  {
    id: 'superbook-bar',
    name: 'Westgate SuperBook® Bar',
    category: 'Lounges & Bars',
    cuisine: 'Sports Lounge & Drafts',
    hours: 'Game-Day & Daily Service',
    location: 'Inside Race & Sports SuperBook®',
    description:
      'Front-row bar seating and cold pours right beneath the iconic panoramic video wall inside the World’s Largest Race & Sports Book.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/superbook-bar/',
  },
  {
    id: 'pool-bar-grill',
    name: 'Pool Bar & Grill',
    category: 'Lounges & Bars',
    cuisine: 'Poolside Cocktails & Grill Favorites',
    hours: 'Daytime Pool Deck Hours',
    location: 'Outdoor Pool & Cabana Deck',
    description:
      'Refreshing frozen cocktails, chilled beverages, and grilled poolside fare served steps from your lounger or private cabana.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/pool-grill-bar/',
  },
  {
    id: 'sids-cafe',
    name: "Sid's Cafe",
    category: 'Casual & 24-Hour',
    cuisine: 'American Cafe & Breakfast Classics',
    hours: 'Breakfast, Lunch & Main Plates',
    location: 'Floor 1',
    description:
      'Diverse, crowd-pleasing menu spanning Eggs Benedict, Steak & Eggs, Monkey Bread, crisp salads, signature burgers, sandwiches, and desserts.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/sids-cafe/',
  },
  {
    id: 'viva-coffee',
    name: 'Viva Coffee & Espresso',
    category: 'Casual & 24-Hour',
    cuisine: '24-Hour Coffeehouse & Bakery',
    hours: 'Open 24 Hours Daily',
    location: 'Floor 1',
    accolade: 'We Proudly Serve Starbucks™ Coffee',
    description:
      'Open 24 hours a day for espresso drinks, fresh pastries, artisan sandwiches, crisp salads, and ice cream.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/viva-coffee/',
  },
  {
    id: 'quick-eats-collection',
    name: 'Quick Eats, Food Court & Room Service',
    category: 'Casual & 24-Hour',
    cuisine: 'Tacos, Pizza, Sports Grill, Boba & In-Room Dining',
    hours: 'Varied Daily & Late-Night Hours',
    location: 'Resort Concourse & In-Room',
    description:
      "Includes Drafts Sports Bar & Grill Express, Cordovano Joe's Pizza, Loco Bueno Tacos, Dragon Boba & Dirty Soda, Krispy Kreme, The Food Court, Catering, and private In-Room Dining.",
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/',
  },
]

export interface EntertainmentItem {
  id: string
  title: string
  subtitle: string
  category: string
  description: string
  url: string
}

export const ENTERTAINMENT_LINEUP: EntertainmentItem[] = [
  {
    id: 'barry-manilow',
    title: 'Manilow: Las Vegas',
    subtitle: 'Exclusive Headliner Residency · Barry Manilow',
    category: 'Headliner Concert',
    description:
      'An unforgettable musical extravaganza of chart-topping hits and legendary showmanship from Barry Manilow, performing exclusively at Westgate Las Vegas Resort & Casino.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/barry-manilow-greatest-hits-concert-tour/',
  },
  {
    id: 'soul-of-motown',
    title: 'Soul of Motown',
    subtitle: 'High-Energy Vocal Tribute Concert',
    category: 'Live Music',
    description:
      'Concert celebration honoring Motown’s greatest vocal harmonies, timeless grooves, and stage choreography.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/',
  },
  {
    id: 'jen-kramer',
    title: 'The Magic of Jen Kramer',
    subtitle: 'Sleight-of-Hand, Mind Reading & Illusion',
    category: 'Magic & Illusion',
    description:
      'Interactive, mind-bending magic and theatrical illusion welcoming couples, convention guests, and families alike.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/entertainment/the-magic-of-jen-kramer/',
  },
  {
    id: 'king-heritage',
    title: 'The King Tribute & 1970 Concert Heritage',
    subtitle: 'Honoring the Historic Stage of the Former Las Vegas Hilton',
    category: 'Vegas Heritage',
    description:
      'Celebrate the iconic showroom legacy where Elvis Presley made Las Vegas entertainment history, alongside special guest appearances and tribute concert series.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/entertainment/the-king-tribute/',
  },
  {
    id: 'ibar-live',
    title: 'International Bar Free Live Entertainment',
    subtitle: 'No-Cover Live Bands, Tribute Acts & Vegas DJs',
    category: 'Nightlife',
    description:
      'Complimentary live music and DJ sets right beside the 95,000 sq. ft. casino floor.',
    url: 'https://www.westgateresorts.com/hotels/nevada/las-vegas/westgate-las-vegas-resort-casino/dining/international-bar-entertainment-las-vegas/',
  },
  {
    id: 'chucks-arcade',
    title: "Chuck's Arcade",
    subtitle: 'Retro Classics & Modern Interactive Games',
    category: 'Family & Recreation',
    description:
      'All-ages arcade destination inside Westgate Las Vegas featuring beloved retro cabinets and contemporary skill games.',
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

export const NEARBY_DISTANCES = [
  { place: 'Las Vegas Monorail Station', distance: 'On-Site Station', detail: 'Direct platform access steps from tower elevators' },
  { place: 'Vegas Loop Westgate Station', distance: 'On-Site Station', detail: 'EV tunnel link to LVCC & Resorts World Las Vegas' },
  { place: 'Las Vegas Convention Center (LVCC)', distance: 'Adjacent · 7-Min Walk', detail: 'Directly opposite the resort property' },
  { place: 'Las Vegas Strip', distance: '1 Block · 3-Min Drive', detail: 'Immediate access via Monorail or Paradise Rd' },
  { place: 'Fashion Show Mall', distance: '3-Min Drive', detail: 'Premier Strip shopping & dining boulevard' },
  { place: 'Harry Reid Intl. Airport (LAS)', distance: '3.5 Miles · 9-Min Drive', detail: 'Formerly McCarran International Airport' },
  { place: 'Fremont Street Downtown', distance: '12-Min Drive', detail: 'Historic Downtown Las Vegas district' },
] as const

export interface GalleryPhoto {
  id: string
  src: string
  title: string
  category: 'Exterior & Transit' | 'Rooms & Sky Villas' | 'Casino & SuperBook®' | 'Fine Dining' | 'Pool & Spa'
  caption: string
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ext-marquee-monorail',
    src: 'hero-exterior-monorail.jpg',
    title: 'Iconic Golden Marquee & Las Vegas Monorail',
    category: 'Exterior & Transit',
    caption: 'The signature Westgate marquee ("Legendary. Vegas. Fun.") with the onsite Las Vegas Monorail gliding past the hotel tower at dusk.',
  },
  {
    id: 'ext-night-aerial',
    src: 'exterior-night-aerial.jpg',
    title: 'Illuminated Resort Tower & Paradise Road Arrival',
    category: 'Exterior & Transit',
    caption: 'Nighttime architectural view of Westgate Las Vegas Resort & Casino at 3000 Paradise Rd, one block off the Strip.',
  },
  {
    id: 'ext-tower-sunset',
    src: 'tower-sunset-pool.webp',
    title: 'Tri-Wing Architectural Tower at Sunset',
    category: 'Exterior & Transit',
    caption: 'The landmark curved resort tower rising above palm-lined cabanas and turquoise pool waters.',
  },
  {
    id: 'villa-verona-salon',
    src: 'verona-sky-villa-salon.jpg',
    title: 'Verona Sky Villa — Grand Salon',
    category: 'Rooms & Sky Villas',
    caption: 'Inside the 15,400 sq. ft. Verona Sky Villa featuring imported Italian marble floors, coffered ceilings, and crystal chandeliers.',
  },
  {
    id: 'villa-verona-bath',
    src: 'verona-sky-villa-bath.jpg',
    title: 'Verona Sky Villa — Marble Bath & Fireplace',
    category: 'Rooms & Sky Villas',
    caption: 'Dual vanities, soaking tubs, fireplace, and desert mountain views in the Verona Sky Villa.',
  },
  {
    id: 'room-luxe-king',
    src: 'luxe-king-room.jpg',
    title: 'Luxe King Room',
    category: 'Rooms & Sky Villas',
    caption: 'Newly renovated 400 sq. ft. Luxe King Room with writing desk and golden Westgate marquee views.',
  },
  {
    id: 'room-signature',
    src: 'signature-room-view.jpg',
    title: 'Signature Room Overlooking Country Club Fairways',
    category: 'Rooms & Sky Villas',
    caption: 'Signature guestroom featuring Simmons Beautyrest bedding and panoramic Las Vegas Country Club views.',
  },
  {
    id: 'room-studio-jetted',
    src: 'studio-suite-jetted.jpg',
    title: 'Gold & Black Suite Styling with Jetted Tub',
    category: 'Rooms & Sky Villas',
    caption: 'Classic gold-and-black Las Vegas suite finishes overlooking the illuminated evening skyline.',
  },
  {
    id: 'room-one-bed-villa',
    src: 'one-bedroom-villa-living.jpg',
    title: 'Villa Living & Entertaining Parlor',
    category: 'Rooms & Sky Villas',
    caption: 'Spacious separate parlor seating and floor-to-ceiling windows for relaxing or hosting.',
  },
  {
    id: 'room-specialty-strip',
    src: 'specialty-suite-strip-view.jpg',
    title: 'Specialty Suite Nighttime Skyline View',
    category: 'Rooms & Sky Villas',
    caption: 'Private balcony vistas over glittering Las Vegas lights from Westgate’s upper floors.',
  },
  {
    id: 'casino-superbook',
    src: 'superbook-video-wall.jpg',
    title: 'Westgate Las Vegas SuperBook®',
    category: 'Casino & SuperBook®',
    caption: 'The World’s Largest Race & Sports Book featuring its panoramic high-definition video wall and Super Select seating.',
  },
  {
    id: 'casino-tables',
    src: 'casino-table-games.jpg',
    title: 'Classic Casino Table Games',
    category: 'Casino & SuperBook®',
    caption: 'Custom Westgate Las Vegas Resort & Casino felt tables across the 95,000 sq. ft. gaming floor.',
  },
  {
    id: 'casino-slots',
    src: 'casino-slots-floor.jpg',
    title: '95,000 Sq. Ft. Slot & Gaming Action',
    category: 'Casino & SuperBook®',
    caption: 'State-of-the-art slot reels, video poker, and WOW Casino Rewards play beneath crystal chandeliers.',
  },
  {
    id: 'dining-edge',
    src: 'dining-edge-steakhouse.jpg',
    title: 'Edge Steakhouse — Prime Cuts & Sides',
    category: 'Fine Dining',
    caption: 'Signature prime steak presentation and artisanal accompaniments at Edge Steakhouse (4.5 ★ on Google).',
  },
  {
    id: 'dining-benihana-1',
    src: 'dining-benihana-chef.webp',
    title: 'Benihana — Master Teppanyaki Chef',
    category: 'Fine Dining',
    caption: 'Exhibition-style Japanese teppanyaki culinary artistry at world-famous Benihana (4.3 ★ · 1,752 Google reviews).',
  },
  {
    id: 'dining-benihana-2',
    src: 'dining-benihana-hibachi.jpg',
    title: 'Benihana — Tableside Flame & Cocktails',
    category: 'Fine Dining',
    caption: 'Unforgettable group dining and tableside hibachi performance on Floor 1.',
  },
  {
    id: 'dining-fresco-1',
    src: 'dining-fresco-pasta.jpg',
    title: 'Fresco Italiano — Handcrafted Pappardelle',
    category: 'Fine Dining',
    caption: 'Braised short rib pappardelle and Tuscan-inspired Italian classics at Fresco Italiano.',
  },
  {
    id: 'dining-fresco-2',
    src: 'dining-fresco-meatballs.webp',
    title: 'Fresco Italiano — Signature Antipasti',
    category: 'Fine Dining',
    caption: 'House-crafted meatballs in rich tomato ragù with whipped ricotta.',
  },
  {
    id: 'pool-cabanas-wide',
    src: 'resort-pool-cabanas.webp',
    title: 'Resort Pool Deck & Private Cabanas',
    category: 'Pool & Spa',
    caption: 'Expansive outdoor pool deck lined with palm trees, resort loungers, and private cabanas.',
  },
  {
    id: 'pool-loungers',
    src: 'pool-deck-loungers.jpg',
    title: 'Sunlit Pool Oasis & Pool Bar Pavilion',
    category: 'Pool & Spa',
    caption: 'Relaxing shallow sun shelves, accessible pool lift, and central Pool Bar & Grill pavilion.',
  },
  {
    id: 'spa-serenity',
    src: 'amenity-serenity-spa.jpg',
    title: 'Serenity Spa & Salon by Westgate',
    category: 'Pool & Spa',
    caption: 'Sun-drenched full-service salon, dry bar, nail lounge, and spa sanctuary overlooking the resort courtyard.',
  },
]

export interface FaqItem {
  id: string
  category: 'Stay & Policies' | 'Location & Transit' | 'Casino & Dining' | 'Amenities & Accessibility'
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
      'The resort features 95,000 square feet of gaming action, including state-of-the-art slots, video poker, classic table games, a dedicated Las Vegas Poker Room, WOW Casino Rewards, and the Westgate SuperBook®—the World’s Largest Race & Sports Book and home of the SuperContest®.',
  },
  {
    id: 'dining-hours',
    category: 'Casino & Dining',
    question: 'What restaurants and 24-hour dining options are located inside the resort?',
    answer:
      'Westgate offers 13 restaurants, 6 bars, and 24-hour coffeehouse service. Signature venues include Edge Steakhouse (opens 5:00 PM), Benihana (opens 4:45 PM), Fresco Italiano (opens 5:00 PM), Rikki Tiki Sushi, and Silk Road Asian Bistro, alongside Sid’s Cafe, Viva Coffee & Espresso (open 24 hours serving Starbucks™ coffee), Velvet Bar, International Bar, The Food Court, and In-Room Dining.',
  },
  {
    id: 'meetings-chapel-spa',
    category: 'Amenities & Accessibility',
    question: 'Does Westgate host weddings, spa days, and large conventions?',
    answer:
      'Yes. Onsite facilities include Chapel of Crystals - Las Vegas (Floor 1, opens 10:00 AM), Serenity Spa & Salon by Westgate, an outdoor pool deck with hot tub and private cabanas, 6 tennis courts, pickleball courts, a fitness center, FedEx Business Center, and 225,000 square feet of conference center space across 36 meeting rooms.',
  },
  {
    id: 'accessibility-features',
    category: 'Amenities & Accessibility',
    question: 'What accessibility accommodations are provided at the resort?',
    answer:
      'Westgate provides wheelchair-accessible registration, concierge, lounge, business center, fitness center, parking, and public washrooms; roll-in showers and ADA hearing-impaired room kits; assistive listening devices; braille signage; elevator audible annunciators; valet for wheelchair-equipped vehicles; and pool lifts for mobility-impaired guests.',
  },
]
