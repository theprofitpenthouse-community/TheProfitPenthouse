/**
 * Market Intelligence section for the Penthouse Suite.
 * build.mjs places this inside the Suite's own script. `ctx` is the small set of Suite helpers it uses.
 * It never receives TradingView data or indicator output: charts and the calendar are TradingView's own frames.
 */
(ctx) => {
  const { $, esc, chartUrl, sessions, isActive, prefs } = ctx
  // Set once the script has been approved and published on TradingView. Blank = "not published yet" message.
  const INDICATOR_URL = ''
  const WIDGET = 'https://www.tradingview-widget.com/embed-widget/'
  const KEY = 'penthouse-mi-v1'

  const MARKETS = {
    MGC: { name: 'Micro Gold', venue: 'COMEX', rel: ['OANDA:XAUUSD', 'Spot gold'] },
    MNQ: { name: 'Micro E-mini Nasdaq-100', venue: 'CME', rel: ['OANDA:NAS100USD', 'Nasdaq 100 CFD'] },
    MYM: { name: 'Micro E-mini Dow', venue: 'CBOT', rel: ['OANDA:US30USD', 'Dow 30 CFD'], testing: true },
    SIL: { name: 'Micro Silver', venue: 'COMEX', rel: ['OANDA:XAGUSD', 'Spot silver'], testing: true },
    MCL: { name: 'Micro Crude Oil', venue: 'NYMEX', rel: ['OANDA:WTICOUSD', 'WTI crude CFD'], testing: true },
  }
  const TFS = [
    ['Monthly', '1M', 'Context', 'Where is price inside the bigger swing? Mark the major highs and lows only.', 'Is the monthly leg an impulse, a correction, or unclear?'],
    ['Daily', '1D', 'Direction', 'Higher highs and higher lows, or lower highs and lower lows? Mark the previous day high and low and major supply and demand.', 'Which way was the last impulse, and has its origin held?'],
    ['4H', '240', 'Structure', 'Has a candle closed beyond the latest swing (BOS), or closed against the trend (change of character)? Mark fair value gaps and equal highs or lows.', 'Is this a correction inside the daily leg, or a conflict with it?'],
    ['1H', '60', 'Structure', 'Has price swept the highs or the lows and closed back inside? Which zones are still fresh?', 'Has the correction confirmed a swing, or is it still pulling back?'],
    ['15M', '15', 'Entry context', 'Mark the Asia and London ranges and the nearest reaction zones above and below price.', 'Is continuation developing, confirmed by a close, or failed?'],
    ['5M', '5', 'Confirmation only', 'Use this only when you need a tighter read. It never overrides the higher timeframes.', 'Did a candle close beyond the level, or was it only a wick?'],
  ]
  const PHASES = [
    ['Impulse', 'A strong leg that closes beyond a confirmed swing.', 'Price closes back beyond the start of the leg.', [100, 101, 100.5, 104, 107, 108]],
    ['Correction', 'A pullback against the impulse while its start still holds.', 'Price closes beyond the start of the impulse.', [100, 104, 108, 107, 105.5, 104]],
    ['Continuation', 'After the correction, a candle closes beyond the end of the impulse. Until that close, it is only developing.', 'Price closes back through the level it just broke, or beyond the correction swing.', [101, 105, 108, 105.5, 104.5, 107, 110]],
    ['Unclear', 'No valid impulse, or timeframes disagree. Waiting is a decision too.', 'Nothing to invalidate. Let structure form first.', [104, 105.5, 104, 105.2, 103.8, 105, 104.2]],
  ]
  const CHECKS = [
    'Checked high-impact news times for today',
    'Marked the previous day high and low',
    'Read Daily direction before opening a lower timeframe',
    'Marked buy-side and sell-side liquidity on 4H and 1H',
    'Wrote what would prove the bullish case wrong and the bearish case wrong',
    'Decided what would make today a no-trade day',
  ]

  const today = () => new Date().toLocaleDateString('en-CA', { timeZone: prefs.tz })
  const state = (() => {
    let s = {}
    try { s = JSON.parse(localStorage.getItem(KEY)) || {} } catch { /* storage unavailable: start fresh */ }
    return { sym: MARKETS[s.sym] ? s.sym : 'MGC', side: s.side === 'bear' ? 'bear' : 'bull', day: s.day, done: Array.isArray(s.done) ? s.done.filter(Number.isInteger) : [] }
  })()
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* keep working without saving */ } }
  const theme = () => (prefs.theme === 'light' ? 'light' : 'dark')
  const embed = (kind, options) => `${WIDGET}${kind}/?locale=en#${encodeURIComponent(JSON.stringify({ width: '100%', height: '100%', isTransparent: false, ...options }))}`
  const frame = (src, title) => `<iframe class="mi-frame" src="${esc(src)}" title="${esc(title)}" loading="lazy" referrerpolicy="origin" allowfullscreen></iframe>`

  // Small illustration, drawn from made-up numbers. Never live data.
  const sketch = (closes) => {
    const pts = state.side === 'bear' ? closes.map((v) => 210 - v) : closes
    const lo = Math.min(...pts) - 1.4, hi = Math.max(...pts) + 1.4, w = 150 / pts.length
    const y = (v) => (64 - ((v - lo) / (hi - lo)) * 60).toFixed(1)
    let prev = pts[0] + (pts[1] > pts[0] ? -1.2 : 1.2)
    return `<svg class="mi-sketch" viewBox="0 0 150 66" aria-hidden="true">${pts.map((c, i) => {
      const o = prev, x = i * w + w / 2, up = c >= o, col = up ? 'var(--bull)' : 'var(--bear)'
      prev = c
      return `<path d="M${x} ${y(Math.max(o, c) + 0.6)}V${y(Math.min(o, c) - 0.6)}" stroke="${col}"/><rect x="${x - w * 0.3}" y="${y(Math.max(o, c))}" width="${w * 0.6}" height="${Math.max(1.5, y(Math.min(o, c)) - y(Math.max(o, c)))}" fill="${col}"/>`
    }).join('')}</svg>`
  }

  const marketCard = () => {
    const m = MARKETS[state.sym]
    return `<div class="row between"><h2 class="serif" style="margin:0">${state.sym} · ${esc(m.name)}</h2>${m.testing ? '<span class="badge gold">In testing</span>' : ''}</div>
      <p class="small muted">${m.venue} futures. TradingView doesn't allow this contract inside other websites, so it opens on TradingView. Free accounts see it about 10 minutes delayed.</p>
      <div class="row"><a class="btn pri" href="${esc(chartUrl(state.sym))}&interval=1D" target="_blank" rel="noopener noreferrer">Open ${state.sym} chart ↗</a>
        <button class="btn" type="button" id="mi-rel">Show ${esc(m.rel[1].replace(/^Spot/, 'spot'))} here</button></div>
      <div id="mi-chart"></div>`
  }
  const showRelated = () => {
    const [sym, label] = MARKETS[state.sym].rel
    $('mi-chart').innerHTML = `<p class="mi-note small" role="note"><strong>This is ${esc(label)}, not ${state.sym} futures.</strong> Prices and levels differ. Use it for the general picture only, and take levels from your ${state.sym} chart.</p>
      ${frame(embed('advanced-chart', { symbol: sym, interval: '60', timezone: prefs.tz, theme: theme(), style: '1', hide_side_toolbar: true, allow_symbol_change: false, hide_volume: true }), `${label} chart by TradingView`)}
      <p class="tiny muted">Chart by <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView</a>. Indicative prices from OANDA.</p>`
    $('mi-rel').hidden = true
  }
  const showCalendar = () => {
    $('mi-cal').innerHTML = `${frame(embed('events', { colorTheme: theme(), importanceFilter: '1', countryFilter: 'us' }), 'US high-impact economic calendar by TradingView')}
      <p class="tiny muted">Calendar by <a href="https://www.tradingview.com/economic-calendar/" target="_blank" rel="noopener noreferrer">TradingView</a>. Times follow your device. Confirm anything important with the official source.</p>`
  }
  const phases = () => PHASES.map(([n, what, wrong, pts]) => `<div class="card flat">${sketch(pts)}<h3>${n === 'Unclear' ? 'Unclear or ranging' : `${state.side === 'bear' ? 'Bearish' : 'Bullish'} ${n.toLowerCase()}`}</h3>
      <p class="small" style="margin:0 0 6px">${what}</p><p class="tiny muted" style="margin:0"><strong>What changes it:</strong> ${wrong}</p></div>`).join('')
  const steps = () => TFS.map(([n, iv, role, smc, icc], i) => `<details class="acc" ${i === 1 ? 'open' : ''}><summary><span><span class="mi-tf">${n}</span>${role}</span></summary>
      <p class="small"><strong>Structure and liquidity:</strong> ${smc}</p><p class="small"><strong>ICC question:</strong> ${icc}</p>
      <a class="btn sm" href="${esc(chartUrl(state.sym))}&interval=${iv}" target="_blank" rel="noopener noreferrer">Open ${state.sym} ${n} ↗</a></details>`).join('')
  const drawSessions = () => { const el = $('mi-sess'); if (el && isActive()) el.innerHTML = sessions() }

  const refresh = () => {
    $('mi-market').innerHTML = marketCard()
    $('mi-steps').innerHTML = steps()
    $('mi-phases').innerHTML = phases()
    $('mi-rel').onclick = showRelated
    document.querySelectorAll('#mi-syms [data-sym]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sym === state.sym)))
    document.querySelectorAll('#mi-side [data-side]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.side === state.side)))
  }

  const render = () => {
    if (state.day !== today()) { state.day = today(); state.done = [] }
    $('v-intel').innerHTML = `
    <div class="row between"><h1 class="serif">Market Intelligence</h1><span class="badge pink">Preview</span></div>
    <p class="intro">Read the market from the top down with Smart Money Concepts and Impulse, Correction, Continuation (ICC). You do the analysis. Nothing here is a signal, and this page doesn't receive data from your indicator.</p>
    <div class="chips" id="mi-syms" role="group" aria-label="Market">${Object.keys(MARKETS).map((k) => `<button class="chip mi-chip" type="button" data-sym="${k}">${k}</button>`).join('')}</div>
    <div class="two" style="align-items:start;margin-top:14px">
      <div class="grid"><div class="card" id="mi-market"></div>
        <div class="card"><h2 class="serif">Top-down steps</h2><div id="mi-steps"></div></div>
        <div class="card"><h2 class="serif">Economic calendar</h2><p class="small">Know the release times before you mark up a chart.</p>
        <div class="row"><button class="btn" type="button" id="mi-cal-btn">Show US high-impact events</button></div><div id="mi-cal"></div>
        <p class="small">Official schedules: <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm" target="_blank" rel="noopener noreferrer">Federal Reserve</a>, <a href="https://www.bls.gov/schedule/" target="_blank" rel="noopener noreferrer">BLS</a>, <a href="https://www.bea.gov/news/schedule" target="_blank" rel="noopener noreferrer">BEA</a></p></div></div>
      <div class="grid"><div class="card"><h2 class="serif" style="margin:0">Sessions</h2><div id="mi-sess"></div></div>
        <div class="card"><h2 class="serif">Before the session</h2><ul class="check">${CHECKS.map((c, i) => `<li><label><input type="checkbox" data-check="${i}" ${state.done.includes(i) ? 'checked' : ''}><span>${c}</span></label></li>`).join('')}</ul>
        <p class="tiny muted">Resets each day. Saved only in this browser.</p>
        <a class="btn pri" href="#markets/ws">Record my analysis</a></div></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="row between"><h2 class="serif" style="margin:0">Where are we in the sequence?</h2>
        <div class="seg" id="mi-side" role="group" aria-label="Direction"><button type="button" data-side="bull">Bullish</button><button type="button" data-side="bear">Bearish</button></div></div>
      <p class="tiny muted">Illustrations with made-up prices. Not live and not a forecast.</p>
      <div class="grid mi-phases" id="mi-phases"></div></div>
    <div class="two" style="align-items:start;margin-top:14px">
      <div class="card"><h2 class="serif">Penthouse indicator</h2>
        <p class="small">Adds the top-down table, zones, gaps and sweeps to your own TradingView chart, using closed candles only.</p>
        ${INDICATOR_URL
          ? `<ol class="small mi-ol"><li>Sign in to a free TradingView account.</li><li>Open the indicator and add it to your chart.</li><li>Open MGC or MNQ on 15M so every row can fill in.</li><li>Compare its read with yours, then record your own.</li></ol><a class="btn pri" href="${esc(INDICATOR_URL)}" target="_blank" rel="noopener noreferrer">Open the indicator ↗</a>`
          : '<p class="mi-note small">Not published yet. The link and setup steps will appear here once it has been tested and approved.</p>'}
        <p class="tiny muted" style="margin-bottom:0">The free TradingView plan allows two indicators per chart. This one uses one.</p></div>
      <div class="card"><h2 class="serif">Learn the terms</h2><p class="small" style="margin:0">Structure, zones, liquidity, fair value gaps and ICC are explained in the <a href="#learn">Learning Library</a>.</p></div>
    </div>`
    document.querySelectorAll('#mi-syms [data-sym]').forEach((b) => { b.onclick = () => { state.sym = b.dataset.sym; save(); refresh() } })
    document.querySelectorAll('#mi-side [data-side]').forEach((b) => { b.onclick = () => { state.side = b.dataset.side; save(); refresh() } })
    document.querySelectorAll('[data-check]').forEach((b) => { b.onchange = () => { const n = +b.dataset.check; state.done = b.checked ? [...new Set([...state.done, n])] : state.done.filter((x) => x !== n); save() } })
    $('mi-cal-btn').onclick = (e) => { showCalendar(); e.target.parentElement.hidden = true }
    refresh(); drawSessions()
  }
  setInterval(drawSessions, 1000)
  return render
}
