import { Calendar, Navigation, Phone } from 'lucide-react'
import { BUSINESS_INFO } from '../data/resortData'

interface MobileQuickDockProps {
  onOpenBooking: () => void
}

export function MobileQuickDock({ onOpenBooking }: MobileQuickDockProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#CFC8BB] bg-white px-3 py-2.5 shadow-xl lg:hidden"
      role="region"
      aria-label="Mobile quick actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS_INFO.phone.href}
          className="flex items-center justify-center gap-1.5 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-2.5 py-2.5 text-sm font-bold text-[#111318] transition active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 text-[#7A560C]" />
          <span>Call Desk</span>
        </a>

        <a
          href={BUSINESS_INFO.links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-2.5 py-2.5 text-sm font-bold text-[#111318] transition active:scale-[0.98]"
        >
          <Navigation className="h-4 w-4 text-[#7A560C]" />
          <span>Directions</span>
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="flex items-center justify-center gap-1.5 rounded-md bg-[#141923] px-2.5 py-2.5 text-sm font-bold tracking-wide text-white uppercase transition active:scale-[0.98]"
        >
          <Calendar className="h-4 w-4 text-[#E8C56B]" />
          <span>Rates</span>
        </button>
      </div>
    </div>
  )
}
