import {
  Car,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Footprints,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Navigation,
  Train,
  Zap,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  BUSINESS_INFO,
  type TravelModeOption,
  VERIFIED_DIRECTION_ORIGINS,
  buildAppleMapsDirectionsUrl,
  buildGoogleDirectionsUrl,
} from '../data/resortData'

interface SchematicNode {
  id: string
  name: string
  subtitle: string
  distance: string
  x: number
  y: number
  originQuery: string
  mode: TravelModeOption
}

const SCHEMATIC_NODES: SchematicNode[] = [
  {
    id: 'westgate-hub',
    name: 'Westgate Las Vegas Resort & Casino',
    subtitle: '3000 Paradise Rd · 30-Story Tri-Wing Tower & Casino',
    distance: 'Destination Hub',
    x: 440,
    y: 165,
    originQuery: '',
    mode: 'driving',
  },
  {
    id: 'monorail-node',
    name: 'Onsite Las Vegas Monorail Station',
    subtitle: 'Elevated Strip Rail Platform on Westgate Property',
    distance: 'On-Site Platform',
    x: 345,
    y: 145,
    originQuery: 'Las Vegas Monorail Westgate Station, Las Vegas, NV',
    mode: 'transit',
  },
  {
    id: 'vegas-loop-node',
    name: 'Vegas Loop Westgate Station',
    subtitle: 'Underground EV Tunnel to LVCC & Resorts World',
    distance: 'On-Site EV Link',
    x: 385,
    y: 225,
    originQuery: 'Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109',
    mode: 'driving',
  },
  {
    id: 'ev-north-garage',
    name: 'North Parking Garage & EV Charging',
    subtitle: 'Complimentary EV Stations (First Come, First Served)',
    distance: 'North Garage',
    x: 535,
    y: 118,
    originQuery: '',
    mode: 'driving',
  },
  {
    id: 'lvcc-node',
    name: 'Las Vegas Convention Center (LVCC)',
    subtitle: 'Directly Opposite & Adjacent across Paradise Rd',
    distance: '7-Min Walk',
    x: 440,
    y: 278,
    originQuery: 'Las Vegas Convention Center, 3150 Paradise Rd, Las Vegas, NV 89109',
    mode: 'walking',
  },
  {
    id: 'strip-node',
    name: 'Las Vegas Strip & Fashion Show Mall',
    subtitle: '1 Block West via Elvis Presley Blvd or Monorail',
    distance: '1 Block · 3-Min Drive',
    x: 170,
    y: 195,
    originQuery: 'Fashion Show Las Vegas, 3200 Las Vegas Blvd S, Las Vegas, NV 89109',
    mode: 'driving',
  },
  {
    id: 'airport-node',
    name: 'Harry Reid Intl. Airport (LAS)',
    subtitle: '3.5 Miles South Straight Up Paradise Rd',
    distance: '3.5 Mi · 9-Min Drive',
    x: 440,
    y: 380,
    originQuery: 'Harry Reid International Airport, Las Vegas, NV',
    mode: 'driving',
  },
  {
    id: 'fremont-node',
    name: 'Fremont Street · Downtown Las Vegas',
    subtitle: 'Historic Downtown District to the North',
    distance: '12-Min Drive',
    x: 245,
    y: 55,
    originQuery: 'Fremont Street Experience, Las Vegas, NV',
    mode: 'driving',
  },
]

interface DirectionsHubProps {
  compact?: boolean
}

export function DirectionsHub({ compact = false }: DirectionsHubProps) {
  const [mapView, setMapView] = useState<'google-embed' | 'corridor-blueprint'>('google-embed')
  const [selectedPresetId, setSelectedPresetId] = useState<string>('live-gps')
  const [customOrigin, setCustomOrigin] = useState<string>('')
  const [travelMode, setTravelMode] = useState<TravelModeOption>('driving')
  const [activeNodeId, setActiveNodeId] = useState<string>('westgate-hub')
  const [copiedKey, setCopiedKey] = useState<'address' | 'plus' | 'coords' | null>(null)

  const selectedPreset = useMemo(
    () =>
      VERIFIED_DIRECTION_ORIGINS.find((p) => p.id === selectedPresetId) ||
      VERIFIED_DIRECTION_ORIGINS[0],
    [selectedPresetId],
  )

  const effectiveOrigin = customOrigin.trim() ? customOrigin.trim() : selectedPreset.originQuery

  const googleDirectionsHref = useMemo(
    () => buildGoogleDirectionsUrl(effectiveOrigin, travelMode),
    [effectiveOrigin, travelMode],
  )

  const appleDirectionsHref = useMemo(
    () => buildAppleMapsDirectionsUrl(effectiveOrigin, travelMode),
    [effectiveOrigin, travelMode],
  )

  const activeNode = useMemo(
    () => SCHEMATIC_NODES.find((n) => n.id === activeNodeId) || SCHEMATIC_NODES[0],
    [activeNodeId],
  )

  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId)
    setCustomOrigin('')
    const found = VERIFIED_DIRECTION_ORIGINS.find((p) => p.id === presetId)
    if (found) {
      setTravelMode(found.recommendedMode)
    }
  }

  const handleCopy = async (value: string, key: 'address' | 'plus' | 'coords') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2200)
    } catch {
      setCopiedKey(null)
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-white text-[#111318] shadow-sm">
      {/* Top Bar: Map Mode Switcher & Verified Coordinates */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#D8D2C5] bg-[#F7F5F0] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
            Interactive Navigation &amp; Corridor Map
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-[#111318]">
            {BUSINESS_INFO.address.full}
          </h3>
        </div>

        <div
          className="inline-flex rounded-md border border-[#CFC8BB] bg-white p-1"
          role="tablist"
          aria-label="Map display mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mapView === 'google-embed'}
            onClick={() => setMapView('google-embed')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              mapView === 'google-embed'
                ? 'bg-[#141923] text-white'
                : 'text-[#252932] hover:text-[#111318]'
            }`}
          >
            <MapIcon className="h-4 w-4" />
            <span>Live Google Map</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mapView === 'corridor-blueprint'}
            onClick={() => setMapView('corridor-blueprint')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              mapView === 'corridor-blueprint'
                ? 'bg-[#141923] text-white'
                : 'text-[#252932] hover:text-[#111318]'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Transit &amp; Corridor Schematic</span>
          </button>
        </div>
      </div>

      {/* Map Viewport */}
      <div className="relative border-b border-[#D8D2C5] bg-white">
        {mapView === 'google-embed' ? (
          <div>
            <div
              className={compact ? 'aspect-[16/9] w-full' : 'aspect-[16/10] min-h-[340px] w-full'}
            >
              <iframe
                title="Interactive Google Map - Westgate Las Vegas Resort & Casino at 3000 Paradise Rd"
                src={BUSINESS_INFO.links.googleMapsEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D2C5] bg-[#F7F5F0] px-5 py-3.5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2 text-[#252932]">
                <MapPin className="h-4 w-4 text-[#7A560C]" />
                <span className="font-bold text-[#111318] tabular-nums">
                  {BUSINESS_INFO.coordinates.display}
                </span>
                <span className="text-[#454B57]">·</span>
                <span className="font-medium text-[#252932]">
                  Plus Code: {BUSINESS_INFO.address.plusCode}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.address.full, 'address')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-3 py-1.5 text-xs font-bold text-[#111318] transition hover:border-[#141923]"
                >
                  {copiedKey === 'address' ? (
                    <Check className="h-3.5 w-3.5 text-[#7A560C]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#7A560C]" />
                  )}
                  <span>{copiedKey === 'address' ? 'Copied Address' : 'Copy Address'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.address.plusCode, 'plus')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CFC8BB] bg-white px-3 py-1.5 text-xs font-bold text-[#111318] transition hover:border-[#141923]"
                >
                  {copiedKey === 'plus' ? (
                    <Check className="h-3.5 w-3.5 text-[#7A560C]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#7A560C]" />
                  )}
                  <span>{copiedKey === 'plus' ? 'Copied Plus Code' : 'Copy Plus Code'}</span>
                </button>
                <a
                  href={BUSINESS_INFO.links.googleMapsListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#141923] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#232B3A]"
                >
                  <span>Full Google Maps Listing</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-6">
            <div className="overflow-hidden rounded-lg border border-[#CFC8BB] bg-[#FAF8F4] p-3">
              <svg
                viewBox="0 0 680 430"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Interactive Las Vegas Paradise Road, Strip, Monorail, Vegas Loop, LVCC and Airport schematic map"
              >
                {/* Clean Architectural Map Grid */}
                <g stroke="#E5E0D5" strokeWidth="1">
                  {[60, 120, 180, 240, 300, 360].map((y) => (
                    <line key={`hy-${y}`} x1="0" y1={y} x2="680" y2={y} />
                  ))}
                  {[100, 200, 300, 400, 500, 600].map((x) => (
                    <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="430" />
                  ))}
                </g>

                {/* Las Vegas Country Club Fairway Zone (East) */}
                <rect
                  x="500"
                  y="150"
                  width="162"
                  height="140"
                  rx="10"
                  fill="#E4EFE7"
                  stroke="#86A88F"
                  strokeDasharray="4 4"
                />
                <text
                  x="581"
                  y="224"
                  textAnchor="middle"
                  fill="#1E3A28"
                  fontSize="12"
                  fontWeight="700"
                >
                  LAS VEGAS COUNTRY CLUB
                </text>

                {/* Major Arterials: Las Vegas Strip (West) & Paradise Rd (Center) */}
                <path
                  d="M 170 25 L 170 405"
                  stroke="#D3CCC0"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <text
                  x="148"
                  y="345"
                  fill="#252932"
                  fontSize="12"
                  fontWeight="700"
                  transform="rotate(-90 148 345)"
                >
                  LAS VEGAS BLVD (THE STRIP)
                </text>

                <path
                  d="M 440 35 L 440 405"
                  stroke="#DFC484"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <text
                  x="464"
                  y="358"
                  fill="#7A560C"
                  fontSize="12"
                  fontWeight="700"
                  transform="rotate(-90 464 358)"
                >
                  PARADISE RD CORRIDOR
                </text>

                {/* Elvis Presley Blvd Cross-Connector (1 Block to Strip) */}
                <path
                  d="M 170 165 L 495 165"
                  stroke="#D3CCC0"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <text x="255" y="153" fill="#111318" fontSize="12" fontWeight="700">
                  1 BLOCK TO STRIP
                </text>

                {/* Las Vegas Monorail Line */}
                <path
                  d="M 300 400 L 345 275 L 345 145 L 280 95"
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth="3.5"
                  strokeDasharray="7 5"
                />
                <text x="252" y="322" fill="#0369A1" fontSize="12" fontWeight="700">
                  LAS VEGAS MONORAIL
                </text>

                {/* Vegas Loop EV Tunnel */}
                <path
                  d="M 190 140 Q 320 225 385 225 T 440 278"
                  fill="none"
                  stroke="#047857"
                  strokeWidth="3.5"
                  strokeDasharray="4 4"
                />
                <text x="235" y="248" fill="#047857" fontSize="12" fontWeight="700">
                  VEGAS LOOP EV TUNNEL
                </text>

                {/* Interactive Landmark Nodes */}
                {SCHEMATIC_NODES.map((node) => {
                  const isWestgate = node.id === 'westgate-hub'
                  const isSelected = activeNodeId === node.id
                  return (
                    <g
                      key={node.id}
                      onClick={() => {
                        setActiveNodeId(node.id)
                        if (node.originQuery) {
                          setCustomOrigin(node.originQuery)
                          setTravelMode(node.mode)
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isWestgate ? 14 : isSelected ? 11 : 8.5}
                        fill={isWestgate ? '#141923' : isSelected ? '#7A560C' : '#FFFFFF'}
                        stroke={isWestgate ? '#B88619' : '#141923'}
                        strokeWidth={isSelected ? 3 : 2}
                      />
                      <text
                        x={node.x}
                        y={node.y - (isWestgate ? 20 : 14)}
                        textAnchor="middle"
                        fill="#111318"
                        fontSize={isWestgate ? '13' : '12'}
                        fontWeight="800"
                        paintOrder="stroke"
                        stroke="#FAF8F4"
                        strokeWidth="4.5"
                        strokeLinejoin="round"
                      >
                        {isWestgate ? 'WESTGATE LAS VEGAS' : node.distance}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            {/* Selected Blueprint Pin Summary */}
            <div className="mt-4 flex flex-col justify-between gap-4 rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-[#7A560C]" />
                  <span className="text-xs font-bold text-[#7A560C] uppercase">
                    {activeNode.distance}
                  </span>
                </div>
                <p className="mt-1 font-serif text-xl font-bold text-[#111318]">
                  {activeNode.name}
                </p>
                <p className="mt-0.5 text-sm text-[#252932]">{activeNode.subtitle}</p>
              </div>
              <a
                href={buildGoogleDirectionsUrl(activeNode.originQuery, activeNode.mode)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#141923] px-4 py-2.5 text-xs font-bold text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
              >
                <Navigation className="h-4 w-4 text-[#E8C56B]" />
                <span>Route From Here</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Multi-Origin Turn-by-Turn Route Planner */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase">
              Turn-by-Turn Directions Launcher
            </p>
            <h4 className="mt-1 font-serif text-2xl font-bold text-[#111318]">
              Choose Starting Point &amp; Travel Mode
            </h4>
          </div>

          {/* Travel Mode Switcher */}
          <div
            className="inline-flex rounded-md border border-[#CFC8BB] bg-[#F7F5F0] p-1"
            role="group"
            aria-label="Travel mode"
          >
            {[
              { id: 'driving' as const, label: 'Drive', icon: Car },
              { id: 'walking' as const, label: 'Walk', icon: Footprints },
              { id: 'transit' as const, label: 'Transit', icon: Train },
            ].map((m) => {
              const Icon = m.icon
              const active = travelMode === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setTravelMode(m.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? 'bg-[#141923] text-white'
                      : 'text-[#252932] hover:text-[#111318]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{m.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Preset Origin Buttons */}
        <div className="flex flex-wrap gap-2">
          {VERIFIED_DIRECTION_ORIGINS.map((preset) => {
            const isSelected = !customOrigin.trim() && selectedPresetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  isSelected
                    ? 'bg-[#141923] text-white'
                    : 'border border-[#CFC8BB] bg-[#F7F5F0] text-[#111318] hover:border-[#141923]'
                }`}
              >
                {preset.id === 'live-gps' && <LocateFixed className="h-4 w-4" />}
                <span>{preset.shortLabel}</span>
                <span className="text-xs font-normal opacity-90 tabular-nums">
                  ({preset.verifiedDistance})
                </span>
              </button>
            )
          })}
        </div>

        {/* Custom Origin Input */}
        <div>
          <label
            htmlFor="directions-custom-origin"
            className="block text-xs font-bold tracking-[0.08em] text-[#111318] uppercase"
          >
            Or Enter Custom Starting Address / Hotel / Landmark (Leave Blank for Live GPS)
          </label>
          <input
            id="directions-custom-origin"
            type="text"
            value={customOrigin}
            onChange={(e) => setCustomOrigin(e.target.value)}
            placeholder="e.g., Bellagio Las Vegas, Allegiant Stadium, or LAS Terminal 3..."
            className="mt-1.5 w-full rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-sm font-medium text-[#111318] placeholder:text-[#454B57] focus:border-[#141923] focus:outline-none"
          />
        </div>

        {/* Active Route Guidance Banner */}
        <div className="rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold text-[#111318]">
              Route:{' '}
              <span className="text-[#7A560C]">
                {customOrigin.trim() ? customOrigin.trim() : selectedPreset.label}
              </span>{' '}
              → <span className="text-[#111318]">3000 Paradise Rd, Las Vegas, NV 89109</span>
            </p>
            <span className="rounded-md border border-[#CFC8BB] bg-white px-3 py-0.5 text-xs font-bold text-[#141923] uppercase">
              {travelMode} mode
            </span>
          </div>
          {!customOrigin.trim() && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#252932]">
              {selectedPreset.verifiedNote}
            </p>
          )}
        </div>

        {/* Launch Buttons: Google Maps + Apple Maps + Copy Coordinates */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={googleDirectionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#141923] px-4 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
          >
            <Navigation className="h-4 w-4 text-[#E8C56B]" />
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <a
            href={appleDirectionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-4 py-3 text-xs font-bold tracking-wide text-[#111318] uppercase transition hover:border-[#141923] sm:text-sm"
          >
            <Compass className="h-4 w-4 text-[#7A560C]" />
            <span>Open in Apple Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() =>
              handleCopy(
                `${BUSINESS_INFO.coordinates.lat}, ${BUSINESS_INFO.coordinates.lng}`,
                'coords',
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-4 py-3 text-xs font-bold text-[#111318] tabular-nums transition hover:border-[#141923] sm:col-span-2 sm:text-sm lg:col-span-1"
          >
            {copiedKey === 'coords' ? (
              <Check className="h-4 w-4 text-[#7A560C]" />
            ) : (
              <Copy className="h-4 w-4 text-[#7A560C]" />
            )}
            <span>
              {copiedKey === 'coords'
                ? 'GPS Coordinates Copied'
                : `Copy GPS (${BUSINESS_INFO.coordinates.lat.toFixed(4)}, ${BUSINESS_INFO.coordinates.lng.toFixed(4)})`}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
