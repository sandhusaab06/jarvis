# MY TRADING RULES (the one file you edit)

Every agent reads this file. Write in plain English. If you change something here, tell the Coordinator "rules updated" and it will confirm what changed before anything uses it.

## Account
- Broker platform: MetaTrader 5 (broker name: FILL IN)
- Mode: PAPER (demo account). Stays PAPER until I type "go live".
- Account size: £50 GBP
- Usual size: 0.01 lots (about £0.08 per pip on USD-quoted pairs; estimate, check with your broker)

## Markets
- Market: forex, during market hours (Sunday ~22:00 to Friday ~22:00 UK time)
- Pairs I watch: FILL IN (example: EUR/USD, GBP/USD)
- Timeframes: 5-minute and 15-minute
- Sessions I trade: FILL IN (example: London 08:00-11:00, New York 13:30-16:30 UK time)

## My setups (Scout only flags these, nothing else)
Fill in at least one. Be exact: a bot can't read "it looks good".

### Setup 1: FILL IN NAME
- Direction: buy / sell / both
- Chart: 5m or 15m
- Entry when: FILL IN (example: price pulls back to the 20 EMA on 15m, and RSI(14) is above 50 for buys / below 50 for sells)
- Stop loss: FILL IN (example: 2 pips beyond the last swing low/high)
- Take profit: FILL IN (example: 2 times the stop distance)
- Don't take it when: FILL IN (example: within 30 minutes of high-impact news, spread wider than 2 pips)

## Shield limits (risk)
- Every trade must have a stop loss. No stop, no trade.
- Max stop distance: 12 pips at 0.01 lots (about £1, 2% of the account)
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
