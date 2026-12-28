/**
 * Adds Market Intelligence to the live Suite page without touching anything else.
 *   node suite/build.mjs            -> ../public/suite.html, section switched OFF (safe to publish)
 *   node suite/build.mjs --enable   -> switched ON. Run only after owner approval.
 * Always also writes preview/suite-preview.html (switched ON) for review. That folder is not committed.
 * Every edit must match exactly once, so a changed Suite stops the build instead of breaking the page.
 */
import fs from 'node:fs'
import { createHash } from 'node:crypto'
const here = (p) => new URL(p, import.meta.url)
const BASE = here('./suite-base.html')
const mod = fs.readFileSync(here('./market-intelligence.js'), 'utf8').trim()
const css = fs.readFileSync(here('./market-intelligence.css'), 'utf8').trim()

export function build(base, on) {
  let t = base
  const edit = (from, to) => {
    const n = t.split(from).length - 1
    if (n !== 1) throw new Error(`Expected one match, found ${n}: ${from.slice(0, 80)}`)
    t = t.replace(from, () => to)
  }
  // Correct TradingView codes for the micro metals (the old codes open "symbol doesn't exist").
  if (!t.includes('MGC:"COMEX_MINI:MGC1!"')) edit('MGC:"COMEX:MGC1!"', 'MGC:"COMEX_MINI:MGC1!"')
  if (!t.includes('SIL:"COMEX_MINI:SIL1!"')) edit('SIL:"COMEX:SIL1!"', 'SIL:"COMEX_MINI:SIL1!"')
  if (on) {
    edit("frame-src 'none'", 'frame-src https://www.tradingview-widget.com')
    edit('</style>\n</head>', `${css}\n</style>\n</head>`)
    edit('<section class="view" id="v-learn"></section>', '<section class="view" id="v-intel"></section>\n  <section class="view" id="v-learn"></section>')
    edit('var kn=["home",', `var PMI=(${mod})({$:e=>f(e),esc:e=>h(e),chartUrl:e=>jn(e),sessions:()=>Bt(!1),isActive:()=>U==="intel",prefs:i});var kn=["intel","home",`)
    edit('Xt={home:De,', 'Xt={intel:()=>PMI(),home:De,')
    edit('.includes(U)?"more":U;', '.includes(U)?"more":U==="intel"?"markets":U;')
    edit('us=[["community",', 'us=[["markets","Market Intelligence","Top-down SMC and ICC preparation, sessions, calendar and the Penthouse indicator.","#intel"],["community",')
    edit('<h1 class="serif">Markets</h1>', '<h1 class="serif">Markets</h1>\n    <a class="btn pri" href="#intel" style="margin:4px 0 12px">Open Market Intelligence</a>')
    edit("Why links instead of embedded widgets? TradingView's widget pages don't say whether the free widgets are allowed behind a paid membership, and its free charting license excludes paywalled sites. Links keep you inside their terms at zero cost.", 'Charts open on TradingView so you use your own account, settings and data access.')
  }
  const script = t.match(/<script>([\s\S]*?)<\/script>/)[1]
  const hash = createHash('sha256').update(script).digest('base64')
  t = t.replace(/script-src 'sha256-[^']+'/, () => `script-src 'sha256-${hash}'`)
  return t
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const base = fs.readFileSync(BASE, 'utf8')
  fs.writeFileSync(here('../../public/suite.html'), build(base, process.argv.includes('--enable')))
  fs.mkdirSync(here('../preview/'), { recursive: true })
  fs.writeFileSync(here('../preview/suite-preview.html'), build(base, true))
  console.log('Built public/suite.html and preview/suite-preview.html')
}
