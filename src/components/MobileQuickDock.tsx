import { Calendar, Navigation, Phone } from 'lucide-react'
import { BUSINESS_INFO } from '../data/resortData'

interface MobileQuickDockProps {
  onOpenBooking: () => void
}

export function MobileQuickDock({ onOpenBooking }: MobileQuickDockProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/35 bg-[#09090B]/95 px-3 py-2.5 shadow-2xl backdrop-blur-md lg:hidden"
      role="region"
      aria-label="Mobile quick actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS_INFO.phone.href}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#111116] px-2.5 py-2.5 text-xs font-medium text-[#FAF7F2] transition active:scale-[0.98]"
        >
          <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Call Desk</span>
        </a>

        <a
          href={BUSINESS_INFO.links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#111116] px-2.5 py-2.5 text-xs font-medium text-[#FAF7F2] transition active:scale-[0.98]"
        >
          <Navigation className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Directions</span>
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-[#D4AF37] px-2.5 py-2.5 text-xs font-bold tracking-wide text-[#09090B] uppercase transition active:scale-[0.98]"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Rates</span>
        </button>
      </div>
    </div>
  )
}
