import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Shell } from './components/Shell'

/** Free Roadmap community on Skool (women-only, requests approved). */
const ROADMAP_COMMUNITY = 'https://www.skool.com/trading-roadmap-for-busy-women-6128/about'
/** "Ready to Go All In?" goes to the homepage. */
const HOMEPAGE = 'https://theprofitpenthouse.com'

/** roadmap-thanks.html — confirmation shown after the /roadmap opt-in. Confirmation only. */
export default function RoadmapThanksPage() {
  const name = (new URLSearchParams(window.location.search).get('name') ?? '').trim().slice(0, 40)
  return (
    <Shell>
      <header className="border-b border-white/10 bg-ink/85">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-center px-5">
          <a href="https://theprofitpenthouse.com" className="script-accent foil-text foil-script whitespace-nowrap text-[1.7rem] sm:text-[2rem]">The Profit Penthouse</a>
        </nav>
      </header>
      <main id="main" className="flex min-h-[calc(100vh-4rem)] items-start justify-center px-5 py-14 sm:items-center">
        <div className="glass w-full max-w-lg rounded-[2rem] p-7 text-center shadow-glow sm:p-10" role="status">
          <CheckCircle2 size={36} className="foil-icon mx-auto" aria-hidden />
          <h1 className="display-lg mt-4 text-white">You’re in{name ? `, ${name}` : ''}!</h1>
          <p className="mt-3 leading-relaxed text-white/70">
            Check your email for your Roadmap link. If it’s not there in a few minutes, look in spam or Promotions.
          </p>
          <p className="mt-3 leading-relaxed text-white/70">
            Open the link in Safari on iPhone or Chrome on Android, so you can add the Roadmap to your home screen.
          </p>
          <div className="mt-8 space-y-3">
            <a href={ROADMAP_COMMUNITY} className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-rose px-6 text-sm font-extrabold uppercase tracking-[0.08em] text-ink shadow-glow transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
              Join the Free Roadmap Community <ArrowRight size={18} aria-hidden />
            </a>
            <a href={HOMEPAGE} className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-gold/70 px-6 text-sm font-extrabold uppercase tracking-[0.08em] text-gold transition hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
              Ready to Go All In? <ArrowRight size={18} aria-hidden />
            </a>
          </div>
        </div>
      </main>
    </Shell>
  )
}
