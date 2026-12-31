import { BookOpen, CalendarCheck, CandlestickChart, CircleHelp } from 'lucide-react'
import tool from '../assets/roadmap-tool.webp'
import { links } from '../config'
import { AnchorButton, CheckoutButton, Heading, Reveal, Section } from './ui'

const inside = [
  { icon: BookOpen, label: '12 short lessons' },
  { icon: CalendarCheck, label: 'A personalized study plan' },
  { icon: CircleHelp, label: 'Quick quizzes' },
  { icon: CandlestickChart, label: 'Demo practice, no real money' },
]

/** First screen: one free starting point for a complete beginner. */
export function StartHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden px-5 pb-16 pt-6 sm:px-8 md:pb-24 md:pt-12">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <h1 id="hero-title" className="display-hero text-white">
            Want to Learn Trading <span className="text-blush">but Have No Idea Where to Start?</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80 [text-wrap:pretty] md:text-xl lg:mx-0">
            Learn the foundations of forex and futures with free, beginner-friendly lessons designed for women with real lives. No experience or trading account needed to begin.
          </p>
          <div className="mx-auto mt-7 max-w-md lg:mx-0">
            <CheckoutButton plan="roadmap" label="Get My FREE Trading Roadmap" location="hero" className="w-full" />
            <p className="mt-4 text-white/70">
              Already have access?{' '}
              <a href={links.access} className="inline-block py-1 font-semibold text-blush underline underline-offset-4 hover:text-white">
                Open your Roadmap
              </a>
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-xl border-t border-white/10 pt-7 lg:mx-0">
            <p className="font-semibold text-white">What you get, free:</p>
            <ul className="mt-4 grid gap-x-6 gap-y-3 text-left sm:grid-cols-2">
              {inside.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-white/85">
                  <Icon size={20} className="shrink-0 text-blush" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-left leading-relaxed text-white/70">
              You can also join our free women-only community on Skool, where you can ask questions and learn alongside other beginners.
            </p>
          </div>
        </div>
        <Reveal delay={0.1} className="mx-auto w-full max-w-[17rem] lg:max-w-[19rem]">
          <div className="overflow-hidden rounded-[2.4rem] border border-white/15 bg-[#17171b] p-2.5 shadow-glow">
            <img src={tool} width={624} height={1280} alt="The free Trading Roadmap on a phone, showing 12 lessons and the next lesson to take" className="block h-auto w-full rounded-[1.9rem]" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const steps = [
  {
    title: 'Get your free Roadmap',
    body: 'Enter your name and email. Your Roadmap opens right away, on your phone or computer.',
    cta: 'Get the Roadmap',
    href: './roadmap.html',
  },
  {
    title: 'Learn at your own pace',
    body: 'Pick the days and minutes that fit your week. Take one short lesson, answer a quick quiz, then practice on a demo chart.',
  },
  {
    title: 'Join the free community',
    body: 'Request to join our women-only Skool group. Ask questions, share your progress and meet women who are starting too.',
    cta: 'Request to join free',
    href: links.freeCommunity,
  },
]

export function FirstSteps() {
  return (
    <Section id="start" labelledBy="steps-title" className="!py-16 md:!py-24">
      <Heading id="steps-title" title="Your First 3 Steps" sub="No cost and no card needed for any of them." />
      <ol className="grid gap-5 md:grid-cols-3">
        {steps.map(({ title, body, cta, href }, i) => (
          <li key={title} className="glass flex flex-col rounded-3xl p-7">
            <span aria-hidden className="font-display text-5xl leading-none text-blush">{i + 1}</span>
            <h3 className="display-sm mt-4 text-white">{title}</h3>
            <p className="mt-3 leading-relaxed text-white/75">{body}</p>
            {href && (
              <a href={href} className="mt-auto inline-flex min-h-[44px] items-center self-start pt-4 font-semibold text-blush underline underline-offset-4 hover:text-white">
                {cta}
              </a>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function StartCTA() {
  return (
    <section aria-labelledby="final-title" className="px-5 pb-24 pt-10 sm:px-8 md:pb-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 id="final-title" className="display-lg text-white">
          You Don’t Need to Know Everything. <span className="text-blush">You Just Need a Place to Start.</span>
        </h2>
        <div className="mx-auto mt-9 flex max-w-md flex-col gap-3">
          <CheckoutButton plan="roadmap" label="Get My FREE Trading Roadmap" location="final" className="w-full" />
          <AnchorButton href={links.freeCommunity} label="Join the Free Community" className="w-full" />
        </div>
      </Reveal>
    </section>
  )
}
