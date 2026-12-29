import {
  BookOpen, CalendarDays, CandlestickChart, CircleHelp, Download, HeartHandshake, Layers, Repeat, ShieldCheck, Shuffle, Smartphone,
} from 'lucide-react'
import { Shell } from './components/Shell'
import { Footer } from './components/Closing'
import { KitForm } from './components/KitForm'
import { siteConfig } from './config'
import { Reveal, Section } from './components/ui'
import founderPhoto from './assets/shantae.webp'
import shotHome from './assets/roadmap-home.webp'
import shotWeek from './assets/roadmap-week.webp'
import shotLesson from './assets/roadmap-lesson.webp'

const MEN_ALTERNATIVE = 'https://cctrendpro.com/ref/theprofitpenthouse'

const pains = [
  { icon: Layers, title: 'Information overload', body: 'Hours of videos, threads and indicators, and you still don’t know what to learn first.' },
  { icon: Shuffle, title: 'Strategy hopping', body: 'A new strategy every week, and none of them gets a fair test before you move on.' },
  { icon: Repeat, title: 'No structure', body: 'No plan, no routine and no one learning alongside you, so you keep starting over.' },
]

const includes = [
  { icon: CalendarDays, title: 'A study week built around yours', body: 'Tell it how much time you have and which days are free. It plans your lessons, and a missed day just moves to the next one.' },
  { icon: ShieldCheck, title: 'Risk first, demo always', body: 'You learn to protect your money before you read a single chart, and every exercise is done on a demo account.' },
  { icon: CandlestickChart, title: '12 short interactive lessons', body: 'From your first candle to market structure and smart money concepts, on charts that show both directions.' },
  { icon: CircleHelp, title: 'Quick checks and chart practice', body: 'A question and a hands-on task in every lesson, so you know it before you move on.' },
  { icon: Smartphone, title: 'Made for your phone', body: 'Add the Roadmap to your home screen on iPhone or Android and open your lessons with one tap.' },
  { icon: BookOpen, title: 'Trading words, A to Z', body: 'Plain-English meanings you can search whenever a word slips.' },
  { icon: Download, title: 'Bonus ebook', body: 'The Beginner Trading Roadmap PDF, with forex vs. futures in plain English, a 7-day practice plan and worksheets.' },
  { icon: HeartHandshake, title: 'A women-only learning community', body: 'A free, supportive space to ask questions and learn alongside other women.' },
]

const shots = [
  { src: shotWeek, alt: 'My week screen with lessons planned on the days you choose' },
  { src: shotHome, alt: 'Lessons screen showing progress through 12 lessons as pink candles' },
  { src: shotLesson, alt: 'Lesson screen with a pink candlestick chart' },
]

const steps = [
  { n: '1', title: 'Get your free access', body: 'Enter your first name and email, and your Roadmap opens right away.' },
  { n: '2', title: 'Build your week', body: 'Answer three quick questions and choose the days that work for you.' },
  { n: '3', title: 'Learn alongside other women', body: 'Work through the lessons at your pace, and join the free Roadmap community for support. Each request is reviewed.' },
]

const faqs = [
  { q: 'Is it really free?', a: 'Yes. The interactive Roadmap, the bonus ebook and the Roadmap community are all free. No card is needed.' },
  { q: 'Do I need to download an app?', a: 'No app store needed. The Roadmap opens in your phone’s browser, and you can add it to your home screen in a few taps. The steps are inside.' },
  { q: 'Will my progress be saved?', a: 'Yes, on the phone or computer you use. There’s no account to create, so your progress can be lost if you switch browsers or clear your browser data. A progress code inside lets you back it up or move it.' },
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
  { q: 'I’m brand new. Is this for me?', a: 'Yes. It starts at the very beginning and builds one step at a time. If you’ve already started and keep losing, it gives you a path for that too.' },
]

/** After Kit has the signup, open the Roadmap right away. The name stays in this browser so the Roadmap can greet her. */
function openRoadmap(name: string) {
  try {
    const key = 'tpp-trading-roadmap-v2'
    const saved = { stage: null, mins: null, days: [], built: false, learn: {}, prac: {}, last: null, ...JSON.parse(localStorage.getItem(key) ?? '{}') }
    localStorage.setItem(key, JSON.stringify({ ...saved, name: name.slice(0, 40), joined: 1 }))
  } catch { /* storage blocked: the link below still opens the Roadmap */ }
  window.setTimeout(() => window.location.assign('/roadmap/access/?from=signup'), 400)
}

/** /roadmap — Instagram landing page for the free roadmap. One conversion: the Kit opt-in. */
export default function RoadmapPage() {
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
            <Reveal className="text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blush">Free · Women-only · Start here</p>
              <h1 id="rm-title" className="display-xl mt-4 text-white">Learn to trade around the life <span className="foil-text">you already have.</span></h1>
              <p className="mt-5 text-lg leading-relaxed text-white/75 [text-wrap:pretty]">
                Get the free interactive Trading Roadmap: 12 short lessons, a study week built around your schedule, and practice you can do from your phone.
              </p>
            </Reveal>

            <div id="get-roadmap" className="glass relative scroll-mt-24 rounded-[2rem] p-6 shadow-glow sm:p-8">
              {(
                <>
                  <h2 className="display-sm text-white">Get your free access</h2>
                  <p className="mt-2 text-sm text-white/60">Enter your first name and email, and your Roadmap opens right away. I’ll email you the link too, so you can always find it.</p>
                  <div className="mt-6">
                    <KitForm
                      formId={formId}
                      button="Get My Free Trading Roadmap"
                      success="Opening your Roadmap now."
                      location="roadmap_landing"
                      onSuccess={openRoadmap}
                    />
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-white/45">
                    You’ll also get occasional emails from The Profit Penthouse. Unsubscribe anytime.
                  </p>
                </>
              )}
            </div>
          </div>
        </Section>

        {/* A look inside */}
        <Section labelledBy="rm-look" className="!py-12 md:!py-16">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="rm-look" className="display-lg text-white">A look <span className="foil-text">inside</span></h2>
            <p className="mt-4 text-white/65">Pick your days, see your next step and practice on clear example charts.</p>
          </Reveal>
          <ul tabIndex={0} aria-label="Screens from the Roadmap" className="mx-auto mt-10 flex max-w-4xl snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:justify-center">
            {shots.map((x) => (
              <li key={x.alt} className="w-[62vw] max-w-[250px] shrink-0 snap-center overflow-hidden rounded-[2rem] border border-white/15 shadow-glow">
                <img src={x.src} alt={x.alt} width={520} height={1040} loading="lazy" className="block h-auto w-full" />
              </li>
            ))}
          </ul>
        </Section>

        {/* Pain points */}
        <Section labelledBy="rm-pain" className="!py-16 md:!py-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 id="rm-pain" className="display-lg text-white">Sound <span className="foil-text">familiar?</span></h2>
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
            <h2 id="rm-free" className="display-lg text-white">What you get, <span className="foil-text">free</span></h2>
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
            <div className="relative mx-auto aspect-square w-48 max-w-[15rem] md:w-full">
              <div className="relative h-full overflow-hidden rounded-full foil-ring foil-ring-2 shadow-gold" style={{ background: 'linear-gradient(to bottom,#1c1519,#0b0b0f)' }}>
                <img src={founderPhoto} alt="Shantae, founder of The Profit Penthouse" width={900} height={900} loading="lazy" className="h-full w-full rounded-full object-cover object-[50%_35%]" />
              </div>
            </div>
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
                    Men looking for a trading community may prefer <a href={MEN_ALTERNATIVE} rel="noopener" className="text-blush underline underline-offset-4">CC Trend Pro</a>, a separate third-party service (affiliate link).
                  </p>
                )}
              </details>
            ))}
          </div>
        </Section>

        {/* Final CTA */}
        <Section labelledBy="rm-final" className="!pb-20 !pt-6">
          <Reveal className="glass mx-auto max-w-3xl rounded-[2rem] p-8 text-center sm:p-12">
            <h2 id="rm-final" className="display-md text-white">Start with the <span className="foil-text">roadmap.</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">It’s free, it’s self-paced, and it’s the first step into The Profit Penthouse.</p>
            <div className="mx-auto mt-8 max-w-md text-left">
              <KitForm formId={formId} button="Get My Free Trading Roadmap" success="Opening your Roadmap now." location="roadmap_landing_bottom" onSuccess={openRoadmap} />
            </div>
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
