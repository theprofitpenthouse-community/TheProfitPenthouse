# Free-first feasibility and blockers (December 28, 2026)

## Tested in the official TradingView widget

| Symbol | Result |
| --- | --- |
| `CME_MINI:MNQ1!`, `CBOT_MINI:MYM1!`, `NYMEX:MCL1!`, `COMEX_MINI:MGC1!`, `COMEX_MINI:SIL1!` | "This symbol isn't available here" |
| `COMEX:MGC1!`, `COMEX:SIL1!` (codes the live Suite used) | "This symbol doesn't exist" |
| OANDA gold, silver, WTI, Nasdaq 100 and Dow 30 | Loads. Spot or CFD prices, not futures |
| US economic calendar | Loads |

TradingView's [market list for widgets](https://www.tradingview.com/widget-docs/markets/north-america) doesn't include CME, COMEX, CBOT or NYMEX. So the Suite opens futures on TradingView, and shows a related market only when a member asks, with a plain "this is not MGC futures" label.

Widget candles stay red and green. Pink color settings were tested and ignored.

## Blockers

| Blocker | Needed |
| --- | --- |
| Widgets behind a paid membership | TradingView's widget pages don't say this is allowed. Get a written answer before gating the page |
| Indicator not yet compiled on TradingView | Owner test in SETUP.md. Tests here use a third-party Pine runtime |
| Rules v0.1 | Owner approval |
| Member login | See below |

## Member login at no cost
The Suite has no login. A hidden link or a browser check is not security, so this preview contains no private or restricted content.

Supabase's free plan could do it: accounts, a database, and access rules enforced on the server. Limits: 500 MB, and **free projects pause after one week without activity**. Its paid plan starts at $25/month.

| Requirement | Free-plan answer |
| --- | --- |
| Standard and Premium access | Approved-email list with a tier and expiry date, checked by the server |
| Revoked access | Remove or expire the email. Skool's Zapier connection has no cancellation or tier-change trigger, so this is manual |
| Private records | Journals stay in each member's browser, so nothing is stored centrally |
| Reliability | At risk because of pausing. Real member use would normally prevent it, but it isn't guaranteed |

**Recommendation:** don't build login for this MVP. The page is general education with no private data. Add login only when there is member-only content to protect.

Security tests required before any member rollout: nonmember denied, expired and removed members denied, Standard and Premium each allowed, one member can't read another's record, and server rules tested without the website.

## Deferred
Scheduled reports, computed prices inside the Suite, a report archive and automatic indicator sync all need a licensed data source. Not built, and no workaround used.
