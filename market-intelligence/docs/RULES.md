# SMC + ICC rules, version 0.1

**Status: proposed. Not canonical until the owner approves them.** "Suite" rules come from the Suite's own glossary and lessons. "Proposed" rules needed an exact number that the lessons don't give.

| Concept | Exact rule | Basis | Setting |
| --- | --- | --- | --- |
| Swing high / low | High above (or low below) the two candles on each side. Known only after the second right-hand candle closes. Equal highs or lows side by side are not a swing | Suite | fixed |
| BOS | Candle **closes** beyond the latest swing, with the trend | Suite | fixed |
| Change of character (CHoCH) | First **close** beyond the latest swing against the trend | Suite | fixed |
| First break | First close beyond a swing when no trend exists yet | Proposed | fixed |
| Sweep | Wick beyond the latest unbroken swing, close back inside. Highs and lows | Suite | fixed |
| Bias | Bullish: last break was up **and** swings show higher highs and higher lows. Bearish: the reverse. Anything else is Mixed | Suite + Proposed | fixed |
| Displacement | Candle body at least 1.5 x the average range of the 14 candles before it | Proposed | yes |
| Demand / supply zone | Last opposite-color candle before the displacement, wick to wick (searches up to 10 candles). Fresh, tested, removed on a close through the far edge | Suite + Proposed | count |
| Fair value gap | Candle 1 and candle 3 wicks don't overlap. Open, touched, half filled, filled. A close through it makes it a possible inverse gap | Suite + Proposed | count |
| Equal highs / lows | Two consecutive swings within 0.10 x average range | Proposed | yes |
| Premium / discount | Above or below the midpoint of the latest swings that hold five candles each side | Proposed | toggle |
| Sessions | Asia 9:00-18:00 Tokyo, London 8:00-16:30, New York 8:00-17:00, local time | Suite clocks | toggle |

## ICC phases (bearish is the mirror image)

| Phase | Bullish rule |
| --- | --- |
| Impulse | A close beyond a confirmed swing high, from a leg that includes a displacement candle. Origin = lowest low since that swing |
| Correction | The impulse high is confirmed as a swing, price has pulled back at least 25% of the leg, and no candle has closed below the origin |
| Continuation: developing | The pullback has formed a confirmed swing low, but no candle has closed above the impulse high |
| Continuation: confirmed | A candle closes above the impulse high. Invalidation moves up to the correction low |
| Continuation failed | After confirming, a candle closes back below the level it broke |
| Invalidated | A candle closes below the origin |
| Unclear or ranging | None of the above. The phase is never forced |

A wick above the impulse high does **not** confirm continuation. It raises the level that a later candle must close above.

## Questions for the owner

1. Is 1.5 x the average range the right size for displacement on MGC and MNQ?
2. Is 25% the smallest pullback you would teach as a correction?
3. Should "failed" require one close back through the level (current rule) or more?
4. Do you agree a contract roll gap may show as a break, but never as an impulse by itself?
