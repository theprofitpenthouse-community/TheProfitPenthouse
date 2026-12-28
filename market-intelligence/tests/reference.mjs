// Second, independent implementation of RULES.md, written array-first instead of candle-by-candle state.
// It looks swings and legs up from scratch each candle, so a bookkeeping bug in the Pine version shows as a mismatch.
export function reference(bars, { avgLen = 14, dispMult = 1.5, minRet = 0.25 } = {}) {
  const H = bars.map(b => b.high), L = bars.map(b => b.low), O = bars.map(b => b.open), C = bars.map(b => b.close)
  const isSwing = (A, k, sign) => k >= 2 && [k - 2, k - 1, k + 1, k + 2].every(j => sign * A[k] > sign * A[j])
  const avg = i => { if (i < avgLen) return NaN; let t = 0; for (let j = i - avgLen; j < i; j++) t += H[j] - L[j]; return t / avgLen }
  const disp = (i, s) => s * (C[i] - O[i]) >= dispMult * avg(i) && s * (C[i] - O[i]) > 0
  const used = { 1: new Set(), [-1]: new Set() }
  const out = []
  let trend = 0, icc = null
  for (let i = 0; i < bars.length; i++) {
    const swings = s => { const A = s === 1 ? H : L, r = []; for (let k = i - 3; k >= 2 && r.length < 2; k--) if (isSwing(A, k, s)) r.push(k); return r }
    const hi = swings(1)[0], lo = swings(-1)[0]
    const broke = (k, s) => k !== undefined && !used[s].has(k) && s * (C[i] - (s === 1 ? H : L)[k]) > 0
    let evt = 0, swp = 0, imp = null
    if (hi !== undefined && !used[1].has(hi) && H[i] > H[hi] && C[i] <= H[hi]) swp = 1
    if (lo !== undefined && !used[-1].has(lo) && L[i] < L[lo] && C[i] >= L[lo]) swp = -1
    const s = broke(hi, 1) ? 1 : broke(lo, -1) ? -1 : 0
    if (s) {
      const k = s === 1 ? hi : lo, A = s === 1 ? L : H
      used[s].add(k)
      evt = s * (trend === s ? 1 : trend === -s ? 2 : 3)
      trend = s
      let o = k + 1 // leg origin: extreme since the swing, latest if tied
      for (let j = k + 1; j <= i; j++) if (s * A[j] <= s * A[o]) o = j
      for (let j = o; j <= i; j++) if (disp(j, s)) { imp = { dir: s, org: s * A[o] }; break }
    }
    if (icc && icc.phase !== 5) {
      const d = icc.dir, h = d === 1 ? H[i] : -L[i], l = d === 1 ? L[i] : -H[i], c = d * C[i]
      const A = d === 1 ? H : L, B = d === 1 ? L : H
      if (c < icc.org) icc.phase = 5
      else if (icc.phase === 1 || icc.phase === 4) {
        if (icc.phase === 4 && c < icc.brk) { icc.phase = 6; icc.cor = Math.min(icc.cor ?? Infinity, l) }
        else {
          if (h > icc.ext) Object.assign(icc, { ext: h, cor: null, ok: false })
          else icc.cor = Math.min(icc.cor ?? Infinity, l)
          if (i >= 4 && isSwing(A, i - 2, d) && d * A[i - 2] === icc.ext) icc.ok = true
          if (icc.ok && icc.ext - icc.cor + 1e-9 >= minRet * (icc.ext - icc.org)) // same decimal tolerance as Pine
             icc.phase = 2
        }
      } else if (c > icc.ext) Object.assign(icc, { phase: 4, org: icc.cor, brk: icc.ext, ext: h, cor: null, ok: false })
      else {
        icc.ext = Math.max(icc.ext, h)
        if (l < icc.cor) { icc.cor = l; if (icc.phase !== 6) icc.phase = 2 }
        else if (i >= 4 && isSwing(B, i - 2, -d) && d * B[i - 2] === icc.cor) icc.phase = 3
      }
    }
    if ((!icc || icc.phase === 5) && imp) icc = { phase: 1, dir: imp.dir, org: imp.org, ext: imp.dir === 1 ? H[i] : -L[i], cor: null, brk: null, ok: false }
    // Structure read includes swings confirmed by this candle
    const last = (A, sg) => { const r = []; for (let k = i - 2; k >= 2 && r.length < 2; k--) if (isSwing(A, k, sg)) r.push(A[k]); return r }
    const hs = last(H, 1), ls = last(L, -1)
    const shape = hs.length < 2 || ls.length < 2 ? 0 : hs[0] > hs[1] && ls[0] > ls[1] ? 1 : hs[0] < hs[1] && ls[0] < ls[1] ? -1 : 0
    const ready = hs.length === 2 && ls.length === 2 && i >= avgLen
    const d = icc?.dir ?? 0
    out.push({ evt, swp, bias: trend === shape ? trend : 0, phase: ready ? icc?.phase ?? 0 : -1, dir: d,
      upper: !icc ? null : d === -1 ? -icc.org : icc.ext, lower: !icc ? null : d === -1 ? -icc.ext : icc.org })
  }
  return out
}
