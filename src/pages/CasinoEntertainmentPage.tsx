import { Award, Dices, ExternalLink, MapPin, Music, ShieldCheck, Ticket, Trophy } from 'lucide-react'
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
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/30 bg-[#09090B] py-20 sm:py-24">
        <div className="absolute inset-0 opacity-35">
          <VerifiedImage
            src="superbook-video-wall.jpg"
            alt="Westgate Las Vegas SuperBook video wall"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/88 to-[#09090B]/62" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#09090B]/92 px-4 py-1.5 text-xs font-semibold text-[#E8CA68] sm:text-sm">
            <Dices className="h-4 w-4" />
            <span>95,000 Sq. Ft. Casino · International Theater &amp; Cabaret</span>
          </div>
          <h1 className="hero-text-shadow mt-4 max-w-4xl font-serif text-4xl font-bold text-[#FAF7F2] sm:text-6xl">
            High-Stakes Action, The Iconic SuperBook® &amp; Legendary Stage Performers
          </h1>
          <p className="hero-text-shadow mt-4 max-w-2xl text-base leading-[1.7] text-[#F2EDE4] sm:text-lg">
            From the World’s Largest Race &amp; Sports Book and nonstop table pits to Barry Manilow’s
            exclusive Las Vegas residency, Westgate delivers authentic Las Vegas excitement day and
            night.
          </p>
        </div>
      </section>

      {/* SuperBook Spotlight */}
      <section className="bg-[#111116] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 aspect-[16/9] overflow-hidden rounded-2xl border border-[#D4AF37]/35">
              <VerifiedImage
                src="superbook-video-wall.jpg"
                alt="Inside Westgate Las Vegas SuperBook"
              />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#E8CA68] uppercase sm:text-sm">
                <Trophy className="h-4 w-4 text-[#D4AF37]" />
                <span>“Best of Las Vegas” Race &amp; Sports Book</span>
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
                The Westgate SuperBook® Experience
              </h2>
              <p className="text-base leading-relaxed text-[#DDD7CB]">
                Recognized worldwide as the largest Race &amp; Sports Book on earth and home to the
                prestigious SuperContest®, the SuperBook® surrounds guests with panoramic live-game
                screens, real-time odds tickers, Super Select VIP seating, and dedicated wagering
                windows and kiosks.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.links.officialSuperBook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#E8CA68] sm:text-sm"
                >
                  <span>SuperBook® Official Page</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS_INFO.links.officialCasinoCredit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-3 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#D4AF37] sm:text-sm"
                >
                  <span>Casino Credit Application</span>
                  <ExternalLink className="h-4 w-4 text-[#D4AF37]" />
                </a>
              </div>
            </div>
          </div>

          {/* 4 Gaming Pillars */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CASINO_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#09090B] p-6 transition hover:border-[#D4AF37]/45"
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase">
                    {pillar.badge}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#DDD7CB] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-white/15 pt-4">
                  <a
                    href={pillar.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#E8CA68] uppercase hover:underline sm:text-sm"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Gaming Floor Visual Duo */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#09090B]">
              <div className="aspect-[16/9] w-full">
                <VerifiedImage
                  src="casino-table-games.jpg"
                  alt="Westgate Las Vegas table games felt"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-sm text-[#DDD7CB]">
                Classic table gaming across Westgate Las Vegas Resort &amp; Casino.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#09090B]">
              <div className="aspect-[16/9] w-full">
                <VerifiedImage
                  src="casino-slots-floor.jpg"
                  alt="Slot machines at Westgate Las Vegas Casino"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-sm text-[#DDD7CB]">
                Modern curved-screen slot banks and WOW Casino Rewards play.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Warm Alabaster Section: Live Entertainment Lineup (Every Card Illustrated) */}
      <section className="surface-light bg-[#F8F5EE] py-20 text-[#121216] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-[#5E450B] uppercase sm:text-sm">
                <Music className="h-4 w-4" />
                <span>Westgate Las Vegas Entertainment</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#121216] sm:text-5xl">
                Headliner Concerts, Magic, Cabaret &amp; Showroom History
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#2D2A26] sm:text-lg">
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selectedGenre === g
                      ? 'bg-[#121216] font-bold text-[#FAF7F2]'
                      : 'border border-[#121216]/25 bg-white text-[#2D2A26] hover:border-[#5E450B]'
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
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#121216]/15 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#121216]">
                    <VerifiedImage
                      src={show.image}
                      alt={`${show.title} at Westgate Las Vegas Resort & Casino`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#09090B]/95 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#E8CA68] uppercase backdrop-blur-sm">
                      <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {show.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#433E37]">
                      <MapPin className="h-3.5 w-3.5 text-[#5E450B]" />
                      <span>{show.venueNote}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#121216]">
                      {show.title}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-[#5E450B]">{show.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#2D2A26] sm:text-base">
                      {show.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#121216]/12 bg-[#FAF8F3] px-6 py-4">
                  <a
                    href={show.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#121216] uppercase transition hover:text-[#5E450B] sm:text-sm"
                  >
                    <Ticket className="h-4 w-4 text-[#5E450B]" />
                    <span>Official Show &amp; Ticket Info</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Responsible Gaming Notice */}
          <div className="mt-12 flex items-start gap-3.5 rounded-xl border border-[#121216]/15 bg-white p-5 text-sm leading-relaxed text-[#2D2A26]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#5E450B]" />
            <p>
              <strong className="font-bold text-[#121216]">Responsible Gaming Commitment:</strong>{' '}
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
