import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { FirstSteps, StartCTA, StartHero } from './components/Start'
import { Pricing } from './components/Pricing'
import { FAQ, Footer, Founder } from './components/Closing'
import { Shell } from './components/Shell'

// Homepage for complete beginners: free Roadmap → first 3 steps → paid Inner Circle → founder → FAQ → free Roadmap.
// The eight-module curriculum lives on inner-circle.html.
export default function App() {
  // The page renders after load, so links from other pages (./#founder) need a hand. #curriculum is an older link.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const go = () => document.getElementById(id === 'curriculum' ? 'membership' : id)?.scrollIntoView({ behavior: 'instant' })
    go()
    document.fonts?.ready.then(go)
  }, [])

  return (
    <Shell>
      <Nav />
      <main id="main">
        <StartHero />
        <FirstSteps />
        <Pricing />
        <Founder />
        <FAQ />
        <StartCTA />
      </main>
      <Footer />
    </Shell>
  )
}
