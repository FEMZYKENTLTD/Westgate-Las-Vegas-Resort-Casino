import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, HelpCircle, Phone, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BUSINESS_INFO, VERIFIED_FAQS } from '../data/resortData'

const FAQ_CATEGORIES = [
  'All',
  'Stay & Policies',
  'Location & Transit',
  'Casino & Dining',
  'Amenities & Accessibility',
] as const

export function FaqPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof FAQ_CATEGORIES)[number]>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(VERIFIED_FAQS[0].id)

  const filteredFaqs = useMemo(() => {
    return VERIFIED_FAQS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#D4AF37]/30 bg-[#09090B] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#111116] px-4 py-1.5 text-xs font-semibold text-[#E8CA68] sm:text-sm">
            <HelpCircle className="h-4 w-4" />
            <span>100% Verified Listing &amp; Property Answers</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base leading-[1.7] text-[#DDD7CB] sm:text-lg">
            Answers compiled strictly from Westgate Las Vegas Resort &amp; Casino’s verified Google
            Maps listing and official resort overview policies.
          </p>

          {/* Search */}
          <div className="relative mx-auto mt-8 max-w-xl">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#C8C1B4]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search check-in, Monorail, EV charging, pets, resort fee..."
              aria-label="Search verified frequently asked questions"
              className="w-full rounded-xl border border-white/20 bg-[#111116] py-3.5 pr-4 pl-11 text-sm text-[#FAF7F2] placeholder:text-[#C8C1B4] focus:border-[#D4AF37] focus:outline-none sm:text-base"
            />
          </div>

          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] font-bold text-[#09090B]'
                    : 'border border-white/20 bg-[#111116] text-[#FAF7F2] hover:border-[#D4AF37]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="surface-light bg-[#F8F5EE] py-16 text-[#121216] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-[#121216]/15 bg-white p-10 text-center">
              <p className="font-serif text-2xl font-bold">No matching questions found</p>
              <p className="mt-2 text-base text-[#2D2A26]">
                Try broadening your search terms or contact the 24-hour front desk directly.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-[#121216]/15 bg-white shadow-sm"
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <div>
                          <span className="block font-mono text-xs font-bold tracking-wider text-[#5E450B] uppercase">
                            {faq.category}
                          </span>
                          <span className="mt-1 block font-serif text-xl font-bold text-[#121216] sm:text-2xl">
                            {faq.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#5E450B] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${faq.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#121216]/12 bg-[#F8F5EE]/60 px-6 py-5 text-base leading-relaxed text-[#2D2A26]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          )}

          {/* Direct 24-Hour Front Desk Card */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#121216] p-7 text-[#FAF7F2] sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase">
                24-Hour Guest Assistance
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold">
                Need Direct Confirmation From the Front Desk?
              </h2>
              <p className="mt-1.5 text-sm text-[#DDD7CB]">
                Multilingual resort staff speak 10 languages and are available around the clock.
              </p>
            </div>
            <a
              href={BUSINESS_INFO.phone.href}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 font-mono text-sm font-bold text-[#09090B] tabular-nums transition hover:bg-[#E8CA68]"
            >
              <Phone className="h-4 w-4" />
              <span>{BUSINESS_INFO.phone.display}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
