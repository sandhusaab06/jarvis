# Your AI forex trading team: START HERE

## The one thing to do first (under 10 minutes)
Open a **MetaTrader 5 demo account with your broker** and set the balance as close to **£50** as the broker allows. Write down the login number and server name. Keep the passwords to yourself: never paste them in chat. You'll need the **investor (read-only) password** later. It lets agents see the account without being able to trade.

Then fill in the `FILL IN` lines in **RULES.md**, especially your pairs and **Setup 1**. Scout can't start until it knows exactly what a setup looks like.

---

## Your answers
| | |
|---|---|
| Market | Forex, 5m and 15m charts |
| Goal | Profit |
| Biggest time drain | Watching charts |
| Account | £50, 0.01 lots (about £0.08/pip) |
| Platform | MetaTrader 5 + TradingView |

## Which job to automate first
Scores 1-5, higher is better. "Safety" means 5 = little damage if it goes wrong.

| Job | Hours saved / week | Safety | Easy to set up without code | Total |
|---|---|---|---|---|
| **Scanning charts** | 5 | 5 | 4 | **14** |
| Journaling | 2 | 5 | 4 | 11 |
| Backtesting | 2 | 4 | 3 | 9 |
| Executing trades | 3 | 1 | 2 | 6 |

**Pick: scanning.** Watching charts is where your hours go, and an alert can't lose money because you still decide every trade. Execution comes last because it's the only job that can lose money by itself.

## The team (5 agents, one job each)
| Agent | Job | Status |
|---|---|---|
| Coordinator | The only one you talk to; one message a day | Build today |
| Scout | Watches charts, flags your setups | **Build first** |
| Shield | Checks risk, blocks trades, halts the bot | Build today |
| Journal | Logs everything, writes the weekly review | Build today |
| Lab | Backtests each setup with spreads and slippage | Build today |
| Pilot | Sends orders | **Off.** Only after Lab PASS + 2 weeks on paper + your OK |

Each agent's card and copy-paste prompt is in the `agents/` folder.

## How it gets built (you write no code)
- **Scout** = TradingView alerts on your setups. I can create these for you directly in your TradingView account (it's connected here). Alerts arrive on your phone through the TradingView app.
- **Lab** = TradingView Strategy Tester. I write the test and run it with spreads and slippage, and you get a plain-English report.
- **Shield and Journal** read your MT5 demo account with the read-only investor password, so they can't place a trade even by mistake.
- **Coordinator** messages you. A Telegram connection is set up in this workspace, but it didn't connect this session, so start with TradingView notifications and switch to Telegram when it's working.
- **AgenKit:** the prompts are plain English and work in any agent tool, including AgenKit if you want to use it. I haven't been able to check what AgenKit does, so nothing here depends on it.

## Things you should know
- **Forex is 24/5, not 24/7.** The market closes Friday ~22:00 to Sunday ~22:00 UK time. The bot sleeps then and watches for weekend gaps.
- **24/7 cloud running with MT5** needs either a cloud bridge (for example MetaApi) or a small Windows VPS. Both are only needed for Pilot, so you can skip them for now. Scout runs on TradingView's servers with your laptop closed.
- **TradingView webhooks need a paid plan.** Phone notifications don't, and they're all Scout needs for now.
- **£50 at 0.01 lots is about 2-3% risk per trade.** That's why Shield stops after 2 losses a day. Some brokers allow sizes below 0.01, which would let you risk 1%.

## The one-day plan
**Morning:** MT5 demo account open, RULES.md filled in, Scout's first alert live on TradingView and tested on one pair.
**Afternoon:** Lab backtests Setup 1 with costs. Shield and Journal reading the demo account. The Coordinator's daily message working. Everything running on paper.
**End of day:** what works, what doesn't, what's next (written in a short note in this folder).

## Stress tests (run before the team runs unattended)
| Failure | How we test it | Expected result / fix |
|---|---|---|
| Duplicate orders | Send the same approved trade twice | Second one refused (unique order ID) |
| Missed stop | Propose a trade with no stop | Shield BLOCKS. Pilot can never send an order without SL attached |
| Wrong position size | Propose 0.10 lots | Shield BLOCKS "wrong size" |
| Stale price feed | Feed a price older than 2 minutes | No alerts, Coordinator says "feed stale" |
| API timeout | Simulate no reply from MT5 | No automatic resend. Check the account, then ask you |
| Timezone error | Alert near midnight / UK clock change | All times shown in UK time with the date. Daily limits reset at broker midnight, stated clearly |
| Partial fill | Simulate half the size filling | Journal records the real size. Coordinator asks you what to do with the rest |

Results for each test get written here as they're run. None have been run yet, because nothing is live yet.

## Final check before real money
- Does every agent do exactly one job?
- Can the bot place a trade you didn't approve? (Must be impossible. Shield and Journal only have read-only access.)
- Does it stop when the feed dies or the daily limit hits?
- Did every rule survive 2 weeks of paper trading after fees? (With fewer than 30 trades, the answer is "not proven yet".)
- Do you understand every message without code?

## WHY THIS COULD FAIL (and the fix for each)
1. **The strategy has no real edge.** Your "I can tell when it's working" feel may not survive being written as rules. *Fix:* Lab tests with costs. FAIL means we stop, not tweak.
2. **Spreads eat a tiny account.** 1.5 pips of spread on a 10-pip stop is 15% of the risk. *Fix:* Lab includes costs, and stick to low-spread pairs during London/NY sessions.
3. **Overfitting.** Testing lots of variations finds one that "worked" by luck. *Fix:* Lab tests one version, reports how many were tried, and paper trading decides.
4. **Too few trades to know.** Two weeks might be only 10-20 trades, which is luck territory. *Fix:* Journal says "not enough data" until 30+ trades.
5. **Overriding the bot.** Taking trades Scout didn't flag, or asking to lift a halt. *Fix:* Journal logs every manual trade separately. Only "resume" lifts a halt, and the weekly review shows rule breaks.
6. **Account too small for the stop.** One loss is 2-3% of £50. *Fix:* 12-pip max stop, 2-loss daily halt, or a broker that allows smaller sizes.
7. **Tech failure** (TradingView alert missed, MT5 disconnect). *Fix:* the stale-feed rule, the stop is always attached to the order at the broker, and nothing trades automatically yet.
8. **Expecting income from £50.** Even a great month is a few pounds. *Fix:* treat the first months as proving the strategy, and only add money after paper and small live results both hold.

## Stop size vs. how much each market moves (TradingView data, 9 Dec 2026)
Average size of one candle (ATR, 14 candles). This is a snapshot that changes with volatility.
| Market | 5-minute candle | 15-minute candle | What a 12-pip stop means |
|---|---|---|---|
| GBPUSD | about 6 pips | about 13 pips | Workable. About 2 candles on 5m, about 1 candle on 15m. Risk about £0.95 at 0.01 lots |
| XAUUSD | about $13 | about $22.50 | Doesn't fit £50. A $1.20 stop gets hit by noise, and a $12 stop at 0.01 lots (1 oz) risks about £9 (18%). Paper only |
| NASDAQ | not checked | not checked | Depends on the broker's contract. Paper only until checked |
