# Setup, testing and publishing

## Owner test on TradingView (free account)
1. Open TradingView on a computer, open `COMEX_MINI:MGC1!`, and choose 15 minutes.
2. Open **Pine Editor**, clear it, and paste all of `pine/penthouse-market-intelligence.pine`.
3. Choose **Save**, then **Add to chart**. If TradingView shows an error, copy the message and line number into issue #18.
4. Hide or remove any other candle-coloring indicator. The candles should turn pink.
5. Repeat on `CME_MINI:MNQ1!`, then `CBOT_MINI:MYM1!`, `COMEX_MINI:SIL1!` and `NYMEX:MCL1!`.
6. Compare at least five charts you have marked up yourself, including a range, a failed continuation and a wick-only sweep. The Data Window shows every value for any candle.

Rows for timeframes below the chart's own say "Open a 15M or lower chart." Use a 15M chart to fill the main rows, or a 5M chart to include 5M.

## Free-plan limits checked December 28, 2026

| Limit | Free plan | This indicator |
| --- | --- | --- |
| Indicators per chart | 2 | 1 |
| Unique data requests | 40 | 7 |
| Script run time | 20 seconds | Must be confirmed on TradingView |
| Chart history | 5,000 candles | Works; Monthly may say "Not enough data" on newer contracts |
| CME, COMEX, CBOT, NYMEX data | About 10 minutes delayed | Shown as a note in the table |
| Bar Replay | Daily and higher | Use the Data Window to check intraday history |

Real-time CME data is an optional purchase from TradingView that a member makes for herself. It is never required.

## Publishing (needs owner approval; can't be undone)
- **Open-source, public, free** is the no-cost route. Anyone on TradingView can use it, so it can't be sold as a members-only benefit.
- **Protected** publishing hides the code but needs a paid TradingView plan. Access still can't be limited to members.
- **Invite-only** needs a Premium or higher plan. Deferred.
- A public script can't be deleted later. Publish privately first to check the page. Private links must not be shared publicly.
- After publishing, put the link in `INDICATOR_URL` in `suite/market-intelligence.js` and rebuild.

## Suite build
`suite/suite-base.html` is a copy of the live Suite. If the live Suite changes, copy it here again first.

    npm install && npm test            # indicator rules
    npm run build                      # public/suite.html with the section OFF + preview/ with it ON
    python3 tests/suite_check.py       # browser checks (needs Playwright)
    node suite/build.mjs --enable      # ON. Only after owner approval

**Pause or remove:** run `npm run build` without `--enable` and publish. The section, its styles and its TradingView permission are left out completely.

## Troubleshooting

| What you see | Cause |
| --- | --- |
| "NOT futures" in the table | The chart is a spot or CFD symbol. Open the futures code above |
| "Not enough data" | Too few closed candles on that timeframe |
| "market closed or data is old" | Weekend, holiday, daily break or stopped feed |
| Build says "Expected one match" | The live Suite changed. Update `suite-base.html`, then fix that one edit |
