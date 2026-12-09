# MY TRADING RULES (the one file you edit)

Every agent reads this file. Write in plain English. If you change something here, tell the Coordinator "rules updated" and it will confirm what changed before anything uses it.

## Account
- Broker platform: MetaTrader 5 (bot uses ONE demo account: FxPro)
- Mode: PAPER (demo account). Stays PAPER until I type "go live".
- Account size: £50 GBP
- Usual size: 0.01 lots (about £0.08 per pip on USD-quoted pairs; estimate, check with your broker)

## Markets
- Markets: gold, US tech index and forex, during market hours (roughly Sunday 23:00 to Friday 22:00 UK time; gold and NASDAQ have a short daily break)
- Symbols I watch: XAUUSD (gold), NASDAQ 100 (NAS100/US100/USTEC, the name depends on your broker), GBPUSD
- Timeframes: 5-minute and 15-minute
- Sessions I trade: any time the market is open (no time or news filter)

## My setups (Scout only flags these, nothing else)
Fill in at least one. Be exact: a bot can't read "it looks good".

### Setup 1: Volume profile
- Direction: both
- Chart: 5m and 15m
- Tool: volume profile, previous day's POC (the price where the most volume traded yesterday)
- Entry when: price closes at least 3 pips through the POC (the break), later comes back to within 1 pip of it (the retest), and a candle closes back on the break side, away from the POC. Buy after a break up, sell after a break down.
- One trade per break. If price closes back through the POC first, the break is cancelled.
- Stop loss: 3 pips beyond the POC, max 12 pips (skip the trade if it would be wider)
- Take profit: 2x the stop (24 pips on a full 12-pip stop)
- Don't take it when: no filter (I trade all hours, including news). Scout labels alerts "NEWS IN 15 MIN" before high-impact news but doesn't block them.

## Shield limits (risk)
- Every trade must have a stop loss. No stop, no trade.
- Max stop distance: 12 pips at 0.01 lots on GBPUSD (about £0.95, about 2% of £50)
- Gold and NASDAQ: paper only until a stop on them can be kept to about £1 (see START-HERE.md)
- Max open trades at once: 1
- Daily stop: halt for the rest of the day after 2 losses OR -£3 (-6%), whichever comes first
- Losing streak: halt after 3 losses in a row, until I say "resume"
- Weekly stop: halt for the week at -£6 (-12%)
- No new trades in the last hour before Friday close
- If price data is more than 2 minutes old: no new alerts or trades, and tell me

## Permissions
- Nothing is bought, sold, changed or closed without my clear "yes" in chat.
- Pilot (auto orders) is OFF. It can only be switched on by me, on paper, after Lab and 2 weeks of paper results.
- Real money only after I type "go live".
- Passwords/keys never go in chat, files or messages.

## Messages
- Channel: FILL IN (TradingView app notifications for now; Telegram later)
- Daily summary time: FILL IN (example: 21:30 UK time)
- Weekly review: Saturday morning
