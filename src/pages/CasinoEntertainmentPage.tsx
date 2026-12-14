import { Dices, ExternalLink, MapPin, Music, ShieldCheck, Ticket, Trophy } from 'lucide-react'
import { useState } from 'react'
import { VerifiedImage } from '../components/VerifiedImage'
import { BUSINESS_INFO, ENTERTAINMENT_LINEUP } from '../data/resortData'

const CASINO_PILLARS = [
  {
    title: 'Westgate SuperBook®',
    badge: 'World’s Largest Race & Sports Book',
    description:
      'Featuring a sweeping panoramic HD video wall, Super Select VIP seating, full-service SuperBook Bar, SuperBook Mobile App, and home of the world-renowned SuperContest®.',
    link: BUSINESS_INFO.links.officialSuperBook,
    linkLabel: 'Explore SuperBook®',
  },
  {
    title: 'Slots & Video Poker',
    badge: '95,000 Sq. Ft. Gaming Floor',
    description:
      'Hundreds of state-of-the-art video reel machines, high-limit denominations, progressive jackpots, and multi-hand video poker terminals across a classic chandelier-lit casino floor.',
    link: BUSINESS_INFO.links.officialCasino,
    linkLabel: 'Slots & Video Poker',
  },
  {
    title: 'Table Games & Poker Room',
    badge: 'Live Dealers & Tournaments',
    description:
      'Ante up at blackjack, baccarat, craps, roulette, and specialty table pits, or take a seat inside the dedicated Westgate Las Vegas Poker Room for cash action and scheduled poker events.',
    link: BUSINESS_INFO.links.officialCasino,
    linkLabel: 'Table Games & Poker',
  },
  {
    title: 'WOW Casino Rewards & Credit',
    badge: 'World of Westgate Member Perks',
    description:
      'Earn Free Slot Play, resort dining comps, tier credits, and gift giveaway entries with World of Westgate (WOW) Casino Rewards, plus pre-arrival Casino Credit privileges and dedicated Casino Hosts.',
    link: BUSINESS_INFO.links.officialRewards,
    linkLabel: 'WOW Rewards Program',
  },
]

export function CasinoEntertainmentPage() {
  const [selectedGenre, setSelectedGenre] = useState<string>('All')
  const genres = ['All', ...Array.from(new Set(ENTERTAINMENT_LINEUP.map((s) => s.category)))]

  const visibleShows =
    selectedGenre === 'All'
      ? ENTERTAINMENT_LINEUP
      : ENTERTAINMENT_LINEUP.filter((s) => s.category === selectedGenre)

  return (
    <div>
      {/* Clean Split Header */}
      <section className="border-b border-[#D8D2C5] bg-[#F7F5F0] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-white px-3.5 py-1.5 text-xs font-bold text-[#7A560C] uppercase sm:text-sm">
              <Dices className="h-4 w-4" />
              <span>95,000 Sq. Ft. Casino · International Theater &amp; Cabaret</span>
            </div>
            <h1 className="mt-3.5 font-serif text-4xl leading-[1.14] font-bold text-[#111318] sm:text-5xl">
              High-Stakes Action, The Iconic SuperBook® &amp; Legendary Stage Performers
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#252932] sm:text-lg">
              From the World’s Largest Race &amp; Sports Book and nonstop table pits to Barry
              Manilow’s exclusive Las Vegas residency, Westgate delivers authentic Las Vegas
              excitement day and night.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#CFC8BB] bg-white shadow-sm">
              <div className="aspect-[16/10] w-full">
                <VerifiedImage
                  src="superbook-video-wall.jpg"
                  alt="Westgate Las Vegas SuperBook video wall"
                  priority
                />
              </div>
              <p className="border-t border-[#E5E0D5] px-4 py-2.5 text-xs font-semibold text-[#252932]">
                Westgate SuperBook® - World’s Largest Race &amp; Sports Book
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SuperBook Spotlight & 4 Gaming Pillars */}
      <section className="border-b border-[#D8D2C5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                <Trophy className="h-4 w-4" />
                <span>“Best of Las Vegas” Race &amp; Sports Book</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#111318] sm:text-4xl">
                The Westgate SuperBook® Experience
              </h2>
              <p className="text-base leading-relaxed text-[#252932]">
                Recognized worldwide as the largest Race &amp; Sports Book on earth and home to the
                prestigious SuperContest®, the SuperBook® surrounds guests with panoramic live-game
                screens, real-time odds tickers, Super Select VIP seating, and dedicated wagering
                windows and kiosks.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={BUSINESS_INFO.links.officialSuperBook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#141923] px-5 py-3 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#232B3A] sm:text-sm"
                >
                  <span>SuperBook® Official Page</span>
                  <ExternalLink className="h-4 w-4 text-[#E8C56B]" />
                </a>
                <a
                  href={BUSINESS_INFO.links.officialCasinoCredit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#CFC8BB] bg-[#F7F5F0] px-4 py-3 text-xs font-bold text-[#111318] transition hover:border-[#141923] sm:text-sm"
                >
                  <span>Casino Credit Application</span>
                  <ExternalLink className="h-4 w-4 text-[#7A560C]" />
                </a>
              </div>
            </div>

            {/* Gaming Floor Visual Duo */}
            <div className="lg:col-span-6 grid gap-5 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-[#F7F5F0]">
                <div className="aspect-[4/3] w-full border-b border-[#D8D2C5]">
                  <VerifiedImage
                    src="casino-table-games.jpg"
                    alt="Westgate Las Vegas table games felt"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-bold text-[#111318] sm:text-sm">
                  Classic table gaming across Westgate Casino.
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-lg border border-[#D8D2C5] bg-[#F7F5F0]">
                <div className="aspect-[4/3] w-full border-b border-[#D8D2C5]">
                  <VerifiedImage
                    src="casino-slots-floor.jpg"
                    alt="Slot machines at Westgate Las Vegas Casino"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-bold text-[#111318] sm:text-sm">
                  Modern slot banks &amp; WOW Casino Rewards play.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4 Gaming Pillars */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CASINO_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-lg border border-[#D8D2C5] bg-[#F7F5F0] p-6"
              >
                <div>
                  <span className="text-xs font-bold tracking-wide text-[#7A560C] uppercase">
                    {pillar.badge}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#111318]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#252932] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#D8D2C5] pt-4">
                  <a
                    href={pillar.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#141923] uppercase hover:underline sm:text-sm"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ExternalLink className="h-4 w-4 text-[#7A560C]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Entertainment Lineup */}
      <section className="bg-[#F7F5F0] py-16 text-[#111318] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7A560C] uppercase sm:text-sm">
                <Music className="h-4 w-4" />
                <span>Westgate Las Vegas Entertainment</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#111318] sm:text-4xl">
                Headliner Concerts, Magic, Cabaret &amp; Showroom History
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252932] sm:text-lg">
                Formerly the Las Vegas Hilton where Elvis Presley set entertainment attendance
                records, Westgate continues its showbusiness tradition with world-renowned performers
                and nightly live acts.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSelectedGenre(g)}
                  className={`rounded-md px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    selectedGenre === g
                      ? 'bg-[#141923] text-white'
                      : 'border border-[#CFC8BB] bg-white text-[#111318] hover:border-[#141923]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleShows.map((show) => (
              <article
                key={show.id}
                className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#D8D2C5] bg-white shadow-sm transition hover:border-[#141923]/50"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E0D5] bg-[#EFECE4]">
                    <VerifiedImage
                      src={show.image}
                      alt={`${show.title} at Westgate Las Vegas Resort & Casino`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="tracking-wide text-[#7A560C] uppercase">
                        {show.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#454B57]">
                        <MapPin className="h-3.5 w-3.5 text-[#7A560C]" />
                        {show.venueNote}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-[#111318]">
                      {show.title}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-[#454B57]">{show.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#252932] sm:text-base">
                      {show.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#E5E0D5] bg-[#FAF8F4] px-6 py-4">
                  <a
                    href={show.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#141923] uppercase transition hover:text-[#7A560C] sm:text-sm"
                  >
                    <Ticket className="h-4 w-4 text-[#7A560C]" />
                    <span>Official Show &amp; Ticket Info</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Responsible Gaming Notice */}
          <div className="mt-12 flex items-start gap-3.5 rounded-lg border border-[#D8D2C5] bg-white p-5 text-sm leading-relaxed text-[#252932]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#7A560C]" />
            <p>
              <strong className="font-bold text-[#111318]">Responsible Gaming Commitment:</strong>{' '}
              Westgate Las Vegas Resort &amp; Casino promotes responsible gaming. Guests must be 21
              years of age or older to wager on the casino floor or inside the Westgate SuperBook®.
              Official Win/Loss Statement requests and Responsible Gaming resources are published on
              the official Westgate Casino portal.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
