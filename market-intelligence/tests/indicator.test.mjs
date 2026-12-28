import test from 'node:test'
import assert from 'node:assert/strict'
import { SRC, run, candles, quiet, mirror, market, aggregate, M15 } from './helpers.mjs'
import { reference } from './reference.mjs'

const at = r => ({ phase: r.phase.at(-1), dir: r.dir.at(-1), evt: r.evt.at(-1), swp: r.swp.at(-1), upper: r.upper.at(-1), lower: r.lower.at(-1) })
const IMPULSE = [...quiet(), 106, [108, 0.8]]          // displacement closes above the 104.8 swing high
const CORRECTION = [...IMPULSE, 107, 105, [103, 0.5, 0.8]]  // pulls back more than 25%, origin holds
const DEVELOPING = [...CORRECTION, 104, 105]           // swing low confirmed, extreme not broken
const both = async (steps, check) => {                 // every scenario is checked bullish AND bearish
  const b = candles(steps)
  check(at(await run(b)), 1)
  const m = at(await run(mirror(b)))
  check({ ...m, evt: m.evt, upper: 1000 - m.lower, lower: 1000 - m.upper }, -1)
}

test('quiet range: phase stays unclear and is never forced', async () => {
  const r = await run(candles(quiet(8)))
  assert.deepEqual([...new Set(r.phase)].sort(), [-1, 0])
  assert.equal(r.bias.at(-1), 0)
})
test('too little history reads "not enough data"', async () => assert.equal((await run(candles(quiet(1)))).phase.at(-1), -1))
test('impulse: displacement plus a close beyond the swing', () => both(IMPULSE, (r, s) => {
  assert.equal(r.phase, 1); assert.equal(r.dir, s); assert.equal(+r.upper.toFixed(4), 108.8); assert.equal(+r.lower.toFixed(4), 99.2)
}))
test('a break without displacement is structure only, not an impulse', () => both([...quiet(), 101, 102, 103, 104, 105, 106], r => assert.equal(r.phase, 0)))
test('wick through the swing is a sweep, not a break', () => both([...quiet(), 101, 102, [103, 3]], (r, s) => {
  assert.equal(r.evt, 0); assert.equal(r.swp, s); assert.equal(r.phase, 0)
}))
test('shallow pullback is not called a correction', () => both([...IMPULSE, 107.5, 107.2, 107.4], r => assert.equal(r.phase, 1)))
test('correction, then developing continuation', async () => {
  await both(CORRECTION, r => assert.equal(r.phase, 2))
  await both(DEVELOPING, r => assert.equal(r.phase, 3))
})
test('wick above the impulse high does not confirm continuation', () => both([...DEVELOPING, [107, 3]], (r, s) => {
  assert.equal(r.phase, 3); assert.equal(r.swp, s); assert.equal(+r.upper.toFixed(4), 110)
}))
test('close beyond the impulse high confirms continuation and moves invalidation to the correction low', () => both([...DEVELOPING, 107, 109.5], (r, s) => {
  assert.equal(r.phase, 4); assert.equal(r.evt, s); assert.equal(+r.lower.toFixed(4), 102.2)
}))
test('failed continuation: closes back through the broken level', () => both([...DEVELOPING, 107, 109.5, 107], r => assert.equal(r.phase, 6)))
test('developing continuation that makes a new correction low goes back to correction', () => both([...DEVELOPING, 103, 101.5], r => assert.equal(r.phase, 2)))
test('invalidated: close beyond the impulse origin', () => both([...CORRECTION, 101.5, 100.2, 99], r => assert.equal(r.phase, 5)))
test('change of character: first close against the trend', async () => {
  const r = await run(candles([...DEVELOPING, 107, 109.5, 111, 109, 107, 105, 103, 101.5]))
  assert.ok(r.evt.includes(-2)); assert.ok(r.evt.includes(1))
})
test('contract roll gap alone does not create an impulse', async () => {
  const r = await run(candles([...quiet(), [120, 0.5, 0.5, 119.5], 120.5, 121]))
  assert.ok(r.evt.slice(-3).includes(1) || r.evt.slice(-3).includes(2) || r.evt.slice(-3).includes(3))
  assert.equal(r.phase.at(-1), 0)
})

test('Pine matches the independent reference on 5 random markets', async () => {
  let checked = 0
  const seen = new Set()
  for (const seed of [3, 11, 29, 71, 113]) {
    const bars = market(3000, seed), r = await run(bars), ref = reference(bars)
    ref.forEach((x, i) => {
      seen.add(x.phase)
      for (const k of ['evt', 'swp', 'bias', 'phase', 'dir', 'upper', 'lower']) assert.equal(r[k][i], x[k], `seed ${seed} candle ${i} ${k}`)
      checked++
    })
  }
  assert.equal(checked, 15000)
  assert.deepEqual([...seen].sort((a, b) => a - b), [-1, 0, 1, 2, 3, 4, 5, 6], 'every phase was exercised')
})

test('no look-ahead: adding later candles never changes an earlier value', async () => {
  const bars = market(2600, 41), full = await run(bars)
  const keys = Object.keys(full.plots).filter(k => !k.startsWith('__') && !k.startsWith('barcolor'))
  for (const cut of [700, 1333, 1999, 2401]) {
    const part = await run(bars.slice(0, cut))
    for (const k of keys) assert.deepEqual(part.get(k), full.get(k).slice(0, cut), `${k} at ${cut}`)
  }
})

test('higher-timeframe rows equal the previous CLOSED candle of that timeframe', async () => {
  const bars = market(6000, 17), r = await run(bars)
  let conflicts = 0
  const rows = { 2: '1D', 3: '240', 4: '60' }
  for (const [n, tf] of Object.entries(rows)) {
    const hb = aggregate(bars, tf), ref = reference(hb)
    let j = -1
    const col = Object.fromEntries(['b', 'p', 'd', 'u', 'n'].map(k => [k, r.get(`row${n}.${k}`)]))
    bars.forEach((b, i) => {
      while (j + 1 < hb.length && hb[j + 1].openTime <= b.openTime) j++
      const x = j > 0 ? ref[j - 1] : null
      if (!x) return
      assert.equal(col.p[i], x.phase, `${tf} phase candle ${i}`); assert.equal(col.b[i], x.bias, `${tf} bias candle ${i}`)
      assert.equal(col.u[i], x.upper, `${tf} upper candle ${i}`); assert.equal(col.n[i], x.lower, `${tf} lower candle ${i}`)
    })
  }
  const d = r.get('row2.b'), h = r.get('row4.b')
  d.forEach((v, i) => { if (v && h[i] && v !== h[i]) conflicts++ })
  assert.ok(conflicts > 0, 'fixture includes conflicting timeframes')
})

test('missing candles: no crash, still matches the reference', async () => {
  const bars = market(1500, 5).filter((_, i) => !(i > 400 && i < 460) && i % 97 !== 0)
  const r = await run(bars), ref = reference(bars)
  assert.deepEqual(r.phase, ref.map(x => x.phase)); assert.deepEqual(r.evt, ref.map(x => x.evt))
})

const SESS = SRC.replace('input.bool(false, "Asia, London', 'input.bool(true, "Asia, London')
test('session ranges follow local time across daylight saving changes', async () => {
  for (const [name, tz, from, to, t0] of [
    ['London', 'Europe/London', 480, 990, Date.UTC(2026, 9, 21)],        // UK clocks change Oct 25, 2026
    ['New York', 'America/New_York', 480, 1020, Date.UTC(2026, 9, 28)],  // US clocks change Nov 1, 2026
    ['Asia', 'Asia/Tokyo', 540, 1080, Date.UTC(2026, 9, 28)],
  ]) {
    const bars = market(900, 13, t0), r = await run(bars, '15', SESS), hi = r.get(`${name} high`)
    assert.ok(hi.some(v => v !== null), 'session values are present')
    let run_ = null, was = false
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    bars.forEach((b, i) => {
      const p = Object.fromEntries(f.formatToParts(b.openTime).map(x => [x.type, x.value])), m = +p.hour * 60 + +p.minute
      const on = !['Sat', 'Sun'].includes(p.weekday) && m >= from && m < to
      if (on) run_ = was ? Math.max(run_, b.high) : b.high
      was = on
      assert.equal(hi[i], run_, `${name} candle ${i}`)
    })
  }
})

test('stays inside the free-plan limits', async () => {
  const calls = (SRC.match(/request\.security\(/g) || []).length
  assert.ok(calls <= 40); assert.equal(calls, 7)
  assert.ok(!/alertcondition|alert\(|strategy\(|request\.(seed|footprint)/.test(SRC), 'no alerts, orders or exports')
  assert.ok(!/lookahead_on/.test(SRC.replace(/f_closed\(\), lookahead = barmerge\.lookahead_on/g, '').replace(/\[high\[1\], low\[1\]\], lookahead = barmerge\.lookahead_on/g, '').replace(/^\/\/.*$/gm, '')), 'lookahead only with closed-candle offset')
})
