import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, BookOpen, Brain, CandlestickChart, Compass, Download, HeartHandshake, Layers, PlayCircle, Repeat, ShieldCheck, Shuffle, Users,
} from 'lucide-react'
import { Shell } from './components/Shell'
import { Footer } from './components/Closing'
import { KitForm } from './components/KitForm'
import { siteConfig } from './config'
import { Reveal, Section } from './components/ui'
import founderPhoto from './assets/shantae.webp'

/** Free Roadmap community on Skool (women-only, requests approved). */
const ROADMAP_COMMUNITY = 'https://www.skool.com/trading-roadmap-for-busy-women-6128/about'
/** "Ready to Go All In?" goes to the existing homepage — never checkout, never back to /roadmap. */
const HOMEPAGE = 'https://theprofitpenthouse.com'
const MEN_ALTERNATIVE = 'https://cctrendpro.com/ref/theprofitpenthouse'

const pains = [
  { icon: Layers, title: 'Information overload', body: 'Hours of videos, threads and indicators, and you still don’t know what to learn first.' },
  { icon: Shuffle, title: 'Strategy hopping', body: 'A new strategy every week, and none of them gets a fair test before you move on.' },
  { icon: Repeat, title: 'No structure', body: 'No plan, no routine and no one learning alongside you, so you keep starting over.' },
]

const includes = [
  { icon: Download, title: 'The Beginner’s Trading Roadmap', body: 'A downloadable guide: forex vs. futures in plain English, risk-first math and a 7-day practice plan.' },
  { icon: Compass, title: 'Self-paced forex and futures fundamentals', body: 'Learn in order, on your schedule, after work or on the weekend.' },
  { icon: PlayCircle, title: 'Curated videos and audio', body: 'Hand-picked lessons you can watch or listen to, so you’re not digging through the internet.' },
  { icon: CandlestickChart, title: 'Market structure and price action', body: 'Read what price is actually doing, step by step.' },
  { icon: ShieldCheck, title: 'Risk management', body: 'Stops, position size and leverage, before any money is on the line.' },
  { icon: Brain, title: 'Trading psychology', body: 'Patience, discipline and following your own plan.' },
  { icon: HeartHandshake, title: 'A women-only learning community', body: 'A supportive space to ask questions and learn alongside other women.' },
]

const steps = [
  { n: '1', title: 'Get the free roadmap', body: 'Enter your first name and email. The roadmap arrives in your inbox.' },
  { n: '2', title: 'Join the free Roadmap community', body: 'Request to join on Skool. It’s women-only, and each request is reviewed.' },
  { n: '3', title: 'Learn at your own pace', body: 'Once your request is approved, you’ve completed the first step toward The Profit Penthouse Inner Circle.' },
]

const faqs = [
  { q: 'Is it really free?', a: 'Yes. The roadmap and the Roadmap community are both free. No card is needed.' },
  {
    q: 'Who can join the Roadmap community?',
    a: 'The community is for women only, and every request to join is reviewed and approved. The roadmap and our general education are open to anyone who wants to learn.',
    men: true,
  },
  { q: 'Do I have to keep up with a schedule?', a: 'No. Everything is self-paced, so you can learn around work and family.' },
  {
    q: 'Do I have to join the Roadmap community before the Inner Circle?',
    a: 'Yes. An approved membership in the free Roadmap community on Skool is the required first step before joining The Profit Penthouse Inner Circle. Signing up with your email alone doesn’t count. There are no lessons to finish and no waiting period: once your request is approved, you’ve met the requirement.',
  },
  { q: 'Is this mentorship or a signals group?', a: 'No. It’s free education and a learning community. We don’t send trade signals or tell you what to buy or sell.' },
  { q: 'I’m brand new. Is this for me?', a: 'Yes. The roadmap starts at the very beginning and builds one step at a time.' },
]

function CtaButton({ label = 'Get My Free Trading Roadmap' }: { label?: string }) {
  return (
    <a
      href="#get-roadmap"
      className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-rose px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.08em] text-ink shadow-glow transition duration-300 hover:shadow-glow-lg hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
    >
      {label} <ArrowRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1" />
    </a>
  )
}

function NextSteps({ firstName }: { firstName: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => { ref.current?.focus() }, [])
  return (
    <div role="status" aria-live="polite">
      <h2 ref={ref} tabIndex={-1} className="display-sm text-white outline-none">
        You’re in{firstName ? `, ${firstName}` : ''}!
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/70">
        Your roadmap is on its way. Check your inbox (and your spam or Promotions folder) for an email from The Profit Penthouse.
      </p>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-gold">Choose your next step</p>
      <div className="mt-3 space-y-4">
        <div className="rounded-2xl border border-rose/50 bg-rose/[0.08] p-5">
          <p className="flex items-center gap-2 font-bold text-white"><Users size={18} className="text-blush" aria-hidden /> Join the Free Roadmap Community</p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Request to join our free, women-only community on Skool. Once your request is approved, you’ve completed the required first step for The Profit Penthouse Inner Circle.
          </p>
          <a href={ROADMAP_COMMUNITY} target="_blank" rel="noopener" className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-rose px-6 text-sm font-extrabold uppercase tracking-[0.08em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
            Join the Free Community <ArrowRight size={18} aria-hidden />
          </a>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="flex items-center gap-2 font-bold text-white"><BookOpen size={18} className="text-gold" aria-hidden /> Ready to Go All In?</p>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            See everything The Profit Penthouse offers. Reminder: an approved membership in the free Roadmap community is required before joining the Inner Circle.
          </p>
          <a href={HOMEPAGE} className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-gold/70 px-6 text-sm font-extrabold uppercase tracking-[0.08em] text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink">
            Explore The Profit Penthouse <ArrowRight size={18} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}

/** /roadmap — Instagram landing page for the free roadmap. One conversion: the Kit opt-in. */
export default function RoadmapPage() {
  const [done, setDone] = useState<string | null>(null)
  const formId = siteConfig.forms.kitRoadmapFormId || siteConfig.forms.kitFormId

  return (
    <Shell>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-center px-5 sm:px-8">
          <span className="script-accent foil-text foil-script whitespace-nowrap text-[1.7rem] sm:text-[2rem]">The Profit Penthouse</span>
        </nav>
      </header>

      <main id="main">
        {/* Hero + opt-in */}
        <Section id="top" labelledBy="rm-title" className="!pt-10 md:!pt-16">
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blush">Free · Women-only · Start here</p>
              <h1 id="rm-title" className="display-xl mt-4 text-white">Your First Step Into The Profit Penthouse Starts Here.</h1>
              <p className="mt-5 text-lg leading-relaxed text-white/75 [text-wrap:pretty]">
                Get the free Beginner’s Trading Roadmap and join our women-only learning community. Joining the Roadmap community is the required first step before accessing The Profit Penthouse Inner Circle.
              </p>
            </Reveal>

            <div id="get-roadmap" className="glass relative scroll-mt-24 rounded-[2rem] p-6 shadow-glow sm:p-8">
              {done !== null ? (
                <NextSteps firstName={done} />
              ) : (
                <>
                  <h2 className="display-sm text-white">Get your free roadmap</h2>
                  <p className="mt-2 text-sm text-white/60">Enter your first name and email, and it goes straight to your inbox.</p>
                  <div className="mt-6">
                    <KitForm
                      formId={formId}
                      button="Get My Free Trading Roadmap"
                      success="Check your email for your roadmap."
                      location="roadmap_landing"
                      onSuccess={(name) => setDone(name)}
                    />
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-white/45">
                    You’ll get the roadmap plus occasional emails from The Profit Penthouse; unsubscribe anytime. Joining the Roadmap community on Skool is a separate step.
                  </p>
                </>
              )}
            </div>
          </div>
        </Section>

        {/* Pain points */}
        <Section labelledBy="rm-pain" className="!py-16 md:!py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="rm-pain" className="display-lg text-white">Sound familiar?</h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {pains.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.06} className="glass rounded-3xl p-6">
                <li className="list-none">
                  <Icon size={24} className="text-blush" aria-hidden />
                  <p className="mt-4 font-display text-2xl tracking-wide text-white">{title}</p>
                  <p className="mt-2 leading-relaxed text-white/70">{body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mx-auto mt-10 max-w-2xl text-center">
            <p className="text-lg leading-relaxed text-white/75">You don’t need more content. You need a clear order to learn in and a place to practice it.</p>
          </Reveal>
        </Section>

        {/* What's included */}
        <Section labelledBy="rm-free" className="!py-16 md:!py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="rm-free" className="display-lg text-white">What you get, free</h2>
            <p className="mt-4 text-white/65">Free education and a learning community. Not mentorship, and never trade signals.</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {includes.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.05} className="glass rounded-3xl p-6">
                <li className="flex list-none gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose/15 text-blush"><Icon size={19} aria-hidden /></span>
                  <p className="leading-relaxed text-white/70"><span className="block font-bold text-white">{title}</span>{body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 text-center"><CtaButton /></div>
        </Section>

        {/* How it works */}
        <Section labelledBy="rm-steps" className="!py-16 md:!py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="rm-steps" className="display-lg text-white">How it works</h2>
          </Reveal>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06} className="glass rounded-3xl p-6">
                <li className="list-none">
                  <span className="font-display text-5xl text-gold">{s.n}</span>
                  <p className="mt-2 font-bold text-white">{s.title}</p>
                  <p className="mt-2 leading-relaxed text-white/70">{s.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Section>

        {/* Creator intro */}
        <Section labelledBy="rm-hi" className="!py-16 md:!py-20">
          <div className="glass grid items-center gap-8 rounded-[2rem] p-6 sm:p-10 md:grid-cols-[260px_1fr]">
            <img src={founderPhoto} alt="Shantae, founder of The Profit Penthouse" width={900} height={900} loading="lazy" className="mx-auto aspect-square w-48 rounded-3xl object-cover object-[50%_35%] md:w-full" />
            <Reveal>
              <h2 id="rm-hi" className="display-md text-white">Hi, I’m Shantae.</h2>
              <p className="mt-4 leading-relaxed text-white/75">
                I’m a trader who has spent about ten years learning the forex and futures markets, and I know how overwhelming the beginning can be. I built The Profit Penthouse so women can learn with structure instead of hype, one step at a time, around real life.
              </p>
              <p className="mt-3 leading-relaxed text-white/75">The roadmap is where I’d want you to start.</p>
              <p className="script-accent mt-4 text-3xl text-blush">Peace &amp; Profits, Shantae</p>
            </Reveal>
          </div>
        </Section>

        {/* FAQ */}
        <Section labelledBy="rm-faq" className="!py-16 md:!py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="rm-faq" className="display-lg text-white">Questions</h2>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="glass group rounded-2xl p-5 open:border-rose/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush">
                  {f.q} <span aria-hidden className="text-blush transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-white/70">{f.a}</p>
                {f.men && (
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    Men looking for a trading community may prefer <a href={MEN_ALTERNATIVE} rel="noopener" className="text-blush underline underline-offset-4">CC Trend Pro</a>, a separate third-party service.
                  </p>
                )}
              </details>
            ))}
          </div>
        </Section>

        {/* Final CTA */}
        <Section labelledBy="rm-final" className="!pb-20 !pt-6">
          <Reveal className="glass mx-auto max-w-3xl rounded-[2rem] p-8 text-center sm:p-12">
            <h2 id="rm-final" className="display-md text-white">Start with the roadmap.</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">It’s free, it’s self-paced, and it’s the first step into The Profit Penthouse.</p>
            <div className="mt-8"><CtaButton /></div>
          </Reveal>
          <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-white/40">
            Education only, not financial advice. Trading forex and futures involves substantial risk of loss and isn’t suitable for everyone. Examples are hypothetical. No results are promised.
          </p>
        </Section>
      </main>
      <Footer home="./" />
    </Shell>
  )
}
