import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import { AnchorButton, Heading, Reveal } from './ui'
import { destination, links } from '../config'
import { track } from '../lib/analytics'

export const includes = [
  'The Penthouse Suite: trading dashboard, journal, risk calculator and analysis tools',
  'Self-paced beginner-friendly lessons',
  'Workbooks and charting exercises',
  'Live Q&A, webinars and replays',
  'Guided chart analysis and live backtesting',
  'Women-only community and accountability',
]

export function Pricing() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          track('pricing_section_view')
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} id="membership" aria-labelledby="pricing-title" className="relative px-5 py-20 sm:px-8 md:py-28">
      <div className="relative mx-auto max-w-6xl">
        <Heading id="pricing-title" title="Want More Support Later On?" sub="The Roadmap and the Skool community above are free. The Inner Circle is our paid membership, for when you want live teaching, trading tools and more accountability." />
        <Reveal className="mx-auto max-w-xl">
          <article aria-labelledby="tier-community" className="relative flex flex-col rounded-[2rem] foil-ring foil-ring-2 bg-gradient-to-b from-[#17130d] to-ink p-7 shadow-gold sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] foil-text">Paid membership</p>
            <h3 id="tier-community" className="display-md mt-3 text-white">The Profit Penthouse Inner Circle</h3>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-[3.25rem] leading-none tracking-[0.02em] foil-text sm:text-[4rem]">$67</span>
              <span className="text-base font-semibold text-white/60">/ month</span>
            </p>
            <p className="mt-2 text-sm text-white/50">Cancel anytime in Skool. Live sessions begin February 7, 2027.</p>
            <p className="mt-5 leading-relaxed text-white/75">One membership with everything inside, for both forex and futures.</p>
            <ul className="mt-7 space-y-3">
              {includes.map((f) => (
                <li key={f} className="flex gap-3 text-white/85">
                  <Check size={18} className="foil-icon mt-0.5 shrink-0" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="pt-9">
              <AnchorButton href={links.innerCircle} label="Explore the Inner Circle" className="w-full" />
              <p className="mt-4 text-center text-white/65">
                Ready now?{' '}
                <a href={destination('waitlist')} onClick={() => track('waitlist_cta_click', { location: 'pricing_card' })} className="inline-block py-1 font-semibold text-blush underline underline-offset-4 hover:text-white">
                  Join the Inner Circle
                </a>
              </p>
            </div>
          </article>
        </Reveal>
        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-white/50">
          Education only. No live trading, trade signals or personalized investment advice.
        </p>
      </div>
    </section>
  )
}
