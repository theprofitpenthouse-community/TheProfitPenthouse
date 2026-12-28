// Runs the real .pine file on made-up candles with PineTS (a third-party Pine runtime, used for testing only).
// All prices here are ILLUSTRATIVE. No TradingView data is used.
import fs from 'node:fs'
import { PineTS } from 'pinets'

export const SRC = fs.readFileSync(new URL('../pine/penthouse-market-intelligence.pine', import.meta.url), 'utf8')
// Exposes the top-down table's inputs so they can be compared with an independent calculation.
const EXPOSE = [1, 2, 3, 4, 5, 6].map(n => ['b', 'p', 'd', 'u', 'n'].map(v => `plot(${v}${n}, "row${n}.${v}")`).join('\n')).join('\n')
export const M15 = 15 * 60e3
const MS = { 5: M15 / 3, 15: M15, 60: 4 * M15, 240: 16 * M15, '1D': 96 * M15, D: 96 * M15, '1M': 0, M: 0 }

const monthStart = t => { const d = new Date(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) }
export const aggregate = (bars, tf) => {
  const ms = MS[tf], out = []
  for (const b of bars) {
    const k = ms ? Math.floor(b.openTime / ms) * ms : monthStart(b.openTime)
    const g = out.at(-1)
    if (g && g.openTime === k) { g.high = Math.max(g.high, b.high); g.low = Math.min(g.low, b.low); g.close = b.close }
    else out.push({ ...b, openTime: k, closeTime: ms ? k + ms : monthStart(k + 32 * 864e5) })
  }
  return out
}

export async function run(bars, tf = '15', src = SRC) {
  const provider = {
    configure() {},
    async getMarketData(_t, f) { return f === tf ? bars : aggregate(bars, f) },
    async getSymbolInfo() { return { ticker: 'MGC1!', tickerid: 'COMEX_MINI:MGC1!', prefix: 'COMEX_MINI', type: 'futures', mintick: 0.1, timezone: 'America/Chicago', session: '24x7' } },
  }
  const { plots } = await new PineTS(provider, 'COMEX_MINI:MGC1!', tf, bars.length).run(src + '\n' + EXPOSE)
  const get = k => plots[k].data.map(d => (d.value == null || Number.isNaN(d.value) ? null : d.value))
  return {
    plots, get,
    bias: get('Bias (1 bullish, 0 mixed, -1 bearish)'), phase: get('ICC phase code'), dir: get('ICC direction'),
    upper: get('ICC upper level'), lower: get('ICC lower level'), evt: get('Structure event'), swp: get('Sweep'),
  }
}

/** Builds candles from closes. Each step: number, or [close, upperWick, lowerWick, gapOpen]. */
export function candles(steps, start = 100, t0 = Date.UTC(2026, 10, 2), step = M15) {
  let prev = start
  return steps.map((s, i) => {
    const [c, up = 0.5, dn = 0.5, open = prev] = Array.isArray(s) ? s : [s]
    prev = c
    return { openTime: t0 + i * step, closeTime: t0 + (i + 1) * step, open, close: c, high: Math.max(open, c) + up, low: Math.min(open, c) - dn, volume: 1 }
  })
}
/** Quiet range between 100 and 104: 2-point candles, no displacement. Swing high 104.8, swing low 99.2. */
export const quiet = (n = 4) => Array.from({ length: n }, () => [101, 102, 103, [104, 0.8], 103, 102, 101, [100, 0.5, 0.8]]).flat()
export const mirror = bars => bars.map(b => ({ ...b, open: 1000 - b.open, close: 1000 - b.close, high: 1000 - b.low, low: 1000 - b.high }))

/** Repeatable random market with occasional fast legs and session-like drift. */
export function market(n, seed = 7, t0 = Date.UTC(2026, 8, 1)) {
  let s = seed, x = 3600, burst = 0, dir = 1
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  return Array.from({ length: n }, (_, i) => {
    if (r() < 0.02) { burst = 2 + Math.floor(r() * 3); dir = r() < 0.5 + 0.3 * Math.sin(i / 700) ? 1 : -1 }
    const open = x, move = burst > 0 ? dir * (5 + r() * 8) : (r() - 0.5) * 4
    burst--
    x = Math.round((open + move) * 10) / 10
    const q = v => Math.round(v * 10) / 10
    return { openTime: t0 + i * M15, closeTime: t0 + (i + 1) * M15, open, close: x, high: q(Math.max(open, x) + r() * 2), low: q(Math.min(open, x) - r() * 2), volume: 1 }
  })
}
