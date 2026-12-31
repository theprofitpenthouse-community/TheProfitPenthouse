import { useState, type ReactNode } from 'react'
import { ChevronDown, Globe, Mail } from 'lucide-react'
import { AnchorButton, Heading, Reveal, Section } from './ui'
import { Logo } from './Nav'
import { siteConfig } from '../config'
import { track } from '../lib/analytics'
import { AFFILIATE_DISCLOSURE } from './Toolkit'

export function Founder() {
  return (
    <Section id="founder" labelledBy="founder-title">
      <div aria-hidden className="mx-auto mb-14 h-px w-full max-w-md bg-gradient-to-r from-transparent via-gold/70 to-transparent md:mb-16" />
      <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-[15rem] sm:max-w-[18rem]">
            <div className="relative h-full overflow-hidden rounded-full foil-ring foil-ring-2 bg-gradient-to-b from-[#1c1519] to-ink shadow-gold">
              {siteConfig.founderImage ? (
                <img src={siteConfig.founderImage} alt="Shantae, founder of The Profit Penthouse" loading="lazy" className="h-full w-full rounded-full object-cover object-[50%_35%]" width={900} height={900} />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <span className="script-accent text-[8rem] text-blush">S</span>
                  <span className="relative mt-4 rounded-full foil-ring px-3 py-1 text-[11px] font-bold uppercase tracking-wider foil-text">Founder photo</span>
                  <span className="mt-2 text-xs text-white/40">Set <code>founderImage</code> in src/config.ts</span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xs font-bold uppercase tracking-[0.22em] foil-text">Meet your founder</p>
          <h2 id="founder-title" className="display-lg mt-4 text-white">Hey Girl, I’m Shantae.</h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-white/75">
            <p>I’m a self-taught forex and futures trader. I spent years watching tutorials, making expensive mistakes and learning why discipline matters just as much as strategy.</p>
            <p>I know what it’s like to figure it all out on your own while balancing work and real life. That’s why I created The Profit Penthouse: a place where women can start with the basics, ask questions and grow without feeling intimidated.</p>
            <p className="font-semibold text-white">I won’t promise you overnight success. I’ll help you learn with structure and discipline.</p>
          </div>
          <div className="mt-8">
            <p className="script-accent text-6xl text-blush sm:text-7xl">Shantae</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-white/50">Founder, The Profit Penthouse</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

const faqs: [string, ReactNode][] = [
  ['Is the Trading Roadmap really free?', 'Yes. The Roadmap and the Skool community are both free, and you don’t need a card.'],
  ['Do I need any trading experience?', 'No. The first lessons start at the very beginning and explain each new word in plain English.'],
  ['Do I need money or a trading account to start?', 'No. You can practice on a demo account, which uses pretend money. Learn first, then decide whether trading real money is right for you.'],
  ['What’s the difference between forex and futures?', 'Forex is trading one currency against another, like the euro and the US dollar. Futures are contracts based on the price of something, like gold or a stock index. The free lessons cover both.'],
  ['What do I get if I pay for the Inner Circle?', 'The Inner Circle is $67 a month. It adds the Penthouse Suite, full self-paced lessons, workbooks, live Q&A, webinars with replays, guided chart analysis and live backtesting. You can cancel in Skool.'],
  [
    'Can men join this community?',
    <>
      The Profit Penthouse is exclusively for women. If you’re a man looking for a trading community, I recommend{' '}
      <a href="https://cctrendpro.com/ref/theprofitpenthouse" target="_blank" rel="sponsored noopener" className="font-semibold text-blush underline underline-offset-4 hover:text-gold">
        CC Trend Pro
      </a>.
    </>,
  ],
  [
    'Will I get trade signals or a guaranteed profit?',
    <>
      No. We teach you to read the charts and make your own decisions. Trading involves substantial risk, and no results are guaranteed. If you want a signal service, there’s a third-party option on our{' '}
      <a href="./tools.html" className="font-semibold text-blush underline underline-offset-4 hover:text-gold">Trading Toolkit page</a>.
    </>,
  ],
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <Section id="faq" labelledBy="faq-title">
      <Heading id="faq-title" title="Beginner Questions, Answered." />
      <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.02]">
        {faqs.map(([q, a], i) => {
          const isOpen = open === i
          return (
            <div key={q}>
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => {
                    setOpen(isOpen ? null : i)
                    track('faq_interaction', { question: q, action: isOpen ? 'close' : 'open' })
                  }}
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-white transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blush sm:px-7 sm:text-lg"
                >
                  <span>{q}</span>
                  <ChevronDown size={20} aria-hidden className={`shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="px-5 pb-6 leading-relaxed text-white/70 sm:px-7">
                {a}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

function PolicyLink({ href, label }: { href: string; label: string }) {
  if (href) return <a href={href} className="hover:text-gold">{label}</a>
  return (
    <span className="cursor-not-allowed text-white/35" title="Document not published yet">
      {label} <span className="text-[10px] uppercase tracking-wider text-gold/70">(coming soon)</span>
    </span>
  )
}

const IgIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export function Footer({ affiliateDisclosure = false }: { home?: string; affiliateDisclosure?: boolean }) {
  const { legal, contactEmail, instagramHandle } = siteConfig
  // The Legal column only shows once at least one policy link is added in src/config.ts
  const hasLegal = Object.values(legal).some((v) => v.trim() !== '')
  return (
    <footer className="border-t border-white/10 bg-ink px-5 pb-10 pt-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className={`grid gap-10 ${hasLegal ? 'md:grid-cols-[1.3fr_1fr_1fr]' : 'md:grid-cols-[1.3fr_1fr]'}`}>
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">Where Women Learn to Trade With Structure, Strategy &amp; Confidence.</p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              <li>
                <a href={`https://instagram.com/${instagramHandle}`} className="inline-flex items-center gap-2 hover:text-gold" rel="noopener">
                  <IgIcon /> @{instagramHandle}
                </a>
              </li>
              <li>
                <a href="https://theprofitpenthouse.com" className="inline-flex items-center gap-2 hover:text-gold">
                  <Globe size={18} aria-hidden /> theprofitpenthouse.com
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-blush">
              <li><a href="./roadmap.html" className="hover:text-gold">Free Roadmap</a></li>
              <li><a href="./inner-circle.html" className="hover:text-gold">Inner Circle</a></li>
              <li><a href="./#founder" className="hover:text-gold">About</a></li>
              <li><a href="./tools.html" className="hover:text-gold">Trading Toolkit</a></li>
              <li><a href="./#faq" className="hover:text-gold">FAQ</a></li>
              <li>
                {contactEmail ? (
                  <a href={`mailto:${contactEmail}`} className="inline-flex items-center gap-2 hover:text-gold"><Mail size={16} aria-hidden /> Contact · {contactEmail}</a>
                ) : (
                  <a href={`https://instagram.com/${instagramHandle}`} className="hover:text-gold">Contact (DM on Instagram)</a>
                )}
              </li>
            </ul>
          </nav>
          {hasLegal && (<div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Legal</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><PolicyLink href={legal.privacy} label="Privacy Policy" /></li>
              <li><PolicyLink href={legal.terms} label="Terms & Conditions" /></li>
              <li><PolicyLink href={legal.refund} label="Refund/Cancellation Policy" /></li>
              <li><PolicyLink href={legal.riskDisclosure} label="Trading Risk Disclosure" /></li>
            </ul>
          </div>)}
        </div>
        <p className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/45">
          The Profit Penthouse provides educational content only and does not provide personalized investment advice, trade recommendations, or guarantees of financial results. Futures and forex trading involve substantial risk of loss and may not be suitable for everyone. Past performance does not guarantee future results.
        </p>
        {affiliateDisclosure && <p className="mt-3 text-xs leading-relaxed text-white/45">{AFFILIATE_DISCLOSURE}</p>}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} The Profit Penthouse. All rights reserved.</p>
          <AnchorButton href="#top" label="Back to top" className="!min-h-[40px] !px-4 !py-2 !text-[11px]" />
        </div>
      </div>
    </footer>
  )
}
