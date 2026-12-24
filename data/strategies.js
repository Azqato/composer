// Strategies data - loaded as a script tag so the site works with file:// protocol.
// To update metrics: run scripts/update_metrics.py
window.STRATEGIES_DATA = [
  {
    "slug": "zoops-2026-frontrunner",
    "hidden": true,
    "name": "zoop's 2026 Frontrunner",
    "symphony_url": "https://app.composer.trade/symphony/4aI4kVT5cEc0XJpTLei3/details",
    "symphony_id": "4aI4kVT5cEc0XJpTLei3",
    "annualized_rate_of_return": 0.9780489810167585,
    "max_drawdown": -0.21562675510861373,
    "cumulative_return": 433.43051399999996,
    "calmar_ratio": 4.535842412153833,
    "sharpe_ratio": 1.818059896399415,
    "standard_deviation": 0.41738196409677036,
    "min": -0.15378155674327265,
    "mean": 0.00301121194605063,
    "median": 0.00010913183280547578,
    "max": 0.5462919555740193,
    "trailing_one_month_return": 0.033140859361093344,
    "trailing_three_month_return": 0.7018062252541006,
    "trailing_one_year_return": 0.9934702009022607,
    "backtest_days": 2243,
    "description": "A momentum-driven strategy designed to front-run emerging market trends by positioning in leading leveraged ETFs before broad participation catches up.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "Structurally, the Frontrunner is a cash-first dip-buyer: it parks in T-bills (BIL) by default and only deploys into 3x leveraged ETFs (SOXL, TQQQ, or UPRO) when a fast RSI(10) reading crosses tight oversold thresholds, with semiconductors checked first. A second branch uses XLY and UVXY RSI to rotate into volatility (VXX) or a short (SPXU) when markets overheat. The purpose is to spend most of its time earning risk-free interest and act only at genuine short-term extremes, making each entry deliberate rather than continuous. It is also the 50% base component shared by every other zoop symphony, so understanding it explains half of this library.",
      "Over a roughly 8-year backtest it posts a {annualized_rate_of_return:0} annualized return with a {max_drawdown_abs:0} max drawdown, a notably lower drawdown than the other leveraged zoop strategies precisely because its time-in-market is limited. Its {sharpe_ratio} Sharpe and {calmar_ratio} Calmar reflect that favorable risk-adjusted trade-off. The main caveat is that buying into oversold conditions means individual entries can keep falling before they recover, so the smooth equity curve masks sharp single-trade risk. It best suits an investor who wants systematic dip-buying exposure rather than a constant leveraged allocation."
    ],
    "how_it_works": [
      "The 2026 Frontrunner is a dip-buying strategy that defaults to T-bills (BIL) and only rotates into leveraged ETFs when extreme short-term RSI signals an oversold entry opportunity. The strategy checks RSI(10), a fast 10-period RSI, against tight thresholds: semiconductors (SMH) below 23, Nasdaq 100 (QQQ) below 28, or S&P 500 (SPY) below 28 each trigger a corresponding 3x leveraged buy (SOXL, TQQQ, or UPRO respectively). Priority is top-to-bottom: semiconductor oversold signals are checked first.",
      "If no oversold condition is detected, the strategy checks for high-volatility or overbought conditions. When consumer discretionary (XLY) RSI exceeds 79, it rotates into VXX (VIX futures ETN) as a volatility hedge. If UVXY RSI exceeds 65, the strategy evaluates SPY's current return vs. its moving-average return: if SPY is trending above its average, it shorts via SPXU; if SPY is underperforming its average, it holds TQQQ instead.",
      "When none of the above conditions fire, the strategy defaults to BIL, a 1-3 month T-bill ETF that earns risk-free interest while waiting for the next actionable signal. This cash-first, extremes-only approach means the Frontrunner is often inactive, making each entry more deliberate than a buy-and-hold strategy. It is also the base component (50% weight) shared by all other zoop symphonies in this library."
    ],
    "signals": [
      {
        "name": "RSI(10) Oversold Dip-Buy",
        "tag": "rsi",
        "description": "10-period RSI on SMH (<23), QQQ (<28), and SPY (<28) triggers 3x leveraged entries at short-term extremes."
      },
      {
        "name": "UVXY Volatility Monitor",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 switches from equity to SPXU (if SPY trending above MA) or TQQQ (if not)."
      },
      {
        "name": "VXX Overbought Hedge",
        "tag": "vix-tiers",
        "description": "XLY RSI >79 (consumer discretionary overbought) rotates into VXX as a direct volatility position."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "SOXL, TQQQ, UPRO, and SPXU used for amplified entry and hedging at RSI extremes."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Entries route into TQQQ, UPRO and SOXL, all 3x funds, with SPXU as a 3x inverse leg. The strategy spends most of its time in T-bills, so the leverage arrives in short bursts rather than as a continuous hold. That is why its max drawdown is the second lowest in this library despite the instruments involved.",
      "backtest_limits": "The record is bounded by VXX and begins in early 2018, which is the longest window this strategy's own holdings allow. It covers the 2020 COVID crash and the 2022 tech bear and nothing before them, so there is no 2008 financial crisis in it and no full secular cycle.",
      "signal": "Entries fire at RSI extremes, buying oversold conditions that can keep falling before they recover. Limited time in market lowers the portfolio drawdown but does nothing to reduce the short-term reversal risk carried by any individual entry.",
      "hedge": "SPXU and VXX are both reachable, so an inverse leg and a volatility leg exist. Both decay and are unsuitable as long-term holds, and VXX is also the instrument that limits how far back this strategy can be tested at all.",
      "concentration": "When invested, every state is US large-cap index leverage or SOXL. Rotating between them changes the leverage target rather than the underlying bet.",
      "suitability": "Best suited to investors who want systematic dip-buying exposure rather than a constant equity allocation."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-holy-grail-2026",
    "hidden": true,
    "name": "zoop's Holy Grail (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/Y2xvfu7iFNyO6up77gBI/details",
    "symphony_id": "Y2xvfu7iFNyO6up77gBI",
    "annualized_rate_of_return": 1.0948819877863976,
    "max_drawdown": -0.4469003901408918,
    "cumulative_return": 51931.355657,
    "calmar_ratio": 2.449946368230335,
    "sharpe_ratio": 1.5912027356240799,
    "standard_deviation": 0.5608489044078381,
    "min": -0.21567769614285237,
    "mean": 0.0035413663133552382,
    "median": 0.0020637223305064456,
    "max": 0.5462991503033741,
    "trailing_one_month_return": -0.022261015668830875,
    "trailing_three_month_return": 0.09542036195809733,
    "trailing_one_year_return": 0.7231773106147485,
    "backtest_days": 3699,
    "description": "A multi-signal strategy combining RSI, moving average, and volatility filters to achieve exceptional risk-adjusted returns across full market cycles.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This is a full-cycle, multi-signal strategy that layers RSI, the 200-day moving average, and volatility filters on top of the shared Frontrunner dip-buy base. The moving-average gate defines the broad regime, RSI handles overbought and oversold timing, and the volatility check routes into hedges when conditions turn turbulent. The intent is to capture leveraged upside in bull trends while using multiple independent confirmations to step aside before the worst of a drawdown, the 'holy grail' being strong compounding that still survives full market cycles.",
      "Across a long 14-year backtest it returns {annualized_rate_of_return:0}% annualized, the result of combining many signals over many regimes. The trade-off is a deep {max_drawdown_abs:0} max drawdown and high {standard_deviation:0}% volatility, marking it as an aggressive leveraged strategy, and the {sharpe_ratio} Sharpe and {calmar_ratio} Calmar are solid but not exceptional for the risk taken. The long backtest is a real strength here: it has been tested through 2018, 2020, and 2022 stress periods rather than a single favorable stretch. It suits investors comfortable holding through large paper losses in pursuit of high long-run growth."
    ],
    "how_it_works": [
      "The Holy Grail is a 50/50 equal-weight combination of the 2026 Frontrunner and an extended signal block. The second component begins with the same RSI(10) oversold checks as the Frontrunner, buying SOXL, TQQQ, or UPRO on semiconductor/Nasdaq/S&P extreme dips, then runs 14 overbought detection checks before proceeding to its default logic.",
      "The 14 overbought tests cover RSI >79 on SMH, QQQ, SPY, TQQQ, TECL, QQQE, VOOG, VOOV, and XLY, plus relative RSI comparisons for consumer staples (XLP), value stocks (VTV), and leveraged financials (FAS) against a baseline RSI. If any single check detects overbought conditions or a defensive sector rotation pattern, the strategy shorts via SH (ProShares Short S&P500). This breadth-of-overbought approach catches market extremes that any individual indicator would miss.",
      "When no extreme is detected and UVXY volatility is normal, the strategy falls back to TQQQ's own price vs. its simple moving average: hold TQQQ when above SMA (and RSI <79), dip-buy TECL if TQQQ RSI falls below 31, dip-buy SOXL if SOXL RSI falls below 30, or short via SH when TQQQ is below SMA without an extreme oversold reading."
    ],
    "signals": [
      {
        "name": "RSI(10) Oversold Entry",
        "tag": "rsi",
        "description": "10-period RSI on SMH/QQQ/SPY triggers 3x leveraged buys at extreme lows."
      },
      {
        "name": "14-Layer Overbought Shield",
        "tag": "rsi",
        "description": "RSI >79 checks across 8 ETFs plus relative RSI comparisons for sector rotation, any single hit routes to SH."
      },
      {
        "name": "TQQQ SMA Filter",
        "tag": "200d-ma",
        "description": "TQQQ price vs. simple moving average is the primary trend gate in the default path."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 routes to SPXU (if SPY above MA return) or TQQQ."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ is the default risk-on hold; TECL and SOXL used for dip entries; SH for shorting."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Risk-on states hold TQQQ, UPRO, TECL and SOXL, all 3x funds, with SPXU as the inverse leg.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis. The extraordinary cumulative return is real arithmetic over that window, and it is also the product of compounding 3x leverage through a period with no secular bear market in it.",
      "signal": "A 14-layer overbought cascade and a TQQQ moving-average gate are genuine downside protection. The drawdown record shows the limit of them: stretches where conditions deteriorated faster than the signals responded.",
      "hedge": "SH and SPXU are the defensive legs, both inverse rather than volatility instruments. They only help once the signals have already flipped, so they do nothing during the response lag the drawdown record exposes.",
      "concentration": "Every risk-on holding is US large-cap growth or semiconductors. Rotating between TQQQ, TECL and SOXL changes which leveraged fund is held, not what it is exposed to."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-tqqq-long-term-2026",
    "hidden": true,
    "name": "zoop's TQQQ FOR THE LONG TERM (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/yIMvLUHfzAMATCpOKr9T/details",
    "symphony_id": "yIMvLUHfzAMATCpOKr9T",
    "annualized_rate_of_return": 1.0292232974507147,
    "max_drawdown": -0.50285265856438,
    "cumulative_return": 32536.379177,
    "calmar_ratio": 2.0467691279371922,
    "sharpe_ratio": 1.524848119866038,
    "standard_deviation": 0.5666034812943301,
    "min": -0.2156777112097883,
    "mean": 0.003428508941115917,
    "median": 0.002057452052042885,
    "max": 0.5462991399082253,
    "trailing_one_month_return": 0.07030188958187322,
    "trailing_three_month_return": -0.2043318987054924,
    "trailing_one_year_return": 0.18456953284386746,
    "backtest_days": 3699,
    "description": "A long-term TQQQ holding strategy with systematic safety exits to survive major market drawdowns, designed for investors who believe in Nasdaq 100 long-term growth but need protection against devastating losses.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "The logic is a long-term TQQQ (3x Nasdaq 100) holding wrapped in systematic safety exits. Rather than buy-and-hold, it uses the 200-day moving average and RSI/volatility checks to step out of leveraged tech before major breakdowns, then re-enter when conditions stabilize, all on top of the shared Frontrunner dip-buy base. It is built for the investor who believes in Nasdaq 100 growth over the long run but cannot stomach the catastrophic, decay-amplified losses that come from holding a 3x ETF unhedged through a bear market.",
      "Over roughly 14 years it compounds at {annualized_rate_of_return:0}% annualized, but the headline risk is a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility; the safety exits soften the worst leveraged-tech crashes without eliminating them. Its {sharpe_ratio} Sharpe and {calmar_ratio} Calmar are typical for this aggressive cohort. The value proposition is less about beating the other zoop variants and more about converting an un-survivable 3x buy-and-hold into something an investor can actually hold through a cycle."
    ],
    "how_it_works": [
      "TQQQ FOR THE LONG TERM (FTLT) is built around one central question: is SPY above or below its simple moving average? This SMA comparison is the primary trend gate for the second component (50% weight). When SPY is in an uptrend and SPXL (3x S&P 500) RSI is below 80, the strategy defaults to holding TQQQ, leveraged Nasdaq exposure during confirmed broad market uptrends. The Frontrunner component (the other 50%) runs in parallel, adding RSI(10) oversold dip-buying for semiconductors, Nasdaq, and S&P.",
      "The second component also includes a single-asset overbought check: if RSI(SMH), semiconductors, exceeds 79, it routes to SH rather than TQQQ, treating semiconductor overextension as a warning for the broader tech-heavy Nasdaq exposure. This is a simplified version of the more elaborate overbought cascade in Holy Grail.",
      "When SPY breaks below its SMA, the strategy shifts to dip-buying mode rather than simply holding cash. It checks TQQQ RSI <31 to buy TECL (3x tech), SPY RSI <30 to buy SPXL (3x S&P), and then works through tiered UVXY checks at 65, 74, and 84 before defaulting to TQQQ or SH based on TQQQ's own price vs. SMA. This bearish-regime protocol only re-enters on extreme oversold signals."
    ],
    "signals": [
      {
        "name": "SPY SMA Gate",
        "tag": "200d-ma",
        "description": "SPY price vs. simple moving average is the primary trend classifier, determines uptrend mode vs. bear-recovery mode."
      },
      {
        "name": "SMH Overbought Check",
        "tag": "rsi",
        "description": "Semiconductor RSI >79 triggers SH even while SPY is above its SMA."
      },
      {
        "name": "UVXY Volatility Tiers",
        "tag": "vix-tiers",
        "description": "Tiered checks at UVXY RSI >65, 74, and 84 modulate defensive routing depth."
      },
      {
        "name": "RSI Oversold Dip-Buys",
        "tag": "rsi",
        "description": "TQQQ RSI <31 triggers TECL entry; SPY RSI <30 triggers SPXL, contrarian entries during downtrends."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ is the default uptrend hold; TECL and SPXL used for bear-regime dip entries."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Holds TQQQ, TECL, SPXL and SOXL in risk-on states. Sustained holds of 3x funds are where the destructive path dependency lives, and reducing their frequency is the whole point of the design.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis. The 'long term' framing in the name is earned by the window: it shows that surviving the drawdowns requires a multi-year horizon.",
      "signal": "A SPY moving-average gate and UVXY-based filters reduce the frequency of destructive leveraged holds, but the drawdown record shows major trend breaks producing substantial losses before the exit signals trigger.",
      "hedge": "SH and SPXU are the inverse legs. UVXY appears as a filter input rather than a position, so volatility is read here but never held.",
      "concentration": "Risk-on exposure is Nasdaq 100 and semiconductors throughout, with no non-equity leg.",
      "suitability": "Requires a multi-year horizon to survive the drawdown periods and benefit from the compounding math."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-excellent-adventure-2026",
    "hidden": true,
    "name": "zoop's Excellent Adventure (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/YIiBr33X4rRTVlOWhCNq/details",
    "symphony_id": "YIiBr33X4rRTVlOWhCNq",
    "annualized_rate_of_return": 1.1505796319448187,
    "max_drawdown": -0.45642917528774263,
    "cumulative_return": 76340.333353,
    "calmar_ratio": 2.5208284094010183,
    "sharpe_ratio": 1.7070656536083957,
    "standard_deviation": 0.5274511142093996,
    "min": -0.21567769155765382,
    "mean": 0.003572990797715656,
    "median": 0.0011883594262085406,
    "max": 0.5462991885803001,
    "trailing_one_month_return": 0.11356807792215085,
    "trailing_three_month_return": 0.00506538500920839,
    "trailing_one_year_return": 0.3869309354139372,
    "backtest_days": 3699,
    "description": "An adventurous multi-asset leveraged strategy that aggressively pursues compounding through dynamic rotation across high-momentum instruments.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This variant is the most aggressive of the 'rotation' zoops: it dynamically moves across high-momentum leveraged instruments using RSI, 200-day MA, and volatility signals, aiming to always be positioned in whatever is compounding fastest while the Frontrunner base handles dip-buying. The purpose is maximal participation in leveraged momentum, chasing the strongest trend rather than committing to a single ticker like TQQQ or UPRO.",
      "It delivers {annualized_rate_of_return:0}% annualized over roughly 14 years with the best Sharpe ({sharpe_ratio}) of the core leveraged zoop variants, meaning its return per unit of risk is comparatively efficient despite a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The long backtest spanning multiple cycles lends credibility. Still, the 'always in the hottest asset' design makes it whipsaw-prone in choppy, trendless markets, and the deep drawdown places it firmly in aggressive territory."
    ],
    "how_it_works": [
      "The Excellent Adventure shares its structural skeleton with the Holy Grail, a 50/50 split between the Frontrunner and an extended signal block with the same 14 RSI overbought checks across tech ETFs and sector rotation comparisons. Any overbought trigger routes to SH. The critical distinction is in what happens when all 14 checks pass and volatility is normal.",
      "After clearing the overbought cascade and the UVXY >65 check, the strategy adds two more RSI guards that are not present in Holy Grail: QQQ RSI >80 or SPY RSI >80 both trigger SH. Then RSI(TQQQ) <31 triggers a TECL dip-buy. The final gate is a cross-asset bond momentum check: RSI(10)(IEF) vs. the baseline RSI. If Treasury bond short-term momentum is positive (IEF's 10-period RSI exceeds the baseline), the strategy holds TQQQ. Otherwise, it defaults to SH.",
      "This IEF momentum confirmation is the 'adventure', using bond relative strength as a cross-asset signal before equity entry. When short-term Treasuries are gaining momentum, the strategy interprets the macro environment as supportive for risk assets and enters TQQQ. When bond momentum is flat or negative, it waits in SH regardless of how equities look on their own."
    ],
    "signals": [
      {
        "name": "14-Layer Overbought Shield",
        "tag": "rsi",
        "description": "RSI >79 across 8 ETFs plus defensive sector relative RSI checks, any single hit routes to SH."
      },
      {
        "name": "IEF Bond Momentum Gate",
        "tag": "momentum",
        "description": "Final TQQQ entry gate: IEF 10-period RSI must exceed the baseline RSI, using Treasury momentum as cross-asset confirmation."
      },
      {
        "name": "QQQ/SPY RSI Override",
        "tag": "rsi",
        "description": "RSI >80 on QQQ or SPY triggers SH as an additional overbought guard after the 14-layer cascade."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 routes to SPXU (SPY above MA return) or TQQQ (SPY below MA return)."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ is the risk-on default; TECL used for extreme dip entries; SH for defensive periods."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "3x funds during confirmed bull phases: TQQQ, UPRO, TECL and SOXL. Individual positions can lose 40 to 50 percent in a sharp reversal.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis.",
      "signal": "An IEF bond filter and a 14-layer overbought cascade are real risk controls, and they gate entry rather than limit position size. A confirmed bull phase still means full 3x exposure.",
      "hedge": "SH and SPXU are the inverse legs. IEF is read as a filter input rather than held as ballast.",
      "concentration": "The strong trailing returns and the drawdown come from the same place: full allocation to a single leveraged growth position at a time."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-sometimes-tqqq-2026",
    "hidden": true,
    "name": "zoop's Sometimes TQQQ (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/uAaEkEq8cPOmGgfEWTOU/details",
    "symphony_id": "uAaEkEq8cPOmGgfEWTOU",
    "annualized_rate_of_return": 1.7427195819931973,
    "max_drawdown": -0.4858922096657463,
    "cumulative_return": 2714036.848825,
    "calmar_ratio": 3.5866382447087273,
    "sharpe_ratio": 2.324231998235357,
    "standard_deviation": 0.483091067947668,
    "min": -0.21567767640529178,
    "mean": 0.004455617929308178,
    "median": 0.0014577136495119714,
    "max": 0.5462992537691076,
    "trailing_one_month_return": 0.3194750316921995,
    "trailing_three_month_return": 0.13677515455689382,
    "trailing_one_year_return": 0.6407016764938795,
    "backtest_days": 3699,
    "description": "A precision timing strategy that holds TQQQ only when multiple independent signals confirm a favorable entry, achieving the highest backtested cumulative return in this library.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "As the name suggests, this strategy holds TQQQ only when multiple independent signals (RSI, the 200-day MA regime, and volatility filters) simultaneously confirm a favorable entry; otherwise it sits in the defensive Frontrunner base or cash. It is a precision-timing approach: the logic is deliberately selective, trading time-in-market for entry quality, on the thesis that avoiding leveraged exposure during unconfirmed conditions is worth more than capturing every up day.",
      "That selectivity pays off statistically: it records the strongest risk-adjusted profile in the library, a {sharpe_ratio} Sharpe and {calmar_ratio} Calmar, alongside a {annualized_rate_of_return:0}% annualized return and the highest backtested cumulative return here, all over a robust 14-year window. Its {max_drawdown_abs:0} max drawdown is meaningfully shallower than the always-in TQQQ variants. The standout characteristic is this efficiency: by being TQQQ 'sometimes' rather than always, it captures much of the upside with materially less of the pain, making it one of the more compelling profiles for risk-aware leveraged investors."
    ],
    "how_it_works": [
      "Sometimes TQQQ is among the most complex strategies in the library. It pairs the Frontrunner with a multi-layer decision tree that interrogates bond market conditions, multi-period momentum, and cumulative return thresholds before committing to TQQQ. The strategy truly only holds TQQQ 'sometimes', when a very specific constellation of cross-asset conditions align. Uniquely, when UVXY RSI exceeds 65, this strategy routes to SH rather than SPXU, making it more conservative on volatility spikes than its siblings.",
      "In uptrend conditions (SPY above SMA), the strategy evaluates 60-period SPY RSI and 100-period QQQ momentum to calibrate between TQQQ and UPRO exposure, with corporate bond (CORP) 60-day cumulative return as a tiebreaker. When Treasury RSI (TLT 20-period) falls below its baseline, signaling rising long rates, the strategy adds further filters: 6-day TQQQ cumulative return thresholds to detect crash conditions, 1-day momentum checks, and multi-period RSI from BND, IEF, and AGG before allowing a re-entry.",
      "In downtrend conditions (SPY below SMA), the strategy uses 60-day and 252-day QQQ cumulative returns to assess bear depth, PSQ (inverse QQQ) RSI as a confirmation signal, and bond relative returns to judge fixed income sentiment. Unlike strategies that simply hold SH when bearish, Sometimes TQQQ actively re-evaluates multiple timeframes and asset classes each day to determine if conditions support a cautious re-entry or continued avoidance."
    ],
    "signals": [
      {
        "name": "Multi-Period RSI Framework",
        "tag": "rsi",
        "description": "RSI evaluated across 10, 20, 60, and 100-period windows on QQQ, SPY, and TLT for multi-timeframe confirmation."
      },
      {
        "name": "Bond Cross-Asset Signals",
        "tag": "momentum",
        "description": "Cumulative returns and RSI of TLT, BND, IEF, AGG, and CORP used as cross-market regime indicators."
      },
      {
        "name": "Multi-Window Cumulative Returns",
        "tag": "momentum",
        "description": "1d, 6d, 10d, 60d, 62d, and 252d cumulative return windows on TQQQ and QQQ for crash detection and recovery timing."
      },
      {
        "name": "SPY SMA Trend Gate",
        "tag": "200d-ma",
        "description": "SPY price vs. SMA splits the logic between uptrend mode (TQQQ/UPRO calibration) and downtrend mode (bear-depth assessment)."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 routes to SH (not SPXU), making this strategy more defensive on volatility spikes than its siblings."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ and UPRO are the risk-on positions; SH is the primary defensive hold."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Holds TQQQ, UPRO, TECL and SOXL when invested. Its drawdown and volatility are among the lowest in this library's leveraged TQQQ suite, which is still a substantial number in absolute terms.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis.",
      "signal": "Multi-layer bond and momentum confirmation requirements significantly restrict time in risk and improve entry quality. That is the source of its Calmar and Sharpe, which are among the best risk-adjusted figures in this library.",
      "hedge": "SH is the only defensive instrument reachable, an unleveraged inverse position. There is no volatility leg.",
      "concentration": "Five instruments in total, and every invested state is US large-cap growth or semiconductor leverage."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-safety-checks-2026",
    "hidden": true,
    "name": "zoop's Safety Checks (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/RLt1Rzz79I6Fa2X9QKqY/details",
    "symphony_id": "RLt1Rzz79I6Fa2X9QKqY",
    "annualized_rate_of_return": 1.0007599719596425,
    "max_drawdown": -0.42862658815554977,
    "cumulative_return": 26441.797234,
    "calmar_ratio": 2.3348060983945866,
    "sharpe_ratio": 1.5725166465891909,
    "standard_deviation": 0.5276255683593536,
    "min": -0.16021291990239717,
    "mean": 0.0032924602754411374,
    "median": 0.0019193876786878228,
    "max": 0.5462990568303923,
    "trailing_one_month_return": -0.016536478142758715,
    "trailing_three_month_return": 0.09038129798218564,
    "trailing_one_year_return": 0.6517991188020209,
    "backtest_days": 3699,
    "description": "A risk-managed leveraged ETF strategy with multiple pre-position safety checks designed to reduce drawdowns while maintaining strong long-term compounding.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This strategy front-loads multiple pre-position 'safety checks' (RSI extremes, 200-day MA regime, and volatility conditions) that must clear before it commits to a leveraged ETF, otherwise defaulting to the conservative Frontrunner base. The design philosophy is drawdown reduction first: each check is a veto gate intended to keep the strategy out of leveraged positions during the conditions that historically precede large losses, while still compounding strongly over the long run.",
      "Over roughly 14 years it returns {annualized_rate_of_return:0}% annualized with a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility; the {sharpe_ratio} Sharpe and {calmar_ratio} Calmar are mid-pack for the cohort. In practice the safety checks moderate rather than eliminate leveraged drawdowns, and the deep max drawdown shows that no set of pre-entry filters fully neutralizes 3x ETF risk in a severe selloff. It suits an investor who wants a more cautious, gated version of leveraged tech exposure but understands the residual downside remains substantial."
    ],
    "how_it_works": [
      "Safety Checks takes an ensemble voting approach to position sizing. After the Frontrunner component (50% weight), the second half is itself an equal-weight portfolio of 10 independent safety conditions evaluated in parallel. Each condition tests a different aspect of QQQ's market state: 75-day cumulative return vs. moving-average return, 3-day return vs. standard deviation, 20-period EMA vs. SMA, multi-period RSI levels (10-period, 50-period, 100-period), and Price(QQQ) vs. SMA, checked from multiple angles.",
      "Each of the 10 conditions independently routes to either TQQQ (via a Price(SPY) > SMA gate and TQQQ/SPXL RSI check) or SH. Because all 10 are equal-weighted, the combined second component holds TQQQ proportional to how many conditions are currently passing, all 10 passing means near-full TQQQ allocation from this component, 5 of 10 means approximately equal TQQQ and SH.",
      "This consensus-voting structure creates a gradual risk-on/risk-off spectrum rather than binary switching. As market conditions deteriorate across multiple metrics simultaneously, the strategy systematically reduces TQQQ exposure signal by signal. Each condition that passes is a vote for equity; each that fails is a vote for defense. The strategy never has a single catastrophic 'gate open' moment, it degrades gracefully across its ensemble of checks."
    ],
    "signals": [
      {
        "name": "10-Condition QQQ Ensemble",
        "tag": "rsi",
        "description": "Parallel evaluation of cumulative return, EMA, multi-period RSI (10/50/100), and SMA conditions, each independently routes to TQQQ or SH."
      },
      {
        "name": "SPY SMA Filter (per condition)",
        "tag": "200d-ma",
        "description": "Each of the 10 ensemble conditions routes through Price(SPY) > SMA as a confirming uptrend check before entering TQQQ."
      },
      {
        "name": "Standard Deviation Comparison",
        "tag": "momentum",
        "description": "Short-period cumulative returns vs. standard deviation of returns used as volatility-adjusted momentum checks."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "Inherited from Frontrunner (50% weight): UVXY RSI >65 routes to SPXU or TQQQ based on SPY trend."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ is the risk-on asset; SH is the defensive asset; allocation between them reflects the ensemble vote count."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Reaches TQQQ, UPRO and SOXL. Exposure scales gradually rather than switching all at once, so partial leverage is the normal state rather than the exception.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis.",
      "signal": "A 10-condition ensemble creates a risk-on and risk-off spectrum rather than binary switching, smoothing the transitions that cause large single-period losses in simpler strategies. The drawdown record shows its limit: simultaneous multi-condition failures during sharp bear markets still produce significant losses before the ensemble fully exits.",
      "hedge": "SH is the only defensive instrument, an unleveraged inverse position, and there is no volatility leg.",
      "concentration": "Only four instruments are reachable in total. The ensemble's nuance is in when to be invested, not in what to hold."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-manhattan-project-2026",
    "hidden": true,
    "name": "zoop's Manhattan Project (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/cCi1mupGsluFmre7HpOm/details",
    "symphony_id": "cCi1mupGsluFmre7HpOm",
    "annualized_rate_of_return": 1.5228523831656706,
    "max_drawdown": -0.39156071248183766,
    "cumulative_return": 795778.756369,
    "calmar_ratio": 3.8891858519547142,
    "sharpe_ratio": 2.043410307694523,
    "standard_deviation": 0.5159697031873771,
    "min": -0.18793164578742494,
    "mean": 0.004183880198218928,
    "median": 0.001813348840248974,
    "max": 0.5462992514483667,
    "trailing_one_month_return": 0.17159677448065214,
    "trailing_three_month_return": 0.37613465881537844,
    "trailing_one_year_return": 0.3393212693229839,
    "backtest_days": 3699,
    "description": "A complex, multi-signal systematic strategy that integrates multiple independent market indicators to construct optimal leveraged positions, approaching market timing as a scientific discipline.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "The Manhattan Project is the most signal-dense zoop variant, integrating many independent market indicators (RSI, moving averages, momentum, and volatility tiers) to assemble what it treats as an optimal leveraged position at each rebalance, layered over the Frontrunner base. It approaches market timing as a quasi-scientific exercise: more inputs, more conditional branches, and a composite read of regime intended to position aggressively only when the weight of evidence agrees.",
      "The complexity translates into strong numbers: {annualized_rate_of_return:0}% annualized over roughly 14 years with a {sharpe_ratio} Sharpe and {calmar_ratio} Calmar, and a {max_drawdown_abs:0}% max drawdown that is shallower than most always-on leveraged peers. The long, multi-cycle backtest is a strength. The flip side of heavy signal-stacking is overfitting risk, since many tuned thresholds can fit the historical period more tightly than they generalize, so the excellent backtest should be read with the understanding that complex strategies carry more parameter risk out-of-sample."
    ],
    "how_it_works": [
      "The Manhattan Project is the most sophisticated multi-asset symphony in the library. In addition to the Frontrunner (50% weight), it adds a second signal block that routes through Treasury bonds (TLT price and RSI), short-term yields (BIL RSI), and commodity volatility (DBC standard deviation) as cross-market regime classifiers before determining equity exposure. The BIL RSI signal is a key differentiator: when T-bill prices weaken (BIL RSI falls below baseline, signaling rising short-term yields), the strategy turns cautious and routes to SH or TQQQ based on SPY RSI.",
      "When SPY RSI falls below 30: a very oversold broad market, the strategy triggers one of its most aggressive entries: a diversified basket of eight 3x leveraged ETFs simultaneously (SOXL, TECL, XHB, TQQQ, SPXL, UDOW, FAS, TNA). This 8-ETF leveraged basket treats extreme oversold broad-market conditions as a high-conviction buy signal across all leveraged sectors at once.",
      "In moderate market conditions, the strategy routes through TLT's price vs. SMA and RSI state, SPY's EMA-vs-SMA acceleration, SPY moving-average return comparisons, and DBC standard deviation to select from a wide ETF universe, including inverse tech (TECS, SOXS, SQQQ), Treasury leveraged ETFs (TMF for bull, TMV for bear), energy (ERX), healthcare (CURE), and emerging markets (EEM). This cross-asset routing makes the Manhattan Project capable of being positioned in almost any market regime."
    ],
    "signals": [
      {
        "name": "BIL RSI Yield Signal",
        "tag": "rsi",
        "description": "Rising T-bill yields (BIL RSI below baseline) triggers defensive routing; stable/falling yields supports TQQQ entry."
      },
      {
        "name": "TLT Trend and RSI",
        "tag": "200d-ma",
        "description": "Treasury bond price vs. SMA and RSI levels classify the long-rate regime and route to Treasury ETF exposure (TMF/TMV)."
      },
      {
        "name": "SPY EMA vs. SMA Acceleration",
        "tag": "momentum",
        "description": "Compares SPY's exponential to simple moving average to detect trend acceleration or deceleration as a regime signal."
      },
      {
        "name": "8-ETF Leveraged Basket Entry",
        "tag": "leveraged-etfs",
        "description": "SPY RSI <30 triggers simultaneous entry across 8 diversified 3x ETFs (SOXL, TECL, XHB, TQQQ, SPXL, UDOW, FAS, TNA)."
      },
      {
        "name": "DBC Volatility Filter",
        "tag": "momentum",
        "description": "Commodity standard deviation of returns used as a macro regime signal for cross-asset routing decisions."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 routes to SPXU (SPY above MA return) or TQQQ; higher UVXY tiers trigger deeper defensive routing."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "A wide leveraged set: TQQQ, UPRO, SPXL, TECL, SOXL, FAS, ERX, CURE, TNA, UDOW and TMF, with SPXS, SPXU, SQQQ, TECS and SOXS on the inverse side. Cross-asset breadth does not reduce the leverage, it spreads it across sectors.",
      "backtest_limits": "Bounded by CURE, the record begins in 2012 and contains no 2008 financial crisis. Recent quarters have been negative, which is a reminder that sophisticated cross-asset routing can still underperform in fast-moving markets.",
      "signal": "Cross-asset signal depth gives this more regime awareness than simpler strategies here, but complexity does not eliminate drawdowns and it does make the strategy harder to check by hand. This is one of the larger logic trees in this library.",
      "hedge": "The defensive side is unusually well equipped: SH, SPXU, SPXS, SQQQ, TECS and SOXS, plus TMF, AGG and GLD. Every inverse leg is directional, so none of them pays off in a volatility spike that does not become a sustained decline.",
      "concentration": "Thirty-two instruments spanning US equities, sectors, bonds, gold and international. This is the widest reachable universe of the zoop symphonies."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-kmlm-switcher-2026",
    "hidden": true,
    "name": "zoop's KMLM Switcher (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/4AuTagHMeiS4usdZEuDK/details",
    "symphony_id": "4AuTagHMeiS4usdZEuDK",
    "annualized_rate_of_return": 2.244138616944902,
    "max_drawdown": -0.5570216469011509,
    "cumulative_return": 1153.888539,
    "calmar_ratio": 4.028817604180376,
    "sharpe_ratio": 2.172752858951799,
    "standard_deviation": 0.6314828005847286,
    "min": -0.3132667211438863,
    "mean": 0.005444666906148246,
    "median": 0.0022988535094448093,
    "max": 0.5470858839984813,
    "trailing_one_month_return": -0.27629576226219343,
    "trailing_three_month_return": -0.3214180554990588,
    "trailing_one_year_return": 0.33699031075509134,
    "backtest_days": 1509,
    "description": "A regime-switching strategy that rotates between KMLM (a managed futures trend-following ETF) and leveraged equity ETFs, positioning for gains in both trending and rallying markets.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "vix-tiers",
      "managed-futures",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This is a regime-switching strategy that rotates between KMLM, a managed-futures, trend-following ETF that tends to do well when equities struggle, and leveraged equity ETFs, using RSI and volatility signals plus the Frontrunner base. The purpose is to be positioned for gains in two opposite environments: riding leveraged equities when markets rally, and pivoting to managed-futures trend exposure when they do not, creating a more all-weather return stream than a pure equity-leverage approach.",
      "It posts the headline-grabbing numbers of this library: {annualized_rate_of_return:0}% annualized, a {sharpe_ratio} Sharpe, and a remarkable {calmar_ratio} Calmar with only a {max_drawdown_abs:0}% max drawdown. The critical caveat is the backtest length. At roughly 5 years (1,377 trading days) it is far shorter than the 14-year zoop variants, and managed-futures diversification looked especially good across the specific 2021 to 2022 period when KMLM rallied as stocks fell. Those extraordinary ratios are therefore more period-dependent and should be discounted relative to the longer-tested strategies."
    ],
    "how_it_works": [
      "The KMLM Switcher pairs the Frontrunner with a second component focused on individual leveraged ETF dip-buying and tech-sector relative momentum. After the full 14-layer overbought cascade (which routes to SH on any RSI >79 extreme) and the UVXY volatility check, the strategy evaluates individual oversold readings: TQQQ RSI <30 triggers a TQQQ entry, SOXL RSI <30 triggers SOXL, SPXL RSI <30 triggers SPXL. A unique signal not found in other strategies: LABU (3x Biotech) RSI below 25 triggers a biotech sector dip-buy.",
      "When none of the individual dip-buy thresholds are met, the strategy uses a single relative RSI comparison as its default switch: if the 10-period RSI of XLK (Technology Select Sector SPDR) exceeds the baseline RSI, indicating tech sector short-term momentum is above average, it holds a four-ETF basket of TQQQ, SOXL, TECL, and SPXL simultaneously. When tech sector momentum falls below the threshold, the strategy holds SH.",
      "The strategy's shorter backtest history (≈5.5 years, reflecting instruments available since 2020) and the binary nature of its default allocation, full four-ETF leveraged basket vs. SH based on a single XLK RSI comparison, make it one of the more decisive regime-switchers in the library. The LABU biotech dip-buy and the sector-RSI comparison are unique features not found in the other zoop strategies."
    ],
    "signals": [
      {
        "name": "XLK Sector Relative Momentum",
        "tag": "momentum",
        "description": "10-period XLK RSI vs. baseline RSI: the primary regime switch: above baseline holds 4-ETF leveraged basket, below holds SH."
      },
      {
        "name": "Individual ETF RSI Dip-Buys",
        "tag": "rsi",
        "description": "TQQQ, SOXL, SPXL at RSI <30 and LABU at RSI <25 trigger targeted oversold entries before the XLK check."
      },
      {
        "name": "14-Layer Overbought Cascade",
        "tag": "rsi",
        "description": "RSI >79 checks across major ETFs plus defensive sector relative RSI comparisons, any trigger routes to SH."
      },
      {
        "name": "UVXY Volatility Routing",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 determines SPXU (if SPY above MA return) or TQQQ (if not) before the dip-buy checks."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "4-ETF basket (TQQQ, SOXL, TECL, SPXL) used when XLK momentum is positive; SH when not."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Reaches TQQQ, SPXL, TECL, SOXL and LABU, all 3x, with SPXU as the inverse leg. LABU adds 3x biotech, a sector with a different volatility profile from the rest of the universe.",
      "backtest_limits": "The shortest window of the zoop symphonies at roughly 5.5 years, and it reflects a predominantly bull market. Its Calmar is among the highest in this library, and that figure should be read against the 14-year records available for most other strategies here rather than taken at face value.",
      "hedge": "SH and SPXU are the inverse legs. KMLM, the managed-futures fund the strategy is named for, is read as a signal input rather than held as a position.",
      "concentration": "Aside from LABU, every risk-on holding is US large-cap growth or semiconductors."
    },
    "author_note": "Note: KMLM launched in November 2020. The 5.5-year backtest is shorter than most strategies here. Metrics are accurate as of last_updated."
  },
  {
    "slug": "zoops-upro-ftlt-2026",
    "hidden": true,
    "name": "zoop's UPRO FTLT (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/9ETFQi5cmSWq2mT4ZH2d/details",
    "symphony_id": "9ETFQi5cmSWq2mT4ZH2d",
    "annualized_rate_of_return": 0.9172153552217752,
    "max_drawdown": -0.3481339803057222,
    "cumulative_return": 14135.004885,
    "calmar_ratio": 2.6346619609390056,
    "sharpe_ratio": 1.5825437828520603,
    "standard_deviation": 0.4815454636401858,
    "min": -0.2156777580784799,
    "mean": 0.0030240745223983688,
    "median": 0.001547642702784735,
    "max": 0.5462989850699902,
    "trailing_one_month_return": 0.08087673352047475,
    "trailing_three_month_return": 0.0531564372298341,
    "trailing_one_year_return": 0.3908288659777521,
    "backtest_days": 3699,
    "description": "The S&P 500 counterpart to TQQQ FTLT: holds UPRO (3x S&P 500) for the long term with systematic safety exits, offering slightly lower returns and lower volatility than the QQQ-based version.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This is the S&P 500 counterpart to the TQQQ long-term strategy: it holds UPRO (3x S&P 500) for the long run with the same systematic safety-exit framework of 200-day MA regime gating, RSI/volatility checks, and the Frontrunner dip-buy base. Because the S&P 500 is broader and less concentrated than the Nasdaq 100, the strategy is designed to deliver similar leveraged trend-following behavior with a somewhat smoother ride than its QQQ-based sibling.",
      "Over roughly 14 years it returns {annualized_rate_of_return:0}% annualized with a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility, both lower than the TQQQ version, confirming the broader-index, lower-beta intent, while the {sharpe_ratio} Sharpe and {calmar_ratio} Calmar land mid-pack. It is the natural pick for an investor who wants the long-term-leverage-with-safety-exits concept but prefers S&P 500 breadth over Nasdaq 100 concentration, accepting modestly lower returns for modestly lower volatility."
    ],
    "how_it_works": [
      "UPRO FTLT ('For The Long Term') mirrors the TQQQ FTLT structure exactly, but substitutes UPRO (ProShares UltraPro S&P 500, 3x) for TQQQ in every branch. Where TQQQ FTLT defaults to Nasdaq 100 leverage, UPRO FTLT defaults to broad S&P 500 leverage. The core trend gate is Price(SPY) > SMA(): when SPY is above its simple moving average and SPXL (another 3x S&P ETF) RSI is below 80, the strategy holds UPRO. The Frontrunner component (50% weight) runs in parallel with its standard RSI(10) dip-buy logic.",
      "In downtrend conditions (SPY below SMA), the strategy does not simply hold cash. It checks TQQQ RSI <31 to dip-buy TECL (3x tech), SPY RSI <30 to re-enter UPRO, and works through tiered UVXY checks at 65, 74, and 84, evaluating TQQQ price vs. its own SMA before deciding whether to hold UPRO or switch to SH. Even in a downtrend, the strategy actively looks for oversold re-entry points into UPRO.",
      "The UPRO-for-TQQQ substitution produces meaningfully lower volatility, the S&P 500's broader sector diversification vs. Nasdaq 100's tech concentration reduces the standard deviation from 54-55% to 46.7%, and max drawdown from ~46% to ~{max_drawdown_abs:0}. For investors who want leveraged compounding but prefer broad market diversification over Nasdaq concentration, UPRO FTLT is the S&P 500 alternative within this strategy family."
    ],
    "signals": [
      {
        "name": "SPY SMA Gate",
        "tag": "200d-ma",
        "description": "SPY price vs. simple moving average is the primary trend classifier, determines uptrend UPRO hold vs. bear-recovery mode."
      },
      {
        "name": "SPXL RSI Overbought Check",
        "tag": "rsi",
        "description": "SPXL RSI >80 prevents UPRO entry even when SPY is above SMA, blocks leveraged entries at overbought extremes."
      },
      {
        "name": "UVXY Volatility Tiers",
        "tag": "vix-tiers",
        "description": "Tiered UVXY RSI checks at 65, 74, and 84 with TQQQ-vs-SMA confirmation determine SPXU entry or defensive routing."
      },
      {
        "name": "TECL/UPRO Dip-Buys",
        "tag": "rsi",
        "description": "TQQQ RSI <31 triggers TECL entry; SPY RSI <30 triggers UPRO, contrarian leveraged re-entries during downtrends."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "UPRO (3x S&P 500) is the core risk-on hold throughout; TECL used for bear-regime dip entries."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Built on UPRO rather than TQQQ, with TECL and SOXL also reachable. Its volatility and max drawdown are meaningfully lower than the TQQQ-based strategies in this library, and the S&P 500's broader base relative to the Nasdaq 100's concentration is the reason.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis.",
      "hedge": "SH and SPXU are the inverse legs, both directional and neither a volatility position.",
      "concentration": "Lower concentration than the Nasdaq-based strategies here is the entire thesis, and it is a difference of degree. This is still a single leveraged US equity bet when invested.",
      "suitability": "Still unsuitable for capital that cannot tolerate multi-year drawdown periods."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-leveraged-tqqq-symphony-2026",
    "hidden": true,
    "name": "zoop's Leveraged TQQQ Symphony (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/U6lT1G0PdE9fUxoy2opg/details",
    "symphony_id": "U6lT1G0PdE9fUxoy2opg",
    "annualized_rate_of_return": 1.0073128428808134,
    "max_drawdown": -0.5028526765032261,
    "cumulative_return": 27742.271669,
    "calmar_ratio": 2.0031967412116396,
    "sharpe_ratio": 1.5305662220220857,
    "standard_deviation": 0.5520020744698239,
    "min": -0.2156777173533072,
    "mean": 0.0033526814669429853,
    "median": 0.0014067326708022687,
    "max": 0.5462991190993123,
    "trailing_one_month_return": 0.07090780668587193,
    "trailing_three_month_return": -0.20388148987940968,
    "trailing_one_year_return": 0.20184821033192568,
    "backtest_days": 3699,
    "description": "An orchestrated TQQQ strategy that coordinates multiple timing signals like instruments in a symphony, each signal plays its role, and the strategy only acts when they are in harmony.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This TQQQ strategy 'orchestrates' multiple timing signals (RSI, 200-day MA, momentum, and volatility tiers) and acts only when they align, much like instruments playing in harmony, on top of the shared Frontrunner base. Conceptually it is close to the other TQQQ-long-term variants but frames its edge as signal coordination: each indicator must agree before leveraged exposure is taken, the goal being to avoid acting on any single signal in isolation.",
      "Across roughly 14 years it compounds at {annualized_rate_of_return:0}% annualized, but it carries the deepest max drawdown of the core TQQQ variants at {max_drawdown_abs:0}, with {standard_deviation:0} volatility and a {sharpe_ratio} Sharpe and {calmar_ratio} Calmar. The long backtest is reassuring, but the relatively weak Calmar shows that requiring signal 'harmony' did not, historically, buy meaningfully better drawdown protection than simpler approaches, making it a solid but not standout member of the TQQQ family."
    ],
    "how_it_works": [
      "The Leveraged TQQQ Symphony refines the standard 'SPY above SMA equals TQQQ' approach with three overbought guards that can block entry even during confirmed uptrends. When SPY is above its SMA, the strategy checks three conditions before entering TQQQ: TQQQ RSI >79 (TQQQ is overbought), SPY RSI >80 (S&P is overbought), and, uniquely, SPY 60-period RSI >60 (medium-term momentum is extended). All three must be absent for the strategy to hold TQQQ.",
      "The 60-period RSI check is the symphony's distinguishing feature. While short-term RSI (14-period) can look normal even during extended rallies, the 60-period RSI captures medium-term overbought conditions that develop over weeks. A 60-period SPY RSI above 60 signals that the market has been trending strongly for an extended period, increasing the risk of a mean-reversion event. The strategy accepts missed upside during these extended runs to reduce exposure near tops.",
      "When SPY is below its SMA, the strategy uses QQQ's own price vs. SMA and a cumulative return threshold: if QQQ is above its SMA but has already gained more than 5.5% cumulatively (momentum chasing risk), the strategy abstains. If QQQ has not yet rallied far, it buys TQQQ as a recovery play. When QQQ is also below its SMA, it holds SH."
    ],
    "signals": [
      {
        "name": "SPY SMA Trend Gate",
        "tag": "200d-ma",
        "description": "SPY price vs. SMA is the primary trend classifier, uptrend mode applies three overbought guards; downtrend mode uses QQQ momentum checks."
      },
      {
        "name": "60-Period SPY RSI Filter",
        "tag": "rsi",
        "description": "Unique medium-term check: RSI(60)(SPY) >60 blocks TQQQ entry in uptrends even when short-term RSI looks healthy."
      },
      {
        "name": "TQQQ/SPY Overbought Guards",
        "tag": "rsi",
        "description": "Short-term RSI on TQQQ (>79) and SPY (>80) as first-pass overbought checks before the 60-period filter."
      },
      {
        "name": "QQQ Cumulative Return Cap",
        "tag": "momentum",
        "description": "CumReturn(QQQ) >5.5% prevents momentum-chasing entries when QQQ is above SMA but has already rallied significantly."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "Inherited from Frontrunner: UVXY RSI >65 routes to SPXU or TQQQ based on SPY trend direction."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ is the risk-on position; TECL used for TQQQ RSI <31 dip entries; SH is the defensive hold."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "TQQQ, UPRO, TECL and SOXL. It carries one of the deeper drawdowns among the zoop symphonies.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis.",
      "signal": "A 60-period RSI guard and a cumulative return cap reduce the frequency of overbought entries. Neither can prevent losses once the underlying trend reverses sharply.",
      "hedge": "SH and SPXU are the inverse legs, and there is no volatility position.",
      "concentration": "The strong trailing returns and the drawdown are the same phenomenon: full allocation to one leveraged growth position when invested."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-tqqq-200d-ma-3x-2026",
    "hidden": true,
    "name": "zoop's TQQQ 200d MA 3x Leverage (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/ZBpjzxS9RkLzft9NNWhO/details",
    "symphony_id": "ZBpjzxS9RkLzft9NNWhO",
    "annualized_rate_of_return": 1.1055953884650074,
    "max_drawdown": -0.38973342301239755,
    "cumulative_return": 55970.262953,
    "calmar_ratio": 2.8367990097422,
    "sharpe_ratio": 1.6313229384299464,
    "standard_deviation": 0.5449224006170207,
    "min": -0.1537814999375129,
    "mean": 0.003527557189646264,
    "median": 0.0019513701814126705,
    "max": 0.5462991259784569,
    "trailing_one_month_return": -0.022261005998884253,
    "trailing_three_month_return": 0.526925326015536,
    "trailing_one_year_return": 1.3345853263553704,
    "backtest_days": 3699,
    "description": "The most straightforward strategy in the library: hold TQQQ when QQQ is above its 200-day moving average, otherwise hold cash. Simple, transparent, and historically powerful.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "200d-ma",
      "vix-tiers",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This is the simplest, most transparent strategy in the library: hold TQQQ when QQQ is above its 200-day moving average, otherwise move to cash, with the Frontrunner base handling opportunistic dip-buys. The single 200-day MA gate is one of the most studied and durable trend filters in systematic investing, and the appeal here is exactly that legibility. Anyone can understand, audit, and trust the rule, with no opaque stack of tuned thresholds.",
      "Over roughly 14 years it returns {annualized_rate_of_return:0}% annualized with a {max_drawdown_abs:0} max drawdown, {standard_deviation:0} volatility, and a {sharpe_ratio} Sharpe and {calmar_ratio} Calmar, performance fully competitive with far more complex variants. That is the noteworthy point: a one-rule strategy matches the multi-signal symphonies, a strong argument that most of the value comes from the trend gate itself rather than the added complexity. Its low overfitting risk and interpretability make it an excellent baseline for understanding leveraged trend-following."
    ],
    "how_it_works": [
      "TQQQ 200d MA 3x Leverage is the most transparent TQQQ strategy in the suite: the second component (50% weight) checks TQQQ's own price directly against its simple moving average, not SPY, not QQQ, but TQQQ itself. When TQQQ is above its SMA and RSI is below 77 (a slightly more sensitive overbought threshold than the 79-80 used elsewhere), the strategy holds TQQQ. When TQQQ is overbought or below its SMA, it moves to SH.",
      "The only exception to the strict SMA rule is an extreme oversold dip-buy: if TQQQ RSI falls below 30 while below the SMA, the strategy buys TQQQ against the trend as a mean-reversion bet, treating RSI <30 as a high-probability recovery signal that temporarily overrides the SMA exit. Outside of this exception, the strategy is a clean and auditable one-decision system: above SMA and not overbought equals TQQQ, everything else equals SH.",
      "The Frontrunner component (the other 50%) adds the standard oversold entries for semiconductors, Nasdaq, and S&P via RSI(10), plus the VXX/SPXU volatility routing through UVXY. The combined strategy uses the TQQQ SMA rule for its default path and Frontrunner's extreme-condition overrides for edge cases, making it one of the easiest to understand and audit in the entire library."
    ],
    "signals": [
      {
        "name": "TQQQ Price vs. SMA",
        "tag": "200d-ma",
        "description": "Primary signal: hold TQQQ when TQQQ's own price is above its SMA; hold SH when below."
      },
      {
        "name": "TQQQ RSI (77/30 Thresholds)",
        "tag": "rsi",
        "description": "RSI >77 triggers SH (overbought exit); RSI <30 overrides the SMA rule to buy an extreme dip."
      },
      {
        "name": "RSI(10) Dip-Buys (via Frontrunner)",
        "tag": "rsi",
        "description": "10-period RSI entries on SMH (<23), QQQ (<28), SPY (<28) from the Frontrunner component."
      },
      {
        "name": "UVXY Volatility Routing",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 routes to SPXU or TQQQ based on SPY trend direction, inherited from Frontrunner."
      },
      {
        "name": "Leveraged ETFs",
        "tag": "leveraged-etfs",
        "description": "TQQQ is the sole risk-on asset; SH is the defensive asset, the cleanest binary in the library."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "TQQQ, UPRO and SOXL long, SPXU inverse. TQQQ can fall 30 to 40 percent before it crosses below its own 200-day average, so the gate limits how long a decline is held, not how deep it gets before the exit.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis.",
      "signal": "A single moving-average crossing is the whole signal, so it can be whipsawed in choppy markets near the average. That transparency is the tradeoff: this is the most auditable and explainable entry point in this library for someone new to systematic leveraged strategies.",
      "hedge": "SH and SPXU are the inverse legs, and neither is a volatility position.",
      "concentration": "Five instruments in total, all US large-cap or semiconductor index leverage."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "zoops-soxl-growth-2026",
    "hidden": true,
    "name": "zoop's SOXL Growth (2026 Edition)",
    "symphony_url": "https://app.composer.trade/symphony/wcEUcb13v7M8bEluRc1h/details",
    "symphony_id": "wcEUcb13v7M8bEluRc1h",
    "annualized_rate_of_return": 1.6772886771523794,
    "max_drawdown": -0.6570146634761219,
    "cumulative_return": 1903932.4530180001,
    "calmar_ratio": 2.55289382474085,
    "sharpe_ratio": 1.7661830909775242,
    "standard_deviation": 0.6894343543284529,
    "min": -0.21153413150200728,
    "mean": 0.0048320130910869865,
    "median": 0.0011716048495877818,
    "max": 0.5462992331869387,
    "trailing_one_month_return": 0.17195952995295105,
    "trailing_three_month_return": 1.4643244078354578,
    "trailing_one_year_return": 3.7421740255092724,
    "backtest_days": 3699,
    "description": "The highest-risk, highest-return strategy among the zoop symphonies. Uses SOXL (3x Semiconductors) as its core instrument, accepting the most extreme drawdowns in exchange for explosive growth potential.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "max-drawdown",
      "vix-tiers",
      "standard-deviation",
      "inverse-etfs",
      "zoop"
    ],
    "last_updated": "2026-12-22",
    "ai_summary": [
      "This is the most aggressive zoop symphony, using SOXL (3x Semiconductors) as its core growth engine, governed by RSI, momentum, and volatility signals plus the Frontrunner base. Semiconductors are among the highest-beta corners of the market, and 3x leverage on top compounds that volatility. The strategy deliberately accepts extreme swings in exchange for the explosive upside that semiconductor leadership can deliver during a tech bull run.",
      "The numbers make the trade-off explicit: {annualized_rate_of_return:0}% annualized over roughly 14 years, but a brutal {max_drawdown_abs:0} max drawdown and {standard_deviation:0}% volatility, the highest-risk profile of the zoop set, which is why it carries max-drawdown and standard-deviation tags. Its {sharpe_ratio} Sharpe and {calmar_ratio} Calmar are respectable only because the returns are so large. This is a strategy for investors with the highest risk tolerance and a long horizon who can psychologically and financially survive losing roughly two-thirds of peak value."
    ],
    "how_it_works": [
      "SOXL Growth is structurally unique in the library: its primary signal is MaxDD (running maximum drawdown) of SOXL rather than a price-vs-SMA comparison. When SOXL's maximum drawdown reaches or exceeds 50%, the strategy enters a 'deep drawdown mode' where it calibrates position size using TQQQ's standard deviation of daily returns as a secondary volatility gauge. Low TQQQ volatility (std-dev ≤ 3.8%) routes to a three-ETF basket of SOXL, TQQQ, and SPXL; higher volatility triggers further branching based on TQQQ RSI and cumulative return readings.",
      "When SOXL's max drawdown is below 50% (a 'normal' drawdown regime), the strategy switches to using SOXL's own RSI and standard deviation. Below RSI 62.2 with low volatility (std-dev ≤ 4.92%), it holds SOXL alone. As RSI or volatility rises, nuanced sub-conditions comparing cumulative returns and MaxDD(TQQQ) thresholds determine whether to stay in SOXL, expand to a basket, or shift to SH.",
      "The risk-on basket in both regimes frequently includes TMF (3x 20-year Treasury Bull) or TMV (3x 20-year Treasury Bear) alongside SOXL, using Treasury duration exposure as a hedge within the leveraged position itself. This Treasury pairing inside an equity basket is a distinctive feature not found in the other zoop strategies, reflecting a more portfolio-construction-aware approach to managing semiconductor 3x leverage."
    ],
    "signals": [
      {
        "name": "MaxDD(SOXL) Regime Gate",
        "tag": "max-drawdown",
        "description": "SOXL running maximum drawdown ≥50% triggers 'deep drawdown mode' with TQQQ volatility-based allocation calibration."
      },
      {
        "name": "Standard Deviation Filters",
        "tag": "momentum",
        "description": "TQQQ and SOXL daily return standard deviation thresholds (3.8%, 4.92%, 5.41%, 18%) classify volatility regime within each MaxDD branch."
      },
      {
        "name": "SOXL/TQQQ RSI and Cumulative Returns",
        "tag": "rsi",
        "description": "SOXL RSI (62.2, 57.5), TQQQ RSI (≥50), and cumulative returns (-12%, -20%) calibrate position choice within each MaxDD regime."
      },
      {
        "name": "TMF/TMV Treasury Pairing",
        "tag": "leveraged-etfs",
        "description": "Long and inverse Treasury ETFs held alongside equity positions as an in-position duration hedge, not a standalone defensive asset."
      },
      {
        "name": "UVXY Volatility Check",
        "tag": "vix-tiers",
        "description": "UVXY RSI >65 routes to SPXU or TQQQ: inherited from the Frontrunner component (50% weight)."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "SOXL's 3x semiconductor leverage produces the most extreme price swings of any instrument in this suite, and this is the highest-risk strategy among the zoop symphonies on both drawdown and volatility. TMF and TMV add 3x long and short Treasury exposure on top.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and contains no 2008 financial crisis. It does contain the 2022 semiconductor bear, which is where much of the drawdown comes from.",
      "signal": "Max drawdown and standard deviation signals help time entries and exits, but both are computed from realised volatility, so they respond after a move rather than ahead of one.",
      "hedge": "SH and SPXU are the inverse legs, both broad-market rather than semiconductor. TMF is the closest thing to ballast here, and it failed in that role in 2022 when bonds and equities fell together.",
      "concentration": "Semiconductor sector concentration means a major sector drawdown can produce 60 to 80 percent peak-to-trough losses even with protective routing.",
      "suitability": "Only appropriate as a small satellite allocation within a diversified portfolio."
    },
    "author_note": "Metrics are accurate as of the last_updated date. Update quarterly via RUNBOOK.MD."
  },
  {
    "slug": "s90-half-low-catch",
    "name": "s90 50/40 maxDD (Half Low Catch)",
    "symphony_url": "https://app.composer.trade/symphony/K8ql2SKFd4VDBemIstEr/details",
    "symphony_id": "K8ql2SKFd4VDBemIstEr",
    "annualized_rate_of_return": 4.1099364415838755,
    "max_drawdown": -0.5367734527315466,
    "cumulative_return": 83.813388,
    "calmar_ratio": 7.6567431207134495,
    "sharpe_ratio": 2.3597501613112333,
    "standard_deviation": 0.8268776847649596,
    "min": -0.18687842171046243,
    "mean": 0.007742955357177669,
    "median": 0.0032166248991862822,
    "max": 0.5462752940781213,
    "trailing_one_month_return": 0.1924692661795666,
    "trailing_three_month_return": 0.24197842994717544,
    "trailing_one_year_return": 3.4914126149054825,
    "backtest_days": 685,
    "description": "An equal-weighted 50/50 blend of a 'low catchers' waterfall that waits for catastrophic 3x ETF crashes across semiconductors, biotech, China, financials, small caps, and global markets at RSI thresholds far below typical oversold levels, and a full 's90 50/40 maxDD' bull/bear regime strategy that stays actively invested in leveraged equities and volatility hedges.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "momentum",
      "vix-tiers",
      "mean-reversion"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This strategy is an equal-weighted 50/50 blend of two components that run side by side. The 'low catchers' half is a waterfall of extreme oversold triggers across 3x ETFs (semiconductors, biotech, China, financials, small caps, global markets) that stays dormant until an asset reaches a genuine washout, then buys the snapback at RSI levels far below conventional oversold thresholds. The other half is a complete 's90 50/40 maxDD' bull/bear regime strategy that is always invested, rotating between leveraged equity baskets (SOXL, TQQQ, TECL, UPRO), volatility hedges (UVXY, VIXY), and a small BIL/GLD/TLT ballast sleeve. So the portfolio is never wholly idle: one half hunts capitulation while the other actively trades the trend.",
      "Its backtested figures are spectacular ({annualized_rate_of_return:0} annualized, a {sharpe_ratio} Sharpe, and an {calmar_ratio} Calmar with a {max_drawdown_abs:0} max drawdown) but they demand heavy skepticism. The backtest is just 2.4 years ({backtest_days} trading days), by far the shortest in the library, and a strategy weighted half toward deep-dip-buying will look extraordinary in any window that happens to contain sharp V-shaped recoveries. These returns are almost certainly not repeatable out-of-sample; the strategy is best viewed as an illustration of the mean-reversion-plus-regime concept rather than a realistic expectation, and the short, period-specific backtest is its single most important caveat."
    ],
    "how_it_works": [
      "This strategy is an equal-weighted 50/50 combination of two independent components that run at the same time. The first, 'low catchers,' is a waterfall of extreme oversold conditions across a diversified basket of 3x leveraged ETFs that holds nothing until a genuine washout appears; unlike the other strategies in this library that use RSI extremes in the 22-31 range, it pushes entry thresholds far lower, as tight as RSI 14 for some ETFs. The second, 's90 50/40 maxDD,' is a complete bull/bear regime strategy (described below) that is always invested. Because the two halves are equal-weighted, the portfolio always has the regime component working even while the low-catchers half waits for a crash.",
      "The low-catchers component opens with two initial gates: if QQQ's 10-day moving-average return falls below -2.4% (broad Nasdaq deterioration), the strategy buys SOXL. If QQQ is not yet weak, it checks for catastrophic SOXL crashes directly, a 1-day return below -31%, 2-day cumulative return below -37%, or 5-day cumulative return below -57% each trigger a SOXL entry. These are flash-crash and multi-day collapse conditions, not routine corrections. When UVXY's 10-period RSI exceeds 88, far above the 65 threshold used elsewhere in this library, the strategy also buys SOXL, treating extreme volatility panic as a contrarian semiconductor buy signal.",
      "After the SOXL-specific triggers, the low-catchers component cascades through individual 3x ETF RSI checks in strict priority order: LABU (3x biotech) RSI < 22, YINN (3x China) RSI < 14, UDOW (3x Dow) RSI < 18, FAS (3x financials) RSI < 15, TNA (3x small cap) RSI < 16, URTY (3x Russell 2000) RSI < 16, KORU (3x South Korea) RSI < 17, NAIL (3x homebuilders) RSI < 15, and additional ETFs further down the tree. Each asset independently catches its own sector's extreme bottom, and if none triggers the low-catchers half simply holds nothing that day. The other half, the 's90 50/40 maxDD' regime strategy, first applies the same SOXL crash gates and then splits on SPY's 200-day moving average into a Bull Market and a Bear Market branch. Each branch runs a long ladder of overbought RSI ceilings that rotate into UVXY or VIXY volatility hedges near froth, holds equal-weighted SOXL/TQQQ/TECL or roughly 80% UPRO when the trend is intact, and in the bear branch reserves a small ballast sleeve of about 6.7% each in BIL, GLD and TLT, the drawdown-control element the '50/40 maxDD' name refers to."
    ],
    "signals": [
      {
        "name": "Extreme Multi-ETF RSI Waterfall",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "10-period RSI thresholds of 14 to 22 across LABU, YINN, UDOW, FAS, TNA, URTY, KORU, NAIL, and others, the tightest RSI entry gates in the library."
      },
      {
        "name": "SOXL Multi-Window Crash Detection",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Return(1)",
          "Return(2)",
          "Return(5)"
        ],
        "description": "1-day (<-31%), 2-day (<-37%), and 5-day (<-57%) cumulative return checks on SOXL trigger semiconductor entries at catastrophic crash levels."
      },
      {
        "name": "QQQ Trend Gate",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "MA return(10)"
        ],
        "description": "QQQ 10-day moving-average return < -2.4% triggers SOXL as a broad Nasdaq deterioration entry."
      },
      {
        "name": "UVXY Extreme Fear Signal",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "UVXY RSI(10) > 88: far above the library standard of 65, triggers SOXL as a contrarian panic-buy at extreme volatility spikes."
      },
      {
        "name": "Diversified 3x Leveraged Basket",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "SOXL, LABU, YINN, UDOW, FAS, TNA, URTY, KORU, NAIL, nine or more 3x leveraged ETFs across sectors and geographies, each caught at their own extreme RSI bottom."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "A large leveraged universe: SOXL, TQQQ, TECL, UPRO, UDOW, URTY, TNA, FAS, LABU, DPST, NAIL, KORU, YINN, BITX, AGQ, UGL and TMF, with SQQQ, SBIT, GLL and ZSL on the short side. It is among the most volatile strategies in this library.",
      "backtest_limits": "This is the shortest record here, roughly 2.4 years from early 2024, bounded by SBIT. The extraordinary annualised return and risk-adjusted ratios reflect a predominantly bull market containing exactly the volatility spikes this strategy is built to catch. They should be read with significant caution, and a longer out-of-sample record is required before they can be taken at face value.",
      "signal": "Only the low-catchers half sits idle waiting for extremes; the other half is a fully-invested bull/bear regime strategy, so the portfolio is not mostly in cash. BIL appears only as a small ballast sleeve in the bear branch. The low drawdown relative to the volatility owes more to the regime half's overbought volatility hedges and to the short, favourable test window than to sitting out.",
      "hedge": "UVXY, VIXY, SQQQ, TLT and SBIT are all reachable, so both volatility and inverse legs exist. UVXY and VIXY decay from VIX futures roll costs and work only as short-term positions.",
      "concentration": "Twenty-seven instruments are reachable, but the deployment rule concentrates capital into whichever one is at an extreme. Breadth of universe is not breadth of position."
    },
    "author_note": "Note: Backtest covers approximately 2.4 years (about {backtest_days} trading days from early 2024). All metrics reflect this short window. Interpret with caution. Metrics are accurate as of the last_updated date.",
    "tldr": {
      "thesis": "Two strategies share the book in equal halves. One is a 21-rung ladder waiting for catastrophic oversold prints in leveraged sector funds, which is the half the name advertises. The other is a complete bull/bear engine that is almost always holding leveraged equity. In a reconstruction of the logic over real prices the ladder found something to buy on 15 of {backtest_days} days, so for roughly 97 days in every 100 this is the engine running on the whole portfolio and the low catchers are machinery sitting idle.",
      "works_well_in": [
        "Sustained equity uptrends, which is nearly the whole record. The engine splits on whether SPY closes above its 200-day average, and in a reconstruction over real prices that test passed on 91.1% of days. Its default state on the other side of that gate is 3x long the S&P.",
        "Sharp panics that resolve quickly, because the volatility legs were timed well rather than held. Across only the days the logic named them, UVXY compounded +107.0% over 55 days and VIXY +54.6% over 76 days, while over the backtest window itself those two funds fell 88.6% and 66.7%.",
        "A genuine blow-off top in a metal. The single low-catcher rung that fires with any regularity is the short-silver one, and across its ten fires it returned +105.3%, though +49.4% of that came from one session on 30 January 2026."
      ],
      "struggles_in": [
        "A real bear market, which the record does not contain. The engine's bear branch ran on 53 of {backtest_days} days, in four short stretches between March 2025 and April 2026. Nothing here shows what the logic does in a decline that lasts quarters rather than weeks.",
        "Whipsaw around the 200-day average, where the entire engine changes character on a single crossing. There is no buffer or confirmation on that gate: one close either side of the line swaps a 3x-long default for a branch that can hold volatility.",
        "Any market that does not produce extremes. The low-catcher ladder only pays when something falls far enough to trip a threshold set well below conventional oversold, and 16 of its 21 rungs never fired once in the reconstruction.",
        "Conditions where the cost of holding matters more than the direction. Roughly 22% of days hold a volatility fund, and both UVXY and VIXY lose value structurally whenever they are held for longer than the move they were bought for."
      ]
    },
    "assumptions": {
      "market": [
        "**The 2024 to 2026 window is representative of the future.** This is the largest assumption on the page, and a bigger one here than anywhere else in the library. The backtest is {backtest_days} trading days, the {shortest_record} of any strategy here, and it contains one long equity bull market: SPY rose 51.7% across it while SOXL rose 160.0%. Its only declines were brief.",
        "**Leveraged sector funds mean-revert from extremes.** Every rung of the low-catcher ladder is a bet that a fund which has fallen far enough will bounce rather than keep falling. That is a bet the record barely tests, because the thresholds are set so low that almost nothing reached them.",
        "**A 200-day moving average is the right way to tell a bull market from a bear one.** It is the only thing separating the two halves of the engine, and it is a single unbuffered comparison of one close against one average.",
        "**Volatility can be bought profitably as a long position rather than a hedge.** In a sustained uptrend the bull branch buys VIXY when SPY's 60-day or 200-day RSI runs hot, which is a bet against the trend the same branch is otherwise riding."
      ],
      "structural": [
        "**16 of the 21 low-catcher rungs never fired.** In a reconstruction of the logic over real prices across the backtest window, only five ever selected anything: the 2-day SOXL crash rung once, the UVXY spike rung twice, the homebuilder rung once, the bitcoin rung once, and the short-silver rung ten times. The biotech, China, Dow, financials, small-cap, Korea, regional-bank, bond and gold rungs did not trigger on a single day. The ladder the strategy is named for is mostly untested rather than proven.",
        "**One nested test in the bear branch can never pass.** The logic asks whether UVXY's 10-day RSI is above 99 and then, inside that branch, whether the same reading is below 84. Nothing satisfies both, so the UVXY and BIL pair behind the inner test is unreachable and that branch always resolves to SOXL.",
        "**The bull branch carries two assets at zero weight.** Its split allocates 100% to the decision tree and exactly 0% to both GLD and SPY. They appear in the asset list and can never receive capital from that branch.",
        "**The bear branch is only 80% logic.** The remaining fifth is a fixed sleeve of BIL, GLD and TLT at roughly 6.67% each, held regardless of what the tree decides. Since the bear branch ran on 53 days, that sleeve is a small part of a small part of the record.",
        "**Thresholds are tuned to the digit.** RSI limits of 22, 14, 18, 15, 16, 17, 10, 9, 12, 88, 92 and 99 sit beside return limits of -31%, -37%, -57%, -25%, -20%, -16% and -24%. Nothing in the logic explains why any of them is that number rather than the one beside it, and the symphony's own title records a target Sharpe and standard deviation, which is what a fitted result looks like.",
        "**The backtest cannot start earlier, and the reason is an asset the logic never buys.** SBIT, the inverse bitcoin fund, first traded on 2 April 2024 and is the youngest instrument in the universe. From its first close to the last day in this project's price data is 604 trading days, against the {backtest_days} the pipeline records. SBIT is reachable only from the final low-catcher rung, which never fired.",
        "**These are leveraged and inverse funds, and several are thinly traded.** The universe runs to 27 instruments including 3x sector funds, 2x metals funds and inverse bitcoin. Modelled slippage of 0.50% is written into the symphony's own title, which is an unusually frank admission that fills are expected to cost real money."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained equity bull",
        "expected": "Strong",
        "why": "SPY holds above its 200-day average, the engine's default state is 3x long, and the low catchers stay idle. This is the state the headline return was earned in.",
        "example": "1 Apr to 10 Jul 2024: SPY +7.8%, SOXL +43.3%, TECL +39.0%."
      },
      {
        "regime": "Sharp panic, quick resolution",
        "expected": "Strong",
        "why": "The crash rungs and the volatility legs both fire, and the recovery is fast enough that the leveraged longs are back on before the bounce finishes.",
        "example": "3 to 8 Apr 2025, the tariff selloff: SPY -7.5%, SOXL -27.7%, UVXY +54.4%."
      },
      {
        "regime": "Rebound off a panic low",
        "expected": "Strong",
        "why": "The engine returns to leveraged equity while the recovery runs, and the semiconductor leg is the most levered way it can express that.",
        "example": "9 Apr to 30 Jun 2025: SOXL +97.3%, TECL +81.0%, UVXY -42.5%."
      },
      {
        "regime": "Extended drawdown below the 200-day",
        "expected": "Mixed",
        "why": "The bear branch takes over and can hold volatility or inverse funds, but it ran on only 53 days in the whole record, so this is the least evidenced state on the page.",
        "example": "19 Feb to 8 Apr 2025: SPY -18.8%, SOXL -73.7%, UVXY +173.1%, SQQQ +103.6%."
      },
      {
        "regime": "Metal blow-off and crash",
        "expected": "Strong, and almost entirely untested",
        "why": "The short-silver rung is the only low catcher that fires with any regularity. It sells strength rather than buying weakness, which makes it the odd one out in a ladder described as catching lows.",
        "example": "The rung fired on 10 days and returned +105.3%. On 30 Jan 2026 alone SLV fell 28.5%, the largest single-day fall in this site's price history, which begins in 2010, and ZSL rose 49.4%."
      },
      {
        "regime": "Prolonged bear market",
        "expected": "Unknown",
        "why": "There is no such period in the record. The longest continuous stretch below the 200-day average was 24 trading days. Every figure on this page describes a market that recovered quickly.",
        "example": "Bear branch spans: 10 to 21 Mar 2025, 26 Mar to 3 Apr 2025, 7 Apr to 9 May 2025, and 20 Mar to 7 Apr 2026."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each figure is the move in that ticker between the first and last trading day of the window, computed from daily closes. The regimes themselves were identified by reconstructing this strategy's state machine over those same closes, which is a reading of the logic rather than a backtest: it carries no fees, no slippage and no rebalance timing, and it answers only which asset the rules would name on a given day. It reproduces the split the strategy is built around, finding the engine on the whole portfolio for 590 of {backtest_days} days and the low catchers active on the other 15, which is the reason it is trusted this far and no further. Prices for 13 of the 27 instruments are not carried in this site's own price file and were fetched separately from the same source for this analysis."
  },
  {
    "slug": "holy-grail",
    "name": "The Holy Grail (Original)",
    "symphony_url": "https://app.composer.trade/symphony/MmQbpf2U5TMQFmr9Nt2e/details",
    "symphony_id": "MmQbpf2U5TMQFmr9Nt2e",
    "annualized_rate_of_return": 1.4480692640780375,
    "max_drawdown": -0.4742008560429207,
    "cumulative_return": 806151.447366,
    "calmar_ratio": 3.0537044495486323,
    "sharpe_ratio": 1.728583258220202,
    "standard_deviation": 0.6305192621597268,
    "min": -0.22093817267106597,
    "mean": 0.004325020002201025,
    "median": 0.0030949896947172206,
    "max": 0.5001155808355615,
    "trailing_one_month_return": -0.08377090260345721,
    "trailing_three_month_return": -0.12064070222164447,
    "trailing_one_year_return": 0.12536765250884208,
    "backtest_days": 3827,
    "description": "A TQQQ-centric trend-following strategy that stays long leveraged tech in bull markets, hedges to UVXY when overbought, and rotates into dip-buying or short positions when TQQQ breaks below its 200-day moving average.",
    "tags": [
      "rsi",
      "200d-ma",
      "leveraged-etfs",
      "momentum",
      "inverse-etfs",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "The original Holy Grail is a TQQQ-centric trend-follower: it stays long leveraged tech while TQQQ holds above its 200-day moving average, hedges into UVXY when the market is overbought, and rotates into dip-buying or outright short positions once TQQQ breaks below the 200-day line. The logic is a clean three-state machine of bull (long leverage), froth (volatility hedge), and bear (dip-buy or short), designed to participate fully in uptrends while having explicit, pre-defined responses to overheating and to regime breakdown.",
      "Over a long 15-year backtest it returns {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and {calmar_ratio} Calmar, while the {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility mark it as aggressive. The lengthy test window through multiple bear markets is a meaningful strength, and the explicit short and hedge branches mean it is built to profit from, not merely survive, downturns. It suits investors who want active bull-and-bear leveraged tech exposure governed by a transparent moving-average regime rule."
    ],
    "how_it_works": [
      "The Holy Grail uses TQQQ's own 200-day moving average as the primary regime gate. When TQQQ is trading above its 200d MA, the strategy enters bull mode and holds an RSI-gated TQQQ position. Within bull mode, if TQQQ's RSI(10) exceeds 79, signaling short-term overbought conditions, the position pivots to UVXY (a leveraged long VIX-futures ETF) as a defensive hedge. Otherwise, the strategy holds TQQQ directly. Each state holds a single asset at full weight and the symphony has no fixed rebalance schedule, so it simply stays in the selected position until a signal flips it, keeping turnover tied to how often the regime and RSI gates change.",
      "When TQQQ falls below its 200-day moving average (bear mode), the strategy shifts to opportunistic dip-buying. The first gate checks if TQQQ RSI(10) is below 31; if so, it buys TECL (3x Technology) as the most beaten-up leveraged tech proxy. If TQQQ RSI isn't that extreme, it checks SOXL RSI(10) below 30 and buys SOXL (3x Semiconductors) as an alternative crash entry. These two sequential checks are designed to capture violent capitulation bounces in tech and semiconductor markets during corrections.",
      "If neither dip-buy condition triggers in bear mode, the strategy evaluates TQQQ relative to its 20-day moving average. If TQQQ is also below the 20d MA, it runs a relative RSI filter between SQQQ (3x inverse QQQ) and BSV (short-term bonds), selecting whichever shows higher RSI(10), either profiting from continued Nasdaq decline or rotating to capital preservation. If TQQQ is below its 200d MA but above the 20d MA, the strategy holds TQQQ outright, trusting the shorter-term uptrend to continue within the longer-term downtrend context."
    ],
    "signals": [
      {
        "name": "TQQQ 200-Day MA Trend Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Primary regime filter: TQQQ's own price vs. its 200d MA. Above = bull mode (RSI-guarded TQQQ). Below = bear mode (dip-buying and defensive logic). Distinct from strategies using SPY as the trend reference."
      },
      {
        "name": "TQQQ RSI(10) Overbought Guard",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "In bull mode: TQQQ RSI(10) > 79 -> rotate to UVXY. Prevents holding a massively extended leveraged position. The 79 threshold is tighter than the 80 commonly used, catching overbought conditions slightly earlier."
      },
      {
        "name": "Bear Dip-Buy: TECL & SOXL",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "In bear mode: TQQQ RSI(10) < 31 -> buy TECL (3x Technology). SOXL RSI(10) < 30 -> buy SOXL (3x Semiconductors). Sequential checks catch tech and semiconductor capitulation events."
      },
      {
        "name": "Bear Momentum Filter: SQQQ vs BSV",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "RSI(10)"
        ],
        "description": "When in bear mode and no dip-buy triggers: RSI(10) filter between SQQQ and BSV. Selects the higher-RSI asset, either pressing the short-QQQ trade or rotating to short-term bonds for capital preservation."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "TQQQ, TECL and SOXL are the risk-on holdings. The drawdown reflects both the strategy's guardrails and the unavoidable severity of 3x leveraged drawdowns, and UVXY decays rapidly from VIX futures roll costs, so it is not viable as a long-term hold.",
      "backtest_limits": "Bounded by UVXY, the record begins in late 2011 and misses the 2008 financial crisis entirely. It shares that window exactly with TQQQ For The Long Term and Mean Reversion Comparison to Python Code, which makes those three directly comparable to each other and to nothing else in this library.",
      "signal": "Using TQQQ's own 200-day average rather than SPY's as the primary gate means the strategy can flip to bear mode purely from leveraged-instrument volatility: TQQQ can cross below its average while QQQ remains in an uptrend. Because each state holds a single asset at full weight with no fixed rebalance schedule, turnover is driven entirely by how often the regime and RSI gates flip rather than by periodic rebalancing.",
      "hedge": "SQQQ and UVXY are the defensive legs. UVXY functions here only as a short-term hedge during overbought extremes, because its roll decay makes any longer hold a losing position by construction.",
      "concentration": "Six instruments, all Nasdaq, technology or semiconductor exposure, with no non-equity ballast beyond BSV."
    },
    "tldr": {
      "thesis": "One gate decides everything: is TQQQ trading above its own 200-day moving average. Above it, the strategy is 3x long the Nasdaq unless a 10-day RSI above 79 flips it into UVXY for a few days. Below it, four nested tests choose between buying the dip in leveraged tech, going short, or parking in short-term bonds. It holds exactly one fund on every single day of the record, and that fund was TQQQ on 83.4% of all days. The Holy Grail is, in practice, leveraged Nasdaq with an exit.",
      "works_well_in": [
        "Long uptrends, which is most of the record. In a reconstruction of the logic over real prices, TQQQ closed above its 200-day average on 2,945 of {backtest_days} days, and above that gate the strategy held TQQQ on 95.1% of them. The {annualized_rate_of_return} annualized return is overwhelmingly this one state.",
        "Deep bear markets that last long enough for the gate to stay shut. Across the 2022 decline the reconstruction was in SQQQ or bonds for most of the span while SPY fell 24.5%, and SQQQ rose 120.7% over that window. This is the case the strategy was clearly designed for and the case it handles best.",
        "Vertical crashes, for the same reason. Through the COVID crash the reconstruction ended higher while SPY fell 33.7%, because the gate shut early and the short leg carried it. Across the days the rules named it, SQQQ compounded +680.9% over 195 days held.",
        "Frothy tops inside an uptrend. The RSI 79 test moved into UVXY on roughly 5% of above-gate days, and across the 143 days it was ever held UVXY compounded +1,493.3%, against a fund that loses value structurally over any longer horizon."
      ],
      "struggles_in": [
        "Short sharp selloffs, which is the single clearest weakness in the record. The gate shut 42 separate times and the median stretch below it lasted 4 trading days. 25 of those 42 stretches lasted 5 days or fewer, so most of the time the regime switch fires it is switching into a decline that is already over.",
        "Any decline where the bear branch stays long. Below the gate the logic still held TQQQ on 40.4% of days, because its innermost else returns to 3x long whenever TQQQ closes above its 20-day average. Being below the 200-day is not the same as being defensive here.",
        "Falling knives in semiconductors. The SOXL rung buys 3x semis when their 10-day RSI drops under 30, and it is the only leg in the entire strategy that lost money on the days it was held: -14.8% over 20 days.",
        "Choppy markets generally. The allocation changed on 348 of {backtest_days} days, about once every 11 trading days, and every one of those changes is a full move between single concentrated positions rather than a trim."
      ]
    },
    "assumptions": {
      "market": [
        "**The Nasdaq keeps outperforming, and leverage keeps paying for itself.** 83.4% of the capital in this strategy was in TQQQ, and that leg compounded +83,040.9% across the 3,125 days it was held. The {cumulative_return} headline is essentially a bet on 3x Nasdaq that was placed in 2011 and has been right ever since.",
        "**A 200-day moving average separates bull markets from bear markets.** This is the load-bearing assumption of the whole design. It is one close compared to one average, with no buffer, no confirmation window and no second opinion, and it was crossed 83 times in {backtest_years} years.",
        "**Oversold means cheap.** Two of the bear-branch tests buy weakness: TECL when TQQQ's RSI drops below 31, SOXL when its own RSI drops below 30. Both are 3x funds, so each is a bet that a violent decline reverses before leverage compounds against it.",
        "**Overbought means a top is near.** The RSI 79 test in the bull branch sells the trend it is otherwise riding and buys volatility instead. It worked across the record, but it is a countertrend bet inside a trend-following strategy."
      ],
      "structural": [
        "**The bear branch is long 3x Nasdaq on 40.4% of its days.** This is the most important thing on the page and it is not visible from the description. Below the 200-day gate the logic checks four conditions in order, and if none of them fires it holds TQQQ. In the Q4 2018 selloff the reconstruction fell 42.4% while SPY fell 19.2%, and TQQQ fell 57.5% across that window while SQQQ rose 92.7%.",
        "**The strategy is never diversified.** It holds exactly one fund on 100% of days across the entire record. There is no sleeve, no partial hedge and no cash buffer: every day is a single concentrated position in a leveraged or inverse fund, or in BSV.",
        "**The short-and-bonds choice is decided by relative RSI, not by direction.** When TQQQ is below both its 200-day and 20-day averages, the logic ranks SQQQ and BSV by 10-day RSI and takes whichever is higher. It is picking between a 3x inverse fund and a short-term bond fund on a momentum reading, so nothing in that test asks whether shorting is a good idea.",
        "**The safe asset is not very safe and not very productive.** BSV was held on 149 days and compounded +4.7% across them. It is the only unleveraged holding in a six-fund universe where every other name moves at three times the market or worse.",
        "**{standard_deviation} annualized volatility and a {max_drawdown_abs} maximum drawdown are the price of the record above.** A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar are strong, but they are computed on a path that nearly halved at its worst point, and the underlying holdings routinely move more than 5% in a day. The worst single day in the record was {worst_day}.",
        "**Thresholds are specific in a way the logic does not explain.** RSI limits of 79, 31 and 30, moving averages of 200 and 20 days, an RSI lookback of 10. Nothing in the design says why 79 rather than 78, and a strategy named The Holy Grail with a {sharpe_ratio} Sharpe over {backtest_years} years is exactly what a well-fitted rule set looks like.",
        "**The record starts in late 2011, so the 2008 crisis is absent.** The backtest covers {backtest_days} trading days beginning 3 October 2011, bounded by the launch of UVXY. The one environment that would most test a leveraged trend-follower, a multi-year bear market with a credit event inside it, is not in the sample."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained uptrend",
        "expected": "Strong",
        "why": "TQQQ holds above its 200-day average and the strategy is simply 3x long the Nasdaq. This state covers 2,945 of {backtest_days} days and produced nearly all of the headline return.",
        "example": "2023 AI bull: SPY +26.7%, TQQQ +204.9%, and the reconstruction held TQQQ on 88% of days."
      },
      {
        "regime": "Long, deep bear market",
        "expected": "Strong",
        "why": "The gate stays shut long enough for the short leg to work, and the nested tests spend most of the decline in SQQQ or BSV rather than back in leveraged longs.",
        "example": "2022 bear market: SPY -24.5%, TQQQ -78.8%, SQQQ +120.7%. The reconstruction held SQQQ on 43% of days."
      },
      {
        "regime": "Vertical crash",
        "expected": "Strong",
        "why": "A fall fast enough to break the 200-day average decisively puts the strategy short while the decline is still running, and the inverse fund gains faster than the index falls.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, TQQQ -69.8%, SQQQ +84.4%, UVXY +552.3%."
      },
      {
        "regime": "Short, sharp selloff",
        "expected": "Poor",
        "why": "The clearest weakness on the page. The gate shuts, but the bear branch's default is still TQQQ, so a decline can inflict full 3x losses before any defensive rung fires, and the reversal often comes before the strategy has committed.",
        "example": "Q4 2018 selloff: SPY -19.2%, TQQQ -57.5%. The reconstruction fell 42.4% despite holding SQQQ on 19% of days."
      },
      {
        "regime": "Choppy market around the 200-day",
        "expected": "Poor",
        "why": "Every crossing of an unbuffered gate is a full switch between concentrated leveraged positions. 25 of the 42 stretches below the gate lasted 5 trading days or fewer.",
        "example": "2015 to early 2016: SPY -12.2%, TQQQ -40.1%, and the reconstruction fell 33.0% while rotating between four funds."
      },
      {
        "regime": "Semiconductor capitulation",
        "expected": "Poor",
        "why": "The SOXL rung buys 3x semiconductors on a 10-day RSI below 30, which is a bet that the worst is over. It is the only leg in the strategy that lost money over the days it was held.",
        "example": "SOXL was named on 20 days across {backtest_days} and compounded -14.8% over them."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes. The regimes themselves were identified by reconstructing this strategy's logic over those same closes, which is a reading of the rules rather than a backtest: it carries no fees, no slippage and no rebalance timing, and it answers only which fund the rules would name on a given day. Where a percentage is attributed to the reconstruction it is quoted to rank a regime as strong or poor, never as a return you could have earned. The reconstruction covers {backtest_days} trading days from 3 October 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "tqqq-long-term",
    "name": "TQQQ For The Long Term (Original)",
    "symphony_url": "https://app.composer.trade/symphony/HukRwDJLlYPLMbrQbua5/details",
    "symphony_id": "HukRwDJLlYPLMbrQbua5",
    "annualized_rate_of_return": 1.4876910710389275,
    "max_drawdown": -0.5674308845748814,
    "cumulative_return": 1028812.158133,
    "calmar_ratio": 2.6218013708462555,
    "sharpe_ratio": 1.7436670418724183,
    "standard_deviation": 0.6364638792557082,
    "min": -0.22093821756435894,
    "mean": 0.004403893212700178,
    "median": 0.003800077752537101,
    "max": 0.5001157126183311,
    "trailing_one_month_return": 0.007235551246431937,
    "trailing_three_month_return": -0.3812718754369008,
    "trailing_one_year_return": -0.24382073116378822,
    "backtest_days": 3827,
    "description": "A TQQQ buy-and-hold strategy with systematic risk management: uses SPY's 200-day moving average to switch between bull-market momentum and bear-market defense, with dual overbought guards on TQQQ and SPXL, RSI-triggered dip-buying on TECL and UPRO, and bear-market RSI filtering between SQQQ and TLT.",
    "tags": [
      "rsi",
      "200d-ma",
      "leveraged-etfs",
      "momentum",
      "inverse-etfs",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a TQQQ buy-and-hold core wrapped in a comprehensive risk-management overlay. SPY's 200-day moving average sets the bull/bear regime; in bull markets it runs TQQQ with dual overbought guards on TQQQ and SPXL plus RSI-triggered dip-buying into TECL and UPRO, and in bear markets it filters between SQQQ and the TLT bond hedge by RSI. The purpose is to hold leveraged Nasdaq exposure for the long term while having layered, rules-based defenses against the drawdowns that destroy unhedged 3x positions.",
      "Across roughly 15 years it compounds at {annualized_rate_of_return:0} annualized with a strong {sharpe_ratio} Sharpe and {calmar_ratio} Calmar. The headline risk is a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility, among the deeper drawdowns here, a reminder that even a well-engineered overlay cannot fully tame 3x exposure. The long, multi-cycle backtest and the explicit bond-hedge bear branch are its strengths; it fits a long-horizon investor who wants leveraged tech with genuine defensive machinery rather than naked buy-and-hold."
    ],
    "how_it_works": [
      "TQQQ For The Long Term aims to capture TQQQ's long-run compounding potential while systematically managing the deepest drawdowns. The primary trend gate is SPY's 200-day moving average, when the broad market is in an established uptrend, the strategy runs in bull mode and holds TQQQ. In bull mode it applies two sequential overbought guards: if TQQQ RSI(10) exceeds 79, exit to UVXY; if SPXL (3x S&P500) RSI(10) exceeds 80, also exit to UVXY. These dual checks, one on the QQQ proxy, one on the SPY proxy, catch overbought conditions from two angles. The strategy rebalances daily, unlike the 5% corridor approach used by its cousin Holy Grail.",
      "When SPY falls below its 200-day moving average, the strategy enters bear mode and shifts to selective dip-buying. The first dip-buy check triggers on TQQQ RSI(10) below 31, buying TECL (3x Technology) as a crashed-tech bouncer. The second triggers on SPY RSI(10) below 30, buying UPRO (3x S&P500) on broad-market capitulation. These entries are designed to capture violent mean-reversion bounces at extreme fear levels, the strategy intentionally buys into falling markets at RSI extremes.",
      "If no dip-buy fires, the strategy evaluates TQQQ against its 20-day moving average. When TQQQ is below the 20d MA, it runs a relative RSI filter between SQQQ (3x inverse QQQ) and TLT (20+ Year Treasury Bond ETF), selecting the higher-RSI asset, either pressing the short-Nasdaq trade or taking refuge in long-duration bonds. A secondary check also looks for SQQQ RSI(10) below 31: an unusual signal that buys into the inverse ETF when it itself has become oversold, betting on a mean-reversion bounce in the short position after an extreme market bounce has crushed SQQQ. When TQQQ is above the 20d MA but still in a bear regime, the strategy holds TQQQ outright."
    ],
    "signals": [
      {
        "name": "SPY 200-Day MA Trend Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Primary regime filter using the S&P 500 (not TQQQ) as the trend reference. SPY above 200d MA = bull mode (hold TQQQ). Below = bear mode. Key difference from Holy Grail: SPY 200d is a slower, more stable signal than TQQQ's own 200d MA."
      },
      {
        "name": "Dual Overbought Guard: TQQQ + SPXL RSI",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Two-layer overbought detection: TQQQ RSI(10) > 79 OR SPXL RSI(10) > 80 -> rotate to UVXY. Checking both the QQQ and SPY leveraged proxies adds redundancy and catches different overbought conditions."
      },
      {
        "name": "Bear Dip-Buy: TECL & UPRO",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Bear mode: TQQQ RSI(10) < 31 -> TECL (3x Tech dip-buy). SPY RSI(10) < 30 -> UPRO (3x SPY dip-buy). Two distinct dip-buy catches across tech and broad market, using different RSI reference tickers."
      },
      {
        "name": "Bear RSI Filter: SQQQ vs TLT",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "RSI(10)",
          "MA(20)"
        ],
        "description": "When in bear mode below TQQQ 20d MA: RSI(10) filter between SQQQ and TLT. Selects the stronger momentum asset, either the inverse-QQQ short trade or long-duration treasury bonds as a safe haven."
      },
      {
        "name": "SQQQ Oversold Re-Entry",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Unusual signal: SQQQ RSI(10) < 31 -> buy SQQQ. Fires when the 3x inverse ETF has itself become oversold (meaning the market bounced hard enough to crush the short). Re-enters the short position at a more favorable level after mean-reversion."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "TQQQ, TECL and UPRO on the long side, SQQQ inverse, UVXY for volatility. Its max drawdown is deeper than its structure would suggest.",
      "backtest_limits": "Bounded by UVXY, the record begins in late 2011 and misses the 2008 financial crisis. It shares its window exactly with Holy Grail, so that comparison is like for like: this strategy's annualised return is slightly higher and its max drawdown materially worse.",
      "signal": "Using SPY's 200-day average as the gate means the strategy can stay in bull mode while TQQQ is already declining, creating a lag between the macro trend break and the defensive pivot. Daily rebalancing reduces drift but increases transaction friction, and the SQQQ dip-buy signal is counterintuitive and adds complexity.",
      "hedge": "SQQQ, UVXY and TLT are all reachable. Standard deviation nearly identical to Holy Grail's confirms both strategies spend similar time in high-volatility leveraged positions despite gating on different instruments.",
      "concentration": "Six instruments, all Nasdaq or technology exposure apart from TLT."
    },
    "tldr": {
      "thesis": "The name is honest about the intent and understates the machinery. This is a bet on 3x Nasdaq with an exit, gated on whether SPY closes above its own 200-day moving average. Above the gate it holds TQQQ unless either of two overbought checks flips it into UVXY. Below the gate, five nested tests pick between dip-buying leveraged tech, going short, and holding long bonds. It holds exactly one fund on every day of the record, and TQQQ was that fund on 85.3% of them, so the {cumulative_return} headline is overwhelmingly one position that has been right since 2011.",
      "works_well_in": [
        "Long uptrends. SPY closed above its 200-day average on 3,187 of {backtest_days} days in a reconstruction of the logic over real prices, and above that gate the strategy held TQQQ on 94.5% of them. Nearly all of the {annualized_rate_of_return} annualized return is this one state.",
        "Deep bear markets, where the short leg gets long enough to work. Across the 2022 decline the reconstruction held SQQQ on 42% of days while SPY fell 24.5% and SQQQ rose 120.7%. Over the whole record SQQQ compounded +870.3% across the 181 days the rules named it.",
        "Vertical crashes. Through the COVID crash the reconstruction ended sharply higher while SPY fell 33.7%, because the gate shut early and the defensive branches carried it.",
        "Frothy tops inside an uptrend. Two separate overbought checks, on TQQQ's 10-day RSI above 79 and SPXL's above 80, move to UVXY. They were followed on 174 days in total, and across those days UVXY compounded +2,285.2%, against a fund that decays structurally over any longer horizon."
      ],
      "struggles_in": [
        "Short sharp selloffs, the clearest weakness in the record. The gate shut 39 separate times and the median stretch below it lasted 5 trading days. 21 of those 39 lasted 5 days or fewer, so most of the time the regime switch fires, it fires into a decline that is nearly over.",
        "Declines the bear branch sits out. Below the gate the logic still held TQQQ on 32.5% of days, because its innermost tests hand back to 3x long whenever TQQQ is above its 20-day average and SQQQ is not oversold. Being below the 200-day is not the same as being defensive.",
        "Rate-driven selloffs, where the safe asset is not safe. TLT is the only leg in the strategy that lost money over the days it was held: -6.6% across 104 days. In 2022, the one bear market in the record, TLT fell 29.3% at the same time as stocks.",
        "Choppy markets generally. The allocation changed on 328 of {backtest_days} days, about once every 11 trading days, and each change is a full move between concentrated single positions in leveraged or inverse funds."
      ]
    },
    "assumptions": {
      "market": [
        "**The Nasdaq keeps outperforming, and leverage keeps paying for itself.** 85.3% of the capital was in TQQQ, and that leg compounded +81,066.2% across the 3,194 days it was held. Everything else in the logic is a modifier on that one position.",
        "**A 200-day moving average on SPY tells you the regime for a Nasdaq strategy.** The gate is measured on the S&P while every risk-on holding is Nasdaq or semiconductor leveraged. It is one close against one average, with no buffer and no confirmation, and it was crossed 77 times in {backtest_years} years.",
        "**Oversold means cheap, and the deeper the leverage the better the bounce.** The bear branch buys TECL when TQQQ's RSI drops below 31 and UPRO when SPY's drops below 30. Both are bets that a violent decline reverses before leverage compounds against them.",
        "**Long-duration Treasuries diversify equity risk.** TLT is the strategy's only defensive holding that is not an inverse fund. That relationship held for most of the record and broke in 2022, which is the one bear market the record contains."
      ],
      "structural": [
        "**Two of the seven conditions are close to decorative.** The SPY-oversold rung, which the description sells as dip-buying on UPRO, actually decided the day's holding 5 times in {backtest_years} years, and UPRO compounded +5.8% across those 5 days. The SQQQ-oversold rung decided 12 days. Both are true far more often than that, but the tests above them almost always resolve first, so they sit near the bottom of a chain that rarely reaches them.",
        "**The bear branch is long 3x Nasdaq on 32.5% of its days.** Below the gate the logic runs five tests in order and, when none of them fires, holds TQQQ. A decline can therefore inflict full 3x losses with the regime gate already shut. In the spring 2025 drawdown the reconstruction held TQQQ on 44% of days while TQQQ fell 56.8%.",
        "**The strategy is never diversified.** It holds exactly one fund on 100% of days across the entire record, with no sleeve, no partial hedge and no cash buffer.",
        "**The short-and-bonds choice is decided by relative RSI, not by direction.** When TQQQ is below its 20-day average, the logic ranks SQQQ and TLT by 10-day RSI and takes whichever is higher. It is choosing between a 3x inverse fund and a 20-year Treasury fund on a momentum reading, and nothing in that test asks whether shorting is a good idea or whether rates are rising.",
        "**{standard_deviation} annualized volatility and a {max_drawdown_abs} maximum drawdown are the price of the record above.** A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar are strong, but they describe a path that lost more than half its value at the worst point, and the worst single day in the record was {worst_day}.",
        "**Thresholds are specific in a way the logic does not explain.** Two overbought limits that differ by one point, 79 on TQQQ and 80 on SPXL, sit beside oversold limits of 31, 30 and 31, an RSI lookback of 10, and moving averages of 200 and 20 days. Nothing in the design says why 79 rather than 80 on the first test, or why the second needed to exist alongside it.",
        "**The record starts in late 2011, so the 2008 crisis is absent.** The backtest covers {backtest_days} trading days beginning 3 October 2011, and the longest continuous stretch below the gate in that whole span was 87 trading days. A multi-year bear market is not in the sample.",
        "**This is a close sibling of The Holy Grail, and the difference is the gate.** Both hold TQQQ by default and fall back to the same family of rungs. This one measures the regime on SPY rather than on TQQQ itself, which makes it slower to leave a decline and quicker to return to it: its longest stretch below the gate is 87 days against 262 for the Holy Grail's."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained uptrend",
        "expected": "Strong",
        "why": "SPY holds above its 200-day average and the strategy is simply 3x long the Nasdaq. This state covers 3,187 of {backtest_days} days and produced nearly all of the headline return.",
        "example": "2023 AI bull: SPY +26.7%, TQQQ +204.9%, and the reconstruction held TQQQ on 92% of days."
      },
      {
        "regime": "Long, deep bear market",
        "expected": "Strong",
        "why": "The gate stays shut long enough for the short leg to work, and the reconstruction spends more of the decline in SQQQ than in anything else.",
        "example": "2022 bear market: SPY -24.5%, TQQQ -78.8%, SQQQ +120.7%. The reconstruction held SQQQ on 42% of days and TLT on only 5%."
      },
      {
        "regime": "Vertical crash",
        "expected": "Strong",
        "why": "A fall fast enough to break the 200-day average decisively puts the strategy into its defensive branches while the decline is still running.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, TQQQ -69.8%, SQQQ +84.4%, UVXY +552.3%."
      },
      {
        "regime": "Short, sharp selloff",
        "expected": "Poor",
        "why": "The gate shuts, but the bear branch's fallback is still TQQQ, so a decline can inflict full 3x losses before any defensive rung fires, and the reversal often comes before the strategy has committed.",
        "example": "Spring 2025 drawdown: SPY -18.8%, TQQQ -56.8%. The reconstruction held TQQQ on 44% of days through it."
      },
      {
        "regime": "Choppy market around the 200-day",
        "expected": "Poor",
        "why": "Every crossing of an unbuffered gate is a full switch between concentrated leveraged positions. 21 of the 39 stretches below the gate lasted 5 trading days or fewer.",
        "example": "Feb 2018 volatility spike: SPY -10.1%, TQQQ -28.6%, UVXY +181.4%, and the reconstruction was in TQQQ on 89% of those days."
      },
      {
        "regime": "Rising rates with falling stocks",
        "expected": "Poor",
        "why": "TLT is the only holding meant to be safe, and it is chosen against SQQQ on a momentum reading rather than on any view about rates. When bonds and stocks fall together it is a losing position rather than a hedge.",
        "example": "2022 bear market: TLT -29.3% while SPY fell 24.5%. Over the whole record TLT compounded -6.6% across the 104 days it was held."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes. The regimes themselves were identified by evaluating this strategy's own symphony tree over those same closes, which is a reading of the rules rather than a backtest: it carries no fees, no slippage and no rebalance timing, and it answers only which fund the rules would name on a given day. Branch shares and condition frequencies quoted above come from that evaluation and are used to rank a regime as strong or poor, never as a return you could have earned. The reconstruction covers {backtest_days} trading days from 3 October 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "wooden-arkk",
    "name": "Wooden ARKK Machine 2.2",
    "symphony_url": "https://app.composer.trade/symphony/kl2dR0Rlp4RgZUHAJY2k/details",
    "symphony_id": "kl2dR0Rlp4RgZUHAJY2k",
    "annualized_rate_of_return": 1.9586883039424423,
    "max_drawdown": -0.4452943625252239,
    "cumulative_return": 148.33453899999998,
    "calmar_ratio": 4.398637101163596,
    "sharpe_ratio": 1.9650307096829847,
    "standard_deviation": 0.6646908899289639,
    "min": -0.23868282349421643,
    "mean": 0.0051830873458608194,
    "median": 0.0020613979091045342,
    "max": 0.2832233724752862,
    "trailing_one_month_return": 0.16347167588080724,
    "trailing_three_month_return": -0.08988242507410393,
    "trailing_one_year_return": 0.2646915804605643,
    "backtest_days": 1162,
    "description": "A bi-directional mean-reversion strategy built around ARKK's leveraged siblings. Compares IEI and SPHB RSI to determine the market regime, then buys the single worst recent performer from either a long leveraged pool (risk-off) or an inverse ETF pool (risk-on).",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "mean-reversion",
      "inverse-etfs"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a bi-directional mean-reversion strategy built around ARKK's leveraged siblings. It reads the market regime by comparing IEI (treasuries) and SPHB (high-beta) RSI, then buys the single worst recent performer from either a long leveraged pool (when conditions are risk-off and a bounce is likely) or an inverse-ETF pool (when conditions are risk-on and a pullback is likely). The 'buy the biggest loser' mechanic is pure short-horizon mean reversion, with the IEI-versus-SPHB read deciding which direction to fade.",
      "It shows {annualized_rate_of_return:0} annualized over a roughly 4.3-year (about 1,080-day) backtest with a {sharpe_ratio} Sharpe and {calmar_ratio} Calmar against a {max_drawdown_abs:0} max drawdown. The strong ratios are attractive, but the short record begins around mid-2022 and is skewed toward the high-volatility 2022 to 2025 environment in which fade-the-extreme tactics thrive; the same approach can bleed in calm, persistently trending markets where the worst performer keeps losing. Treat the impressive metrics as period-specific and the strategy as a tactical, volatility-dependent mean-reversion play."
    ],
    "how_it_works": [
      "Wooden ARKK Machine 2.2: named after Cathie Wood's ARKK Innovation ETF, operates on a single regime signal: the relative 7-period RSI of IEI (iShares 3-7 Year Treasury Bond ETF) versus SPHB (Invesco S&P 500 High Beta ETF). When bonds show stronger short-term RSI than high-beta equities, the market is in a risk-off or stressed state. When high-beta equities show stronger RSI than bonds, the market is in risk-on mode. This single comparison routes the entire portfolio into one of two diametrically opposed asset pools.",
      "In risk-off regime (IEI RSI(7) > SPHB RSI(7)), the strategy picks from a long leveraged pool: TARK (2x ARKK Innovation), TECL (3x Technology), UPRO (3x S&P500), TMF (3x Long-Duration Treasuries), YINN (3x China equities), EDC (3x Emerging Markets), and SOXX (semiconductor index). Crucially, it selects the BOTTOM performer by 4-day moving average of returns, the single asset that has fallen the most recently. This is a mean-reversion bet: in a risk-off environment, oversold leveraged longs tend to produce the sharpest bounces when sentiment stabilizes.",
      "In risk-on regime (SPHB RSI(7) > IEI RSI(7)), the strategy switches to the bear pool: SARK (short ARKK), PSQ (1x inverse QQQ), TMV (3x inverse long treasury), DRV (3x inverse real estate), and TYO (3x inverse 7-10yr treasury). Again it selects the BOTTOM 4-day performer. The counterintuitive logic: even during risk-on bull markets, inverse ETFs experience sharp drawdowns followed by violent mean-reversion bounces when markets pause or correct briefly. Picking the most beaten-up inverse ETF when stocks are running hot is a bet on short-term mean reversion within a broader trend. Version 2.2 implies prior iterations with different thresholds or pools exist."
    ],
    "signals": [
      {
        "name": "IEI vs SPHB RSI(7) Regime Gate",
        "tag": "rsi",
        "type": "Trend",
        "indicator": [
          "RSI(7)"
        ],
        "description": "Single regime signal: IEI (intermediate bonds) RSI(7) vs SPHB (high-beta equities) RSI(7). IEI stronger -> risk-off -> buy worst-performing long leveraged ETF. SPHB stronger -> risk-on -> buy worst-performing inverse ETF. Unique in the library for using relative RSI of two non-target assets."
      },
      {
        "name": "Bottom-1 Mean-Reversion Sort",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "MA return(4)"
        ],
        "description": "Within each pool, selects the single asset with the lowest 4-day moving average of returns, the most beaten-up recent performer. Pure mean-reversion signal expecting a bounce from maximum distress."
      },
      {
        "name": "Long Pool: TARK/TECL/UPRO/TMF/YINN/EDC/SOXX",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Active in risk-off regime: 7 leveraged long ETFs spanning US tech (TARK 2x ARKK, TECL 3x tech, UPRO 3x SPY), bonds (TMF 3x LT), and international (YINN 3x China, EDC 3x EM), plus SOXX (semis)."
      },
      {
        "name": "Bear Pool: SARK/PSQ/TMV/DRV/TYO",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Active in risk-on regime: 5 inverse and short ETFs. SARK (inverse ARKK), PSQ (1x inverse QQQ), TMV (3x inverse LT bonds), DRV (3x inverse real estate), TYO (3x inverse 7-10yr treasury)."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "TARK and SARK are leveraged long and inverse ARKK, alongside TECL, UPRO, EDC, YINN, DRV, TMF, TMV and TYO. Almost every leg in the universe is leveraged in one direction or the other.",
      "backtest_limits": "Roughly 4.3 years from mid-2022, bounded by TARK. That is one partial market cycle: the tail of the 2022 bear and the 2023 to 2025 bull run, an unusually favourable environment for mean reversion in both leveraged long and inverse funds. Its annualised return and Calmar look outstanding, and the short record makes all of those figures provisional.",
      "signal": "The design is counterintuitive: it buys beaten-up inverse ETFs during bull markets. That works in mean-reverting environments and could face extended losses in strongly trending markets, where the worst-performing inverse fund simply continues to decline.",
      "hedge": "PSQ is the only unleveraged inverse position. SARK, TYO and DRV are inverse but leveraged, so they are directional bets rather than ballast, and the drawdown record shows the strategy is not immune to trending crashes.",
      "concentration": "Twelve instruments spanning innovation equities, semiconductors, emerging markets, real estate and Treasuries. The diversification is across sectors, not across the mean-reversion assumption every leg depends on."
    },
    "author_note": "Named after Cathie Wood, founder of ARK Invest and the ARKK ETF. TARK (2x long ARKK) and SARK (inverse ARKK) are the anchors of the two pools. Version 2.2 implies prior iterations exist.",
    "tldr": {
      "thesis": "Two contrarian bets stacked on top of each other. First it compares a 7-day RSI on IEI, an intermediate Treasury fund, against the same reading on SPHB, the high-beta corner of the S&P. Then it picks a basket and, within that basket, buys the single worst performer over the last four days. It never buys strength. It holds exactly one fund on every day of the record and changes that fund roughly every other trading day, which makes it the most active strategy in this library by a wide margin.",
      "works_well_in": [
        "Two-way markets that reverse quickly. Buying the worst four-day performer only pays if declines snap back, and the {backtest_days}-day record is dense with exactly that. The allocation changed on 574 of those days, so the logic gets many small attempts rather than a few large ones.",
        "Sharp equity declines, where the inverse basket does the work. Across the record DRV compounded +117.3% over the 187 days it was held and SARK +73.2% over 219 days, and those two are the largest holdings in the whole strategy.",
        "Sector rotations inside a rising market. The long basket spans leveraged tech, semiconductors, China, emerging markets, long Treasuries and leveraged ARKK, so on any given day something in it has just fallen hard enough to be selected. TECL compounded +363.7% over the 93 days it was named.",
        "Bond and rate reversals. TMV and TMF sit on opposite sides of the same trade, one in each basket, and both were profitable over the days they were held: TMV +135.6% over 57 days and TMF +52.8% over 63."
      ],
      "struggles_in": [
        "Trends that keep going. The filter takes the bottom performer, so a fund that has fallen for four days and keeps falling is bought again and again. In the spring 2025 drawdown the reconstruction held TARK on 41% of days while TARK fell 64.2%.",
        "Rebounds it is positioned against. In the recovery immediately after that drawdown it held SARK on 33% of days while SARK fell 35.0% and TARK rose 108.4%. The same mean-reversion instinct that finds bottoms also sells them.",
        "Any environment where trading costs are real. The allocation changed on 53.0% of days, about once every 1.9 trading days, and the regime gate itself flipped 196 times. None of the figures on this page carries a commission, a spread or a slippage assumption.",
        "Steady one-directional bull markets. The gate put the strategy in the inverse basket on 56.0% of days across a window in which SPY rose 97.4%. PSQ, a short-Nasdaq fund, was held on 133 days and compounded -13.3% across them."
      ]
    },
    "assumptions": {
      "market": [
        "**The worst recent performer is the best thing to buy.** This is the whole engine. Both baskets are ranked by 4-day average return and the bottom one is taken, so the strategy is structurally incapable of buying strength. It is a bet that four days is long enough to identify an overreaction and short enough that the reversal has not already happened.",
        "**Relative strength between Treasuries and high-beta stocks identifies the regime, in the opposite direction to the obvious reading.** When IEI is stronger than SPHB, which is the classic risk-off tell, this strategy buys from its long leveraged basket. When high-beta is stronger, it buys inverse funds. It is contrarian on the regime as well as on the security.",
        "**Reversals will keep arriving as often as they did.** The gate crossed 196 times in {backtest_years} years, and 68 of the 99 stretches on the inverse side lasted 5 trading days or fewer. A market that trends for months rather than days gives this logic almost nothing to do that is not wrong.",
        "**Fills are available at close prices in thinly traded leveraged funds.** TARK, SARK, TYO, EDC and DRV are small, and the strategy expects to move its entire book between them on roughly every other day."
      ],
      "structural": [
        "**The strategy is never diversified and never hedged.** It holds exactly one fund on 100% of days across the entire record. The largest single holding by share of capital is SARK at 20.2%, which sounds moderate but only means the concentration rotates.",
        "**Turnover is the defining structural fact, and it is not in any published figure.** 574 allocation changes across {backtest_days} days is roughly 135 round trips a year, every one of them a complete move of the book between leveraged or inverse funds. Every metric on this page is computed on closing prices with no cost model, so real-world results would diverge from them faster here than on any other strategy in this library.",
        "**Two of the twelve legs lost money over the days they were held.** PSQ compounded -13.3% across 133 days and SOXX -4.7% across 29. PSQ is the third most-held fund in the strategy.",
        "**SOXX is the only unleveraged, non-inverse fund in the universe.** Everything else is 2x, 3x or short. It was held on 29 days and contributes 2.7% of capital, so the twelve-fund basket is effectively eleven leveraged bets and one ordinary one.",
        "**The record is the {shortest_record} of the {library_count} public strategies here.** {backtest_days} trading days beginning 5 May 2022, bounded by the launch of the leveraged ARKK funds. It contains one bear market, which it happened to start inside, and no rate regime other than the one that began in 2022.",
        "**{standard_deviation} annualized volatility and a {max_drawdown_abs} maximum drawdown are the price of the record above.** A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar are strong, but they are computed over the {shortest_record} window in this library and by far the highest turnover, which is the combination most likely to flatter a result.",
        "**The lookbacks are short and unexplained.** A 7-day RSI decides the regime and a 4-day average return decides the security. Nothing in the design says why 7 and 4, and at those lengths both readings change constantly, which is why the strategy trades as often as it does."
      ]
    },
    "regimes": [
      {
        "regime": "Choppy, fast-reversing market",
        "expected": "Strong",
        "why": "The home environment. Buying the worst four-day performer needs the decline to reverse within days, and a market that swings both ways gives the logic a fresh attempt roughly every other session.",
        "example": "Across the record the allocation changed on 574 of {backtest_days} days and the regime gate flipped 196 times."
      },
      {
        "regime": "Sharp equity decline",
        "expected": "Strong",
        "why": "The gate tends to sit on the inverse basket and the two largest holdings in the whole strategy, DRV and SARK, are both in it.",
        "example": "Spring 2025 drawdown: SPY -18.8%, SARK +117.9%, DRV +42.7%, PSQ +28.8%."
      },
      {
        "regime": "Sector rotation inside a rising market",
        "expected": "Strong",
        "why": "The long basket spans tech, semiconductors, China, emerging markets and long Treasuries, so on almost any day something in it has fallen far enough to be selected, and rotation is what makes those falls temporary.",
        "example": "2023 AI bull: SPY +26.7%, TECL +211.9%, TARK +131.1%, while YINN fell 57.5% and SARK fell 47.7%."
      },
      {
        "regime": "Sustained one-directional bull",
        "expected": "Mixed",
        "why": "The gate spends most of its time on the inverse basket during rallies, and buying the worst performer inside a basket of short funds means buying whatever the rally has hurt most.",
        "example": "2024 bull: SPY +25.6%, and the reconstruction held SARK on 21% of days and PSQ on 16% while SARK fell 39.1% and PSQ fell 17.0%."
      },
      {
        "regime": "Fast reversal against the position",
        "expected": "Poor",
        "why": "The logic buys weakness and therefore sells strength, so a V-shaped recovery can find it holding the inverse fund it bought at the low.",
        "example": "Spring 2025 rebound: TARK +108.4%, SARK -35.0%, and the reconstruction held SARK on 33% of days."
      },
      {
        "regime": "Long trend with no reversals",
        "expected": "Unknown",
        "why": "There is no such period in the record. The longest continuous stretch on either side of the gate was 46 trading days, and the median stretch on the inverse side was 3. Nothing here shows what happens when four-day losers keep losing for months.",
        "example": "The record covers {backtest_days} days from 5 May 2022, the {shortest_record} of the {library_count} public strategies in this library."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day. It carries no fees, no slippage and no rebalance timing, which matters more here than anywhere else in this library, because this strategy changes its entire position roughly every other trading day. For that reason no reconstructed return is quoted on this page at all, and the regimes above are ranked from holdings and ticker moves rather than from a modelled path. The reconstruction covers {backtest_days} trading days from 5 May 2022 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "super-semiconductors",
    "name": "Super Semiconductors",
    "symphony_url": "https://app.composer.trade/symphony/zTV33nu3o0h5fKpT6IqL/details",
    "symphony_id": "zTV33nu3o0h5fKpT6IqL",
    "annualized_rate_of_return": 0.9833921762409723,
    "max_drawdown": -0.42881877590575834,
    "cumulative_return": 26578.264466999997,
    "calmar_ratio": 2.293258204853168,
    "sharpe_ratio": 1.6104135135870083,
    "standard_deviation": 0.49900743845886353,
    "min": -0.23488161587685963,
    "mean": 0.0031889219137880604,
    "median": 0.0013751941815401958,
    "max": 0.5462989884211917,
    "trailing_one_month_return": -0.1847240256873688,
    "trailing_three_month_return": 0.059007763778686106,
    "trailing_one_year_return": 2.6537475904579266,
    "backtest_days": 3748,
    "description": "A semiconductor-sector specialist by Dereck Nielsen that selects the top 3 performing semiconductor stocks from a 19-company universe during MACD-bullish bull markets, uses tactical dip-buying and partial bond hedges when MACD turns bearish, and actively shorts semiconductors via SOXS or SSG in bear market conditions.",
    "tags": [
      "rsi",
      "200d-ma",
      "momentum",
      "leveraged-etfs",
      "macd",
      "inverse-etfs"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "A semiconductor-sector specialist by Dereck Nielsen, this strategy selects the top 3 performers from a 19-company chip universe during MACD-bullish bull markets, switches to tactical dip-buying and partial bond hedges when MACD turns bearish, and actively shorts semiconductors via SOXS or SSG in confirmed bear conditions. It combines stock-level momentum selection (own the strongest chips) with a sector-level MACD regime switch, so it concentrates in winners during uptrends and flips defensive or short when the sector rolls over.",
      "Over a long 14-year backtest it returns {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe, {calmar_ratio} Calmar, and a {max_drawdown_abs:0} max drawdown, a relatively contained drawdown for a single-sector strategy, helped by the bond hedges and short branches. The multi-cycle test window and the genuine bear-market shorting logic are strengths. Its main characteristic is concentration: by living entirely in semiconductors it is fully exposed to chip-cycle booms and busts, rewarding investors who specifically want active, regime-aware exposure to that sector."
    ],
    "how_it_works": [
      "Super Semiconductors, designed by Dereck Nielsen, is built around the thesis that semiconductor leadership can be captured systematically while managing sector-specific risk. The outer gate uses an 8-day exponential moving average of SPY versus SPY's 200-day simple moving average, a more sensitive version of the classic 200d MA filter that reacts faster to trend changes. When SPY EMA(8) is above SPY SMA(200), the strategy enters bull mode with two sequential overbought guards: SPY RSI(10) above 80 triggers a rotation to UVXY, and SPY RSI(60) above 60 triggers rotation into the best-performing asset from [TMF, UUP, VIXY, XLP, SPLV] by 15-day return, a defensive basket covering bonds, dollar, volatility hedges, consumer staples, and low-volatility equities.",
      "When neither overbought guard fires in bull mode, the strategy evaluates SMH using a MACD-style signal: comparing SMH's 12-day EMA against its 26-day EMA. A bearish crossover (EMA12 below EMA26) signals deteriorating semiconductor momentum within an otherwise bullish broader market. In this state, the strategy checks SMH against its 25-day moving average: if SMH is below the 25d MA and RSI(10) is below 30, it buys SOXL (3x semiconductors) as an extreme dip-buy. If RSI is not that oversold but SMH is still below the 25d MA, it holds SMH. If SMH is above the 25d MA despite the bearish MACD crossover, it holds 50% SHY (short-term treasuries) and 50% SMH as a partial defensive hedge.",
      "When SMH's MACD is bullish (EMA12 above EMA26) and the broader market is in an uptrend, the strategy enters its most aggressive mode: a momentum filter selects the top 3 performers by 90-day moving average of returns from a hand-curated universe of 19 major semiconductor companies, NVDA, TSM, AVGO, ASML, TXN, QCOM, AMD, INTC, ADI, AMAT, MU, LRCX, SNPS, KLAC, NXPI, MRVL, MCHP, ON, and STM, and equal-weights the three winners. In bear mode (SPY EMA8 below SMA200), the strategy uses SMH RSI(10) below 31 for a SOXL dip-buy, a relative RSI filter between SSG (2x short semis) and BSV (short bonds) when SMH is below its 25d MA, SOXS (3x short semiconductors) when SMH RSI exceeds 70 in a downtrend, or plain SMH as the default hold."
    ],
    "signals": [
      {
        "name": "SPY EMA(8) vs SMA(200) Trend Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "EMA(8)",
          "MA(200)"
        ],
        "description": "Primary regime filter: SPY 8-day EMA vs 200-day SMA. More responsive than a simple price vs. SMA(200) check, the short EMA smooths recent price action. Bull above, bear below."
      },
      {
        "name": "Dual SPY Overbought Guard",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)",
          "RSI(60)"
        ],
        "description": "In bull mode: SPY RSI(10) > 80 -> UVXY (extreme overbought). SPY RSI(60) > 60 -> best of [TMF, UUP, VIXY, XLP, SPLV] by 15d return (elevated medium-term momentum). Two-tier defense from short and medium time-frame overbought signals."
      },
      {
        "name": "SMH MACD Signal (EMA 12/26)",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "EMA(12)",
          "EMA(26)"
        ],
        "description": "SMH EMA(12) vs EMA(26): a MACD crossover applied to the semiconductor ETF. Bearish cross triggers partial hedging (SHY/SMH split or SOXL dip-buy). Bullish cross enables individual stock selection mode."
      },
      {
        "name": "Top-3 Semiconductor Stock Selection",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "MA return(90)"
        ],
        "description": "Most aggressive mode: selects top 3 of 19 semiconductor stocks (NVDA, TSM, AVGO, ASML, TXN, QCOM, AMD, INTC, ADI, AMAT, MU, LRCX, SNPS, KLAC, NXPI, MRVL, MCHP, ON, STM) by 90-day moving average return. Equal-weights the three winners."
      },
      {
        "name": "SOXL Dip-Buy / SOXS Short",
        "tag": "leveraged-etfs",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Leveraged extremes: SMH RSI(10) < 31 -> SOXL (3x semi long) for dip-buying in bear regime. SMH RSI(10) > 70 in bear mode -> SOXS (3x semi short) for pressing an overbought semi rebound within an overall downtrend."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "The primary bull-mode holding is individual semiconductor equities rather than 3x funds, which is why its volatility is among the lowest of the semiconductor strategies in this library and its annualised return is lower too. SOXL and SOXS remain reachable for dip-buying and bear-mode exposure.",
      "backtest_limits": "Bounded by UVXY, the record begins in 2012 and misses the 2008 financial crisis. It does contain the 2022 semiconductor bear market, which is where much of the drawdown came from, alongside SOXL dip-buy losses during extended declines.",
      "signal": "The strategy benefits enormously from semiconductor cycle leadership, and a top-three selection would naturally have been dominated by NVDA through the 2023 to 2025 AI run. A ranking rule that picks winners always looks best over the period whose winners it picked.",
      "hedge": "UVXY and VIXY provide a volatility leg and SOXS and SSG a sector-inverse one. Systematic bear-mode short exposure makes this one of the few strategies here that trades both semiconductor bull and bear cycles rather than only stepping aside.",
      "concentration": "Selecting the top individual names creates significant single-name concentration inside a sector that is already cyclical. That is stock risk and sector risk stacked, not one offsetting the other."
    },
    "author_note": "Created by Dereck Nielsen. Strategy description in Composer reads: 'The goal of this strategy is to invest in the semiconductor sector of the market under normal market conditions. Added a MACD feature to this strategy when the semiconductor ETF SMH is trading above the 200 day moving average of SPY.'",
    "tldr": {
      "thesis": "A semiconductor specialist that spends a surprising amount of its time owning no semiconductors. A smoothed trend gate, an 8-day exponential average of SPY against its 200-day average, splits the logic in two. In the bull half, a 60-day RSI above 60 pulls the whole book out of chips and into a defensive basket of long Treasuries, the dollar, staples and low-volatility equity. Only when the market is rising but not overheated does it run its actual thesis: hold the best three of 19 named chip companies on 90-day momentum. It is one of only four strategies here that buy individual stocks rather than funds, and its 19-name universe is by far the largest of them.",
      "works_well_in": [
        "Semiconductor bull markets with clear leadership. The top-three momentum basket is where the design's conviction lives, and across the record its winners were large: MU compounded +1,354.0% over the 707 days it was held, AMD +814.8% over 724 days and NVDA +813.3% over 710.",
        "Long bear markets, where the short leg gets time to work. Below the trend gate the logic ranks SSG against BSV and takes the stronger, and SSG compounded +125.2% across the 129 days it was named. Through the 2022 decline the reconstruction held SSG on 42% of days while SSG rose 119.6%.",
        "Vertical crashes. The gate is smoothed rather than fast, but a fall steep enough still breaks it, and the defensive rungs sit ready underneath. Through the COVID crash the reconstruction held SSG on 26% of days and SOXL on 17%, while SSG rose 54.6% and SOXS rose 79.5%.",
        "Volatility spikes inside a bull market. The froth branch reaches VIXY and the RSI 80 rung reaches UVXY, and both were profitable across the days they were held: UVXY +429.9% over 78 days and VIXY +82.5% over 22. In the February 2018 spike the reconstruction was in VIXY on 56% of days while VIXY rose 99.6%.",
        "Deep sector capitulations. The SOXL dip-buy rungs fire when SMH's 10-day RSI drops under 30 or 31, and SOXL compounded +1,172.2% across the 107 days the rules named it."
      ],
      "struggles_in": [
        "Strong, broad bull markets, which is the least intuitive weakness on this page. When SPY's 60-day RSI runs above 60 the strategy leaves semiconductors entirely for bonds, the dollar and staples. That condition was true on 15.0% of days and actually selected the holding on 491 of them. Through 2017, when SPY rose 20.8%, the reconstruction held TMF on 18% of days, SPLV on 16% and XLP on 10%.",
        "Sharp sector-specific drawdowns. The gate is deliberately slow, so a chip selloff inside an intact market leaves the strategy long. In the spring 2025 drawdown the reconstruction held SMH on 29% of days and SOXL on 12% while SMH fell 30.1% and SOXL fell 73.7%.",
        "Momentum reversals in single names. The top-three basket is ranked on 90-day average return, which buys what has already run. MRVL is the largest losing leg in the strategy: -49.6% across the 329 days it was held.",
        "Any market where trading costs matter. The allocation changed on 1,229 of {backtest_days} days, about once every three trading days, across a universe of 19 individual stocks and 12 funds."
      ]
    },
    "assumptions": {
      "market": [
        "**Semiconductors are the right sector to specialise in.** The entire design is a bet that chips lead, and the record covers a period in which they did: SMH compounded +266.8% across the 874 days it was held, and it is the largest single holding in the strategy at 22.0% of capital.",
        "**Recent momentum in a single stock predicts the next stretch.** The top-three basket ranks 19 names on 90-day average return and buys the leaders. It is the opposite instinct to the dip-buying rungs sitting a few lines below it in the same tree.",
        "**An overheated market is a reason to leave the sector rather than trim it.** A 60-day RSI above 60 on SPY moves the entire book into TMF, UUP, VIXY, XLP or SPLV. That is a strong claim about a fairly ordinary reading, and it is the single largest determinant of how much of a bull market the strategy actually participates in.",
        "**Long Treasuries hedge equity risk.** TMF is the fifth largest holding at 4.7% of capital. That relationship held for most of the record and broke in 2022, when TMF fell 68.8% during the one full bear market in the window."
      ],
      "structural": [
        "**The 19-company universe was chosen with hindsight, and this is the largest assumption on the page.** NVDA, AMD, AVGO, MU and the rest are a fixed hand-picked list, written after it was known which chip companies mattered. A strategy that picks the best three of 19 names is only as good as the 19, and nothing in the logic selects them. Any company that failed or was acquired over the period is absent by construction.",
        "**It holds individual stocks, and more of them than anything else here.** Four other strategies in this library name single companies, with universes of two, three, four and eight. This one carries 19. Single-name risk, earnings gaps and company-specific failures are all live, and holding three names at a time does not diversify them away.",
        "**The trend gate is smoothed, and the difference is measurable.** Using an 8-day exponential average of SPY rather than a raw close, the gate crossed only 24 times in {backtest_years} years, with a median stretch below it of 31 trading days and only 2 of its 12 stretches lasting 5 days or fewer. The comparable raw-price gates in this library crossed 77 and 83 times. This is the clearest evidence in the library that the smoothing choice, not the 200-day average itself, is what determines whether a trend gate whipsaws.",
        "**Even below the gate it is long semiconductors on 39.2% of days.** The bear half runs three tests and its final fallback is plain SMH. Being below the trend gate is not the same as being defensive here.",
        "**It genuinely diversifies, which is uncommon in this library.** It holds more than one position on 54.2% of days, through the top-three basket and through a paired SHY and SMH allocation. The trend-following strategies reviewed alongside it hold exactly one fund on every single day of their records.",
        "**Turnover is high for a strategy described as a sector specialist.** 1,229 allocation changes across {backtest_days} days is about one every three trading days, and none of the figures on this page carries a commission, a spread or a slippage assumption.",
        "**{standard_deviation} annualized volatility and a {max_drawdown_abs} maximum drawdown are the price of the record above.** A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar are solid rather than exceptional, and the worst single day in the record was {worst_day}.",
        "**Thresholds are specific in a way the logic does not explain.** RSI limits of 80, 70, 60, 31 and 30, MACD-style averages of 12 and 26 days, moving averages of 200, 25 and 8, and lookbacks of 90, 15 and 10 days. Two of those rungs differ by a single point: SMH's RSI below 30 in one branch and below 31 in another.",
        "**The record starts in January 2012 and covers {backtest_days} trading days**, so it misses the 2008 crisis and the 2000 semiconductor collapse, which is the one event that would most directly test a chip specialist."
      ]
    },
    "regimes": [
      {
        "regime": "Semiconductor bull with clear leaders",
        "expected": "Strong",
        "why": "The top-three momentum basket runs, and in a sector where leadership concentrates, picking three of 19 on 90-day momentum lands on the names that are running.",
        "example": "2023 AI bull: SMH +74.7%, NVDA +246.1%, AMD +130.3%. The reconstruction held SMH on 23% of days and NVDA on 16%."
      },
      {
        "regime": "Long, deep bear market",
        "expected": "Strong",
        "why": "The trend gate stays shut for months rather than days, and the bear half ranks the inverse semiconductor fund against short-term bonds and takes the stronger.",
        "example": "2022 bear market: SPY -24.5%, SMH -44.4%, SSG +119.6%. The reconstruction held SSG on 42% of days."
      },
      {
        "regime": "Vertical crash",
        "expected": "Strong",
        "why": "A fall steep enough breaks even a smoothed gate, and the froth and dip-buy rungs above it fire on the way down.",
        "example": "COVID crash: SPY -33.7%, SMH -31.2%, SSG +54.6%, SOXS +79.5%, UVXY +552.3%."
      },
      {
        "regime": "Overheated broad bull",
        "expected": "Mixed",
        "why": "The 60-day RSI rung pulls the entire book out of semiconductors and into Treasuries, the dollar and staples. Whether that helps or costs depends entirely on how much further the bull market runs.",
        "example": "2017 low-volatility bull: SPY +20.8% and SMH +38.2%, while the reconstruction held TMF on 18% of days, SPLV on 16% and XLP on 10%."
      },
      {
        "regime": "Sector selloff inside an intact market",
        "expected": "Poor",
        "why": "The gate is slow by design, so a chip-specific decline that does not break the broad trend leaves the strategy long, and the SOXL dip-buy rung can add 3x leverage into it.",
        "example": "Spring 2025 drawdown: SMH -30.1%, SOXL -73.7%, MRVL -54.9%. The reconstruction held SMH on 29% of days and SOXL on 12%."
      },
      {
        "regime": "Whipsaw around the trend gate",
        "expected": "Mild",
        "why": "The weakness that dominates the raw-price trend strategies in this library is largely absent here, and that is a measured difference rather than a claim. Only 2 of the 12 stretches below the gate lasted 5 trading days or fewer.",
        "example": "The gate crossed 24 times across {backtest_days} days, about once every 153 trading days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that stock or fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which positions the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. Because this strategy changes its allocation about once every three trading days, no reconstructed return is quoted on this page, and the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 26 January 2012 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "four-horsemen",
    "name": "The Four Horsemen of the Apocalypse",
    "symphony_url": "https://app.composer.trade/symphony/vkJ5YCvzJLBu2KKF6Oy0/details",
    "symphony_id": "vkJ5YCvzJLBu2KKF6Oy0",
    "annualized_rate_of_return": 1.5407910727113823,
    "max_drawdown": -0.4534882359351968,
    "cumulative_return": 1118978.184309,
    "calmar_ratio": 3.397642872772471,
    "sharpe_ratio": 2.058528255452183,
    "standard_deviation": 0.5147009571907545,
    "min": -0.21726531759501988,
    "mean": 0.00420447009319624,
    "median": 0.001662054679623548,
    "max": 0.500115628305855,
    "trailing_one_month_return": -0.09185015425459386,
    "trailing_three_month_return": -0.21350401580653178,
    "trailing_one_year_return": 0.46070056176837015,
    "backtest_days": 3763,
    "description": "A multi-component equal-weight strategy combining parallel market-cycle systems: a SPY 200-day trend engine with 5-ETF momentum selection, a shorter-term TQQQ 20-day component, and a secondary SPY regime component, all sharing dual UVXY overbought guards and a cascading bear-market protocol with dip-buying, deep-bear routing, and QQQ cumulative-return detection.",
    "tags": [
      "rsi",
      "200d-ma",
      "momentum",
      "leveraged-etfs",
      "vix-tiers",
      "inverse-etfs"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a multi-component, equal-weight strategy that runs several market-cycle systems in parallel: a SPY 200-day trend engine with 5-ETF momentum selection, a shorter-term TQQQ 20-day component, and a secondary SPY regime component, all sharing dual UVXY overbought guards and a cascading bear-market protocol that includes dip-buying, deep-bear routing, and a QQQ cumulative-return detector. Equal-weighting independent sub-strategies is a diversification technique: each 'horseman' captures a different timeframe or signal, and blending them smooths the combined equity curve.",
      "Across roughly 14 years it returns {annualized_rate_of_return:0} annualized with a strong {sharpe_ratio} Sharpe and {calmar_ratio} Calmar against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The combination of a long backtest, parallel-system diversification, and layered bear protocols gives it one of the more robust risk-adjusted profiles among the original (non-zoop) strategies. The cost is complexity, since many interacting components are harder to audit and carry more parameter risk, but the multi-system design is a deliberate hedge against any single signal failing."
    ],
    "how_it_works": [
      "The Four Horsemen of the Apocalypse is an equal-weight portfolio of multiple parallel components, each running its own full market-cycle logic simultaneously. The dominant components use SPY's 200-day moving average as the primary regime gate. In bull mode, each shares the same overbought stack: QQQ RSI(10) above 81 OR SPY RSI(10) above 80 triggers UVXY; SPY RSI(60) above 60 triggers rotation into the best-performing defensive asset from [TMF, UUP, VIXY, XLP, VTI/SPLV, IWM, SCO] by 15-day return. When neither overbought condition is met, the bull-mode primary bet is a 21-day momentum filter selecting the top 3 of [TQQQ, SOXL, TECL, UDOW, UPRO] combined with a position in SVXY (short VIX futures, profiting from volatility premium decay in calm markets).",
      "A second parallel component tracks TQQQ's 20-day moving average rather than SPY's 200d MA, adding shorter-term regime sensitivity. When TQQQ is above its 20d MA, this component holds TQQQ outright (with the same dual UVXY overbought guards applied). When TQQQ drops below the 20d MA, it pivots: TQQQ RSI(10) below 31 selects the more oversold of TECL or SOXL by RSI(7) for a short-term tech panic dip-buy. If RSI is not extreme, it runs a relative RSI filter between TLT, PSQ, and BSV to select either a long-bond refuge or an inverse-QQQ position based on which shows stronger recent momentum.",
      "The bear-mode logic within the SPY 200d MA components is the most sophisticated element of the strategy. Beyond standard dip-buys (TQQQ RSI(10) < 31 -> TECL, SMH RSI(10) < 30 -> SOXL, SPY RSI(10) < 30 -> UPRO), the strategy activates a deep bear protocol when QQQ's 252-day cumulative return falls below -20%, confirming a major bear market rather than a correction. Within this state, it routes through QQQ vs. 20d MA position and QQQ 60-day cumulative return thresholds: a 60d loss below -12% triggers a choice between SPY (if SPY is above its 20d MA) or a TLT vs. SQQQ RSI filter for further decline; a 60d loss above -12% routes through TLT vs. SQQQ RSI for TQQQ or SQQQ. Additionally, when QQQ's 10-day cumulative return exceeds +5.5% in a bear market, the strategy positions in PSQ rather than chasing the bounce, recognizing bear market rallies as traps."
    ],
    "signals": [
      {
        "name": "SPY 200-Day MA Primary Regime Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Primary gate across the dominant components: SPY above 200d MA = bull mode (momentum ETF selection + defensive basket). Below = bear mode (dip-buy cascade + deep bear routing). Multiple components run this gate in parallel."
      },
      {
        "name": "Dual UVXY Guard: QQQ + SPY RSI",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)",
          "RSI(60)"
        ],
        "description": "Most aggressive UVXY trigger in the library: QQQ RSI(10) > 81 OR SPY RSI(10) > 80 -> UVXY. Uses QQQ (not TQQQ) for the first check. Plus SPY RSI(60) > 60 -> defensive basket. Three-tier overbought system."
      },
      {
        "name": "Bull Momentum Filter: Top 3 of 5 Leveraged ETFs",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "MA return(21)"
        ],
        "description": "Primary bull-mode allocation: selects top 3 of [TQQQ, SOXL, TECL, UDOW, UPRO] by 21-day moving average of returns. Concentrates in the strongest recent performers across QQQ, semis, tech, Dow30, and S&P500 3x ETFs. Also holds SVXY for volatility premium."
      },
      {
        "name": "TQQQ 20-Day MA Component",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(20)"
        ],
        "description": "Parallel component using TQQQ 20d MA (not SPY 200d) as its gate. Adds shorter-term regime sensitivity. Holds TQQQ above the MA; shifts to TECL/SOXL dip-buy or TLT/PSQ/BSV RSI filter below it."
      },
      {
        "name": "Bear Dip-Buy Cascade: TECL, SOXL, UPRO",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Three-tier bear-mode dip-buying: TQQQ RSI(10) < 31 -> TECL; SMH RSI(10) < 30 -> SOXL; SPY RSI(10) < 30 -> UPRO. Sequential checks covering tech, semiconductors, and broad market capitulation."
      },
      {
        "name": "Deep Bear Protocol: QQQ 252-Day Return",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Return(252)",
          "MA(20)",
          "Return(60)"
        ],
        "description": "Activates when QQQ 252-day cumulative return < -20% (confirmed major bear). Routes through QQQ 20d MA position, QQQ 60d loss thresholds, and TLT vs SQQQ RSI comparison to select from SPY, QQQ, TQQQ, SQQQ, PSQ. Also detects bear-market rallies via QQQ 10d return > +5.5%."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Bull mode routes into 3x leveraged funds: TQQQ, UPRO and TECL. The sharper structural risk is SVXY, a short-volatility position held in bull mode, which can lose 80 to 90 percent in a single VIX spike event.",
      "backtest_limits": "The record is bounded by SVXY and UVXY, which both began trading on 2011-10-04, so it runs about 14.6 years and contains no 2008 financial crisis: every drawdown here comes from a post-2011 market. Its standard deviation is meaningfully lower than Holy Grail's or TQQQ For The Long Term's at comparable annualised return, which is the comparison that makes this strategy interesting. Those two run about three months longer, so the windows are close rather than identical.",
      "signal": "Several components run in parallel on different time horizons, a SPY 200-day moving average against a TQQQ 20-day, with a deep bear-market protocol that uses QQQ cumulative-return detection. That is more nuanced protection than a simple RSI dip-buy. The cost is that the logic tree is among the largest and most complex in this library, so checking by hand what this strategy would do in a given market is harder here than almost anywhere else on the site.",
      "hedge": "The deep bear protocol rotates defensively rather than holding a standing hedge, and the reachable universe includes PSQ, SQQQ and TLT for that purpose. SVXY is not a hedge despite sitting alongside them: short volatility pays in calm markets and fails in exactly the conditions a hedge exists to cover.",
      "concentration": "The claim worth making about this strategy is diversification: it runs more parallel components than anything else in this library's leveraged tier. The 2022 bear market is the counterexample worth knowing, because all components were simultaneously in bear mode. The diversification is across time horizons and signals, not across outcomes when the whole market falls at once."
    },
    "tldr": {
      "thesis": "Four sub-strategies held in equal quarters, and all four are variants of the same idea. Their names inside the symphony are TQQQ FTLT, TQQQ 20d SMA, TQQQ FTLT with a 20-day modification, and TQQQ 20d SMA with a sideways modification. Each is a complete bull and bear engine built on the same handful of tests, so what looks like a committee of four is closer to one strategy voting four times. Across the record TQQQ was 33.0% of all capital deployed, more than three times the next largest holding.",
      "works_well_in": [
        "Long uptrends. The whole assembly sits on SPY's 200-day average, which was passed on 3,172 of {backtest_days} days in a reconstruction of the logic over real prices, and above that gate a third of the book is in TQQQ. Across the record TQQQ compounded +52,921.5% over the 2,593 days it was held.",
        "Volatility selling in a calm market. SVXY is the second largest holding at 10.9% of capital, and it compounded +4,735.7% across the 2,578 days the rules named it. It is carried at a fixed 33% weight inside one of the four horsemen rather than being selected by any test.",
        "Deep bear markets, where the cascading bear rungs have time to work. Through the 2022 decline the reconstruction held SQQQ on 24% of days and PSQ on 23% while SQQQ rose 120.7% and PSQ rose 41.2%.",
        "Volatility spikes. Two separate overbought guards reach UVXY and a third branch reaches VIXY. UVXY compounded +2,272.6% over 149 days held and VIXY +253.7% over 22. In the February 2018 spike the reconstruction held VIXY on 28% of days and UVXY on 11%, while VIXY rose 99.6% and UVXY rose 181.4%.",
        "Semiconductor and tech leadership, since the leveraged sector funds sit in the top-three momentum basket. TECL compounded +195,040.5% over 1,801 days held and SOXL +318,771.3% over 1,770."
      ],
      "struggles_in": [
        "Sharp selloffs that do not last. The gate crossed 66 times across the record and 19 of its 33 stretches below lasted 5 trading days or fewer, so most regime switches fire into a decline that is nearly over.",
        "Declines the bear half sits out. Below the gate the reconstruction still held TQQQ on 26.4% of days, because several of the four horsemen route back to leveraged long positions through their own fallbacks.",
        "A volatility shock while short volatility. SVXY is held on more days than anything except TQQQ and is not gated by any of the overbought tests protecting the rest of the book. Across the February 2018 spike SVXY fell 92.6%.",
        "Any environment where trading costs are real. The allocation changed on 1,845 of {backtest_days} days, about once every two trading days, spread across up to nine funds at once."
      ]
    },
    "assumptions": {
      "market": [
        "**Leveraged Nasdaq keeps working.** Whatever the four components look like separately, together they put 33.0% of all capital into TQQQ and another 20.4% into TECL, SOXL, UPRO and UDOW. This is a leveraged long-equity strategy with a large and elaborate exit.",
        "**Short volatility is a persistent source of return.** SVXY is carried at a fixed weight rather than selected by any test, and it was held on 2,578 of {backtest_days} days, second only to TQQQ. Nothing gates it when volatility spikes.",
        "**A raw 200-day moving average on SPY identifies the regime.** One close against one average, unbuffered, deciding what all four components do at once. It was crossed 66 times in {backtest_years} years.",
        "**Combining several similar systems reduces risk.** This is the premise of the name and the equal-weight structure. It holds only to the extent the four differ, and their holdings overlap heavily: two of them are roughly half TQQQ on their own."
      ],
      "structural": [
        "**The tree is 498 lines built from 18 distinct tests.** It contains 116 conditional nodes, but only 18 unique expressions among them. One test, a 10-day RSI on TLT against the same reading on SQQQ, appears 28 separate times. The apparent sophistication is repetition rather than range.",
        "**25 of those 116 conditions never selected anything in the whole record.** Entire blocks, including the deleveraging logic behind a QQQ 252-day return below -20%, sit in branches the evaluation never reached across {backtest_days} trading days.",
        "**One block is a literal duplicate of its own sub-branch.** Inside the sideways-market protection, an equal-weight group holds a test for SPY above its 20-day average alongside a second copy of that test's own else-branch. When SPY is below its 20-day average both halves resolve to the same fund, which then receives the full allocation instead of half of it.",
        "**The four components are not four ideas.** All four are named after TQQQ inside the symphony. Two are FTLT variants carrying 28 and 54 conditions; the other two are 20-day moving average variants carrying 5 and 29. The two smaller ones are 49.6% and 55.3% TQQQ by themselves.",
        "**It does hold several positions at once, which most strategies here do not.** The most common state is four distinct funds, on 1,469 of {backtest_days} days, and it ranged from one to nine. That is real breadth in count, though not in kind.",
        "**Turnover is high and appears in no published figure.** 1,845 allocation changes across the record is about one every two trading days, and none of the metrics on this page carries a commission, a spread or a slippage assumption.",
        "**Two legs lost money over the days they were held.** IWM compounded -10.0% across 112 days and SPLV -3.8% across 119. Both are defensive picks inside the froth basket.",
        "**{standard_deviation} annualized volatility and a {max_drawdown_abs} maximum drawdown are the price of the record above.** A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar are strong, and the worst single day in the record was {worst_day}.",
        "**The record starts in January 2012 and covers {backtest_days} trading days**, bounded by the launch of the leveraged and inverse funds it uses, so the 2008 crisis is absent. It contains one full bear market."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained uptrend",
        "expected": "Strong",
        "why": "SPY holds above its 200-day average and all four components converge on leveraged long positions, with a fixed short-volatility sleeve alongside them.",
        "example": "2023 AI bull: SPY +26.7%, TQQQ +204.9%, TECL +211.9%, SVXY +75.6%. The reconstruction held TQQQ on 39% of days."
      },
      {
        "regime": "Long, deep bear market",
        "expected": "Strong",
        "why": "The gate stays shut long enough for the cascading bear rungs to settle on inverse funds rather than cycling back to leveraged longs.",
        "example": "2022 bear market: SPY -24.5%, TQQQ -78.8%, SQQQ +120.7%, PSQ +41.2%. The reconstruction held SQQQ on 24% of days and PSQ on 23%."
      },
      {
        "regime": "Vertical crash",
        "expected": "Strong",
        "why": "The overbought guards fire on the way in and the bear branches take over on the way down, so the book turns defensive while the decline is still running.",
        "example": "COVID crash: SPY -33.7%, TQQQ -69.8%, SQQQ +84.4%, UVXY +552.3%, PSQ +30.5%."
      },
      {
        "regime": "Overheated bull",
        "expected": "Mixed",
        "why": "A 60-day RSI above 60 on SPY moves parts of the book into short-term bonds, the dollar, staples or long Treasuries, so the strategy steps back from a rally that may continue.",
        "example": "2017 low-volatility bull: SPY +20.8% and TQQQ +112.9%, while the reconstruction held SHV on 18% of days and TMF on 7%."
      },
      {
        "regime": "Volatility shock",
        "expected": "Poor",
        "why": "SVXY is held on more days than any fund except TQQQ and is carried at a fixed weight, outside the overbought guards that protect the leveraged long positions.",
        "example": "February 2018 spike, 26 Jan to 8 Feb: SPY -10.1%, SVXY -92.6%, UVXY +181.4%, VIXY +99.6%."
      },
      {
        "regime": "Short, sharp selloff",
        "expected": "Poor",
        "why": "The gate is an unbuffered comparison of one close to one average, and several components route back to leveraged longs from inside their own bear branches.",
        "example": "Spring 2025 drawdown: SPY -18.8%, TQQQ -56.8%, TECL -62.0%. The reconstruction held TECL on 26% of days and TQQQ on 19%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which positions the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. Because this strategy changes its allocation about once every two trading days across as many as nine funds at once, no reconstructed return is quoted on this page, and the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 4 January 2012 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "soxx-group",
    "name": "SOXX Group",
    "symphony_url": "https://app.composer.trade/symphony/7PBSP926Mp40r6bPnP0j/details",
    "symphony_id": "7PBSP926Mp40r6bPnP0j",
    "annualized_rate_of_return": 0.9845035748176885,
    "max_drawdown": -0.8223270757620371,
    "cumulative_return": 26438.703804,
    "calmar_ratio": 1.1972165380853659,
    "sharpe_ratio": 1.3259364833470226,
    "standard_deviation": 0.7030274967825708,
    "min": -0.38707255807796603,
    "mean": 0.0036990865348418343,
    "median": 0.00010879874476499296,
    "max": 0.5470890410798901,
    "trailing_one_month_return": 0.28228948551855826,
    "trailing_three_month_return": -0.47749238319669085,
    "trailing_one_year_return": -0.4978811650957138,
    "backtest_days": 3743,
    "description": "A semiconductor-specialist strategy by Garen/DN that uses UVXY's 30-day RSI to detect high-volatility regimes and then trades SOXL or SOXS based on the magnitude of single-day moves in SMH, applying a tiered multi-timeframe RSI cascade called the '30-20-10 Double Pop' to catch mean-reversion after extreme semiconductor swings.",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "mean-reversion",
      "standard-deviation",
      "inverse-etfs"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "A semiconductor specialist by Garen/DN, this strategy uses UVXY's 30-day RSI to detect high-volatility regimes, then trades SOXL or SOXS based on the size of single-day moves in SMH, applying a tiered multi-timeframe RSI cascade it calls the '30-20-10 Double Pop' to catch mean reversion after extreme semiconductor swings. The design is explicitly volatility-gated mean reversion: it only engages when chips are moving violently, and uses nested RSI timeframes to time the snapback in either direction.",
      "Over a long 14-year backtest it returns {annualized_rate_of_return:0} annualized, but the risk is severe: a {max_drawdown_abs:0} max drawdown, {standard_deviation:0} volatility, and the weakest risk-adjusted figures of this group ({sharpe_ratio} Sharpe, {calmar_ratio} Calmar). The noteworthy characteristic is that the strategy takes very large losses relative to its returns, since fading extreme single-sector moves works until a move keeps going, and 3x chip ETFs punish a wrong-way bet harshly. It is a high-conviction, high-pain semiconductor tool, not a balanced allocation."
    ],
    "how_it_works": [
      "SOXX Group: full name 'K Wave V6 (w/ SOXX Double Pops) Pure SOXX l Garen/DN', is built on a single thesis: semiconductor ETFs (SOXX/SMH/SOXL) tend to experience outsized single-day moves followed by mean-reversions, and these moves are more predictable during periods of elevated market volatility. The outer gate checks RSI(UVXY,30d) > 63. When UVXY's 30-day RSI is this elevated, the strategy enters 'high volatility' mode where daily magnitude triggers become active. The specific thresholds (-3%, -5.5%, -7% for down days; +3.5%, +4.5%, +5.5% for up days) represent different tiers of 'pop' severity, each carrying a different expected reversal profile.",
      "The '30-20-10 Double Pop' is the strategy's core signal system. After a significant single-day move, it evaluates SMH's RSI across three decreasing windows: 30-day, 20-day, and 10-day. Thresholds escalate tighter at shorter windows (RSI > 70 at 30d, > 75 at 20d, > 80 at 10d). If any threshold is breached, the strategy holds SOXS, betting that a recent extreme pop is about to fade. RSI(SMH,10d) < 30 inverts the logic and triggers a SOXL buy for extreme oversold conditions. If no RSI threshold fires, the strategy uses SPY RSI(60d) > 50 and a bond-market check (RSI(IEF,200d) vs TLT) to route into either the 'Double Pop Bot' component or the 'SOXL FTLT' component.",
      "The 'SOXL FTLT' (For The Long Term) sub-component is an embedded longer-term fallback that runs when no short-term mean-reversion signal is active. It checks MaxDD(SPY,10d) > 6 (recent drawdown exceeding 6%) to classify the immediate market environment as bear or bull, then uses CumRet(SVXY,5d) > 0 and RSI(TQQQ,60d) > 50 to select between SOXL and BSV via a momentum filter. In plain terms: when the semiconductor pop system gives no strong signal, the strategy defaults to a SPY/SVXY/TQQQ-based momentum classifier. The max drawdown, among the deepest in the library, reflects SOXL's inherent volatility and the strategy's willingness to maintain long semiconductor exposure even through major semiconductor bear markets."
    ],
    "signals": [
      {
        "name": "UVXY RSI(30d) Volatility Gate",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(30)"
        ],
        "description": "Primary regime gate: RSI(UVXY,30d) > 63. UVXY's 30-day RSI measures sustained volatility elevation, not just daily spikes. Above 63 activates high-volatility mode where single-day magnitude triggers become relevant. Below 63 routes to the baseline 30-20-10 Double Pop checks."
      },
      {
        "name": "30-20-10 Double Pop RSI Cascade",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(30)",
          "RSI(20)",
          "RSI(10)"
        ],
        "description": "Multi-timeframe RSI cascade on SMH: RSI(30d) > 70 OR RSI(20d) > 75 OR RSI(10d) > 80 -> SOXS (fade the pop). RSI(10d) < 30 -> SOXL (buy the oversold). Three separate RSI windows create a tiered mean-reversion signal, longer windows trigger at lower thresholds."
      },
      {
        "name": "Daily Magnitude Gates (SMH CumRet 1d)",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Return(1)"
        ],
        "description": "In high-volatility mode, the strategy grades single-day SMH moves: < -7% -> immediate SOXL (capitulation). -5.5% to -7% -> 50% SOXL + 50% Double Pop. -3% to -5.5% -> same split. > +5.5% -> SOXS (fade the rip). +4.5% to +5.5% -> 50% SOXS + Double Pop. Tiered responses match position size to move severity."
      },
      {
        "name": "SOXL FTLT Fallback (SVXY + TQQQ Momentum)",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "Return(5)",
          "RSI(60)",
          "Drawdown(10)"
        ],
        "description": "When no pop signal fires: CumRet(SVXY,5d) > 0 and RSI(TQQQ,60d) > 50 classify the environment as bull or bear. Bull -> BSV/SOXL momentum filter. Bear (MaxDD(SPY,10d) > 6) -> SOXL/BSV bear selector. Functions as the strategy's long-term momentum baseline when short-term signals are quiet."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "Only four instruments are reachable, and the strategy is willing to stay in SOXL through extended bear markets. Its volatility reflects both SOXL's 3x amplification and the frequent switching between SOXL and SOXS.",
      "backtest_limits": "Bounded by SOXL, the record begins in 2012 and misses the 2008 financial crisis. It does cover multiple full semiconductor cycles, which is more than most strategies here can say.",
      "signal": "Its Calmar and Sharpe sit in the lower half of this library's leveraged semiconductor strategies, which suggests the 'Double Pop' logic does not dramatically improve on raw buy-and-hold SOXL on a risk-adjusted basis despite its complexity.",
      "hedge": "SOXS is the only defensive position and it is 3x inverse semiconductors, so the defensive state is itself a leveraged directional bet on the same sector.",
      "concentration": "A single-sector strategy with a two-instrument core. There is no diversification available inside it, by design."
    },
    "author_note": "Created by Garen and DN, as credited in the strategy group name 'K Wave V6 (w/ SOXX Double Pops) Pure SOXX l Garen/DN'. The 'K Wave' name references Kondratiev waves, long-term (40-60 year) economic cycles that Garen likely uses as a macro framework. This is version 6 of the K Wave series.",
    "tldr": {
      "thesis": "The largest tree in this library and the smallest set of answers. 1,843 lines and 281 conditional nodes resolve to a choice among exactly four holdings: SOXL, SOXS, and two cash-like bond funds. Every test in it, whether it reads UVXY's volatility, SMH's single-day move, the S&P's drawdown or the relationship between bond and equity RSI, is ultimately asking one question: leveraged long semiconductors, leveraged short semiconductors, or neither. Across the record it answered SOXL 54.6% of the time and spent 61.4% of days changing its mind.",
      "works_well_in": [
        "Semiconductor bull markets. SOXL is the answer more often than everything else combined, and across the 2,486 days the rules named it, it compounded +1,303,173.8%. That single leg is the strategy.",
        "Strong recoveries off a low, where the logic re-enters leveraged long quickly. Through the COVID recovery the reconstruction held SOXL on 79% of days while SOXL rose 185.1%.",
        "Trending markets in either direction, as long as the trend lasts longer than the tests do. The gate that opens the high-volatility branch stayed shut for one stretch of 1,098 trading days, so for years at a time the strategy simply runs its main SOXL-or-cash cascade.",
        "Periods where sitting out is worth something. BSV takes 31.5% of all capital and BIL another 1.3%, so roughly a third of the record is spent in short-duration bonds rather than in either semiconductor position."
      ],
      "struggles_in": [
        "Sharp semiconductor declines, which is a serious problem for a semiconductor strategy. In the spring 2025 drawdown the reconstruction held SOXL on 88% of days while SOXL fell 73.7% and SOXS rose 171.8%. In the Q4 2018 selloff it held SOXL on 85% of days while SOXL fell 57.0% and SOXS rose 75.9%.",
        "Anything involving the short leg. SOXS was held on 1,039 days, more than a quarter of the record, and compounded -73.2% across them. It is the worst-performing leg of any strategy reviewed in this library so far.",
        "High-volatility regimes, in the sense that the branch built for them almost never runs. The top-level gate, a 30-day RSI on UVXY above 63, was true on 39 of {backtest_days} days, or 1.1%.",
        "Any environment where trading costs are real. The allocation changed on 2,248 of {backtest_days} days, about once every 1.6 trading days, which is the highest turnover of any strategy reviewed here."
      ]
    },
    "assumptions": {
      "market": [
        "**Semiconductors go up over time, and 3x leverage is the way to own them.** SOXL is 54.6% of all capital deployed and carries essentially the whole result. The elaborate machinery around it decides when to be out, not what to be in.",
        "**Short-term signals can time a 3x sector fund.** Most of the tests read one-day moves in SMH or 5-day and 10-day windows. The strategy is betting that readings this short carry information about tomorrow, in an instrument that moves three times as fast as the sector.",
        "**The short side is a usable position rather than a hedge.** SOXS is a full holding here, not an overlay, and it is selected by the same short-horizon tests that select the long side.",
        "**Volatility regimes can be identified from UVXY's own 30-day RSI.** That reading is the top-level split of the entire strategy, and across {backtest_years} years it put the logic into its high-volatility branch on 39 days."
      ],
      "structural": [
        "**281 conditional nodes drawn from 32 distinct tests, and 123 of them never selected anything.** Nearly half the conditions in the tree did not decide a single day across {backtest_days} trading days. Three tests, a 10-day maximum drawdown on SPY above 6%, a 5-day cumulative return on SVXY above zero, and a 60-day RSI on TQQQ above 50, each appear 45 separate times.",
        "**The whole tree can only ever say one of four things.** SOXL, SOXS, BSV or BIL. No amount of nesting changes the size of the answer set, and two of the four are cash equivalents.",
        "**The short leg lost three quarters of its value over the days it was used.** SOXS compounded -73.2% across 1,039 days held. For comparison, in the two sharpest semiconductor declines in the record the strategy was in SOXL on 85% and 88% of days. The short position is held often, and mostly not when it would have helped.",
        "**Turnover is the highest in this library.** 2,248 allocation changes across {backtest_days} days is about one every 1.6 trading days, in 3x leveraged funds, and none of the metrics on this page carries a commission, a spread or a slippage assumption.",
        "**It holds one position on 59.4% of days and two on most of the rest.** The equal-weight groups produce a SOXL-and-bonds blend rather than genuine breadth, since there are only four things it can hold.",
        "**{standard_deviation} annualized volatility and a {max_drawdown_abs} maximum drawdown are the price of the record above.** That drawdown is among the deepest in this library, the worst single day in the record was {worst_day}, and a {sharpe_ratio} Sharpe with a {calmar_ratio} Calmar is the weakest risk-adjusted pair of the strategies reviewed so far.",
        "**Thresholds are tuned to a granularity the logic cannot justify.** Single-day SMH return limits of -0.1%, -0.5%, 0.8%, -3%, -5.5% and -7% sit beside RSI limits of 30, 44, 50, 63, 70, 75 and 80 across lookbacks of 10, 20, 30 and 60 days. A test on a one-day move of -0.1% is not distinguishable from noise.",
        "**The record starts in February 2012 and covers {backtest_days} trading days**, bounded by the launch of the leveraged semiconductor funds, so it misses the 2008 crisis and the 2000 semiconductor collapse entirely."
      ]
    },
    "regimes": [
      {
        "regime": "Semiconductor bull market",
        "expected": "Strong",
        "why": "The cascade resolves to SOXL more often than to everything else combined, and 3x exposure to a rising sector is what produced the record.",
        "example": "2023 AI bull: SOXL +237.8%, SOXS -85.1%. The reconstruction held SOXL on 60% of days."
      },
      {
        "regime": "Recovery off a panic low",
        "expected": "Strong",
        "why": "The short-horizon tests re-enter leveraged long quickly once single-day moves turn positive, which is exactly when the sector rebounds fastest.",
        "example": "COVID recovery, 24 Mar to 31 Aug 2020: SOXL +185.1%, and the reconstruction held SOXL on 79% of days."
      },
      {
        "regime": "Long trend in either direction",
        "expected": "Strong",
        "why": "The strategy is at its simplest when nothing triggers, running a plain SOXL-or-bonds cascade. Its high-volatility branch stayed shut for one continuous stretch of 1,098 trading days.",
        "example": "2012 to 2014: SPY +71.4%, SOXL +401.1%. The reconstruction held SOXL on 55% of days and BSV on 35%."
      },
      {
        "regime": "Sharp semiconductor selloff",
        "expected": "Poor",
        "why": "The clearest weakness on the page. The short-horizon tests keep resolving to the long side while the sector falls, and the short leg that exists for exactly this case is barely used.",
        "example": "Spring 2025 drawdown: SOXL -73.7%, SOXS +171.8%, and the reconstruction held SOXL on 88% of days and SOXS on 6%."
      },
      {
        "regime": "Volatility spike",
        "expected": "Unknown",
        "why": "The branch designed for it almost never runs. A 30-day RSI on UVXY above 63 was true on 39 days in {backtest_years} years, so the high-volatility machinery is essentially untested.",
        "example": "February 2018 spike: SPY -10.1%, SOXL -32.5%, and the reconstruction was in BSV or BIL on 77% of days."
      },
      {
        "regime": "Choppy, directionless market",
        "expected": "Poor",
        "why": "The logic reads one-day and five-day moves, so a market with no follow-through flips it repeatedly between a 3x long, a 3x short and cash.",
        "example": "Across the record the allocation changed on 2,248 of {backtest_days} days, about once every 1.6 trading days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which positions the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. That caveat matters more here than on any other page in this library, because this strategy changes its allocation about once every 1.6 trading days in 3x leveraged funds. For that reason no reconstructed return is quoted, and the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 2 February 2012 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "soxl-growth-rl",
    "name": "SOXL Growth (Original)",
    "symphony_url": "https://app.composer.trade/symphony/CW8oWU12S6vEvn2Hh7jD/details",
    "symphony_id": "CW8oWU12S6vEvn2Hh7jD",
    "annualized_rate_of_return": 1.545620035524761,
    "max_drawdown": -0.8886327762274807,
    "cumulative_return": 2517157.9712549997,
    "calmar_ratio": 1.7393236856358067,
    "sharpe_ratio": 1.5132253439232362,
    "standard_deviation": 0.8615429338571872,
    "min": -0.38592967295305436,
    "mean": 0.005173446834883634,
    "median": 0.004046151614235716,
    "max": 0.54629944706729,
    "trailing_one_month_return": 0.06838389651385635,
    "trailing_three_month_return": 4.059797044668207,
    "trailing_one_year_return": 1.4693090574705656,
    "backtest_days": 3974,
    "description": "A machine-learning optimized SOXL strategy (the 'RL' stands for Reinforcement Learning) that uses standard deviation of returns alongside RSI and drawdown thresholds to navigate between long semiconductor exposure, inverse ETFs, and diversified leveraged baskets, with hyper-precise numeric thresholds that reveal its algorithmic origin.",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "standard-deviation",
      "inverse-etfs",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a machine-learning-optimized SOXL strategy (the 'RL' stands for Reinforcement Learning) that uses standard deviation of returns alongside RSI and drawdown thresholds to navigate between long semiconductor exposure, inverse ETFs, and diversified leveraged baskets. The hyper-precise, oddly specific numeric thresholds betray its algorithmic origin: rather than round human-chosen levels, the boundaries were fitted by an optimization process searching for the best historical configuration.",
      "It returns {annualized_rate_of_return:0} annualized over a long 15-year backtest but carries the deepest drawdown in the entire library at {max_drawdown_abs:0}, with extreme {standard_deviation:0} volatility and weak {sharpe_ratio} Sharpe and {calmar_ratio} Calmar ratios. Two cautions dominate. First, an {max_drawdown_abs:0} drawdown means the strategy lost nearly nine-tenths of peak value at its worst, which few investors could hold through. Second, RL and optimized strategies are especially prone to overfitting, because thresholds tuned to maximize a past backtest often degrade out-of-sample. The long test window helps, but the algorithmic curve-fitting risk and catastrophic drawdown are the headline concerns."
    ],
    "how_it_works": [
      "SOXL Growth v2.4.5 RL takes its name from its generation method: 'RL' indicates Reinforcement Learning, a machine-learning technique where an agent learns optimal decisions through trial and reward signals on historical data. The tell is in the thresholds, human-designed strategies use round numbers (RSI > 50, drawdown > 50%), while RL-optimized strategies produce values like RSI(SOXL,32d) <= 62.1995, StdDev(SOXL,105d) <= 4.9226, and RSI(SOXL,30d) >= 57.49. These precise decimals are the fingerprints of an optimizer that tested thousands of parameter combinations. The strategy integrates two categories of signals most strategies ignore: standard deviation of returns (volatility-of-volatility) and maximum drawdown thresholds on the instruments themselves.",
      "The outer gate uses MaxDD(SOXL,60d) >= 50: if SOXL has experienced a 50% or greater drawdown within the last 60 trading days, the strategy enters its 'major drawdown' branch. In this branch, the primary reference switches from SOXL to TQQQ: it checks StdDev(TQQQ,14d) and StdDev(TQQQ,100d) to classify short-term and long-term volatility. Low volatility on both timeframes suggests a potential recovery, routing into [SOXL, TQQQ, SPXL] momentum filter. High short-term volatility but positive RSI(TQQQ,30d) routes to SPXL or SOXS depending on recent vol. A CumRet(TQQQ,8d) <= -20 check catches 8-day crash scenarios and re-enters SOXL as a dip-buy. MaxDD(TQQQ,200d) <= 65 triggers the inverse basket [TMV, SQQQ, SPXS].",
      "When SOXL has NOT experienced a 50%+ drawdown in 60 days (normal regime), the strategy routes through RSI(SOXL,32d) <= 62.2 as a secondary gate. In the RSI-below-threshold path, it checks long-term volatility (StdDev(SOXL,105d) <= 4.92), low long-term vol just holds SOXL outright. Higher long-term vol activates RSI(SOXL,30d) >= 57.49 and StdDev(SOXL,30d) >= 5.41 for current-month assessment: a combination of elevated 30d RSI and high 30d volatility leads to SOXS, otherwise to [SOXL, SPXL, TQQQ] filter. The deep drawdown check CumRet(SOXL,32d) <= -12 re-enters SOXL on a 32-day crash. The max drawdown, the {deepest_drawdown} in this library, reflects the strategy's commitment to SOXL even in bear markets, with inverse ETF positions providing only periodic protection."
    ],
    "signals": [
      {
        "name": "MaxDD(SOXL,60d) >= 50 Primary Gate",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Drawdown(60)"
        ],
        "description": "Outer regime gate: has SOXL lost 50%+ at any point in the last 60 trading days? Yes -> major-drawdown branch (references TQQQ volatility). No -> normal-regime branch (references SOXL RSI and vol directly). Unusual for using the instrument's own drawdown as its primary signal."
      },
      {
        "name": "Standard Deviation of Returns Gates",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Volatility(14)",
          "Volatility(100)",
          "Volatility(30)"
        ],
        "description": "Multiple StdDev conditions: StdDev(TQQQ,14d) <= 18, StdDev(TQQQ,100d) <= 3.8, StdDev(TQQQ,30d) >= 5.8, StdDev(SOXL,105d) <= 4.92, StdDev(SOXL,30d) >= 5.41. Volatility-of-volatility is used as a regime signal, the only strategy in this library to do so extensively."
      },
      {
        "name": "RL-Optimized RSI Thresholds",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(32)",
          "RSI(30)"
        ],
        "description": "RSI thresholds with machine-learning precision: RSI(SOXL,32d) <= 62.1995, RSI(SOXL,30d) >= 57.49, RSI(TQQQ,30d) >= 50. The 32-day RSI window (not 30 or 14) and the 62.1995 threshold are characteristic of reinforcement-learning optimization rather than human design."
      },
      {
        "name": "Inverse ETF Basket: TMV, SQQQ, SPXS",
        "tag": "leveraged-etfs",
        "type": "Selection",
        "indicator": [
          "Return(3)"
        ],
        "description": "Bear-mode short basket: picks the bottom 2 by 3-day cumulative return from [TMV, SQQQ, SPXS]. TMV (3x inverse long-duration bonds), SQQQ (3x inverse QQQ), SPXS (3x inverse S&P500). Activates when TQQQ 30-day trend is negative or TQQQ 200-day MaxDD exceeds 65%."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "SOXL and SPXL long, SOXS, SPXS and SQQQ inverse, TMF and TMV on Treasuries. It carries the {deepest_drawdown} max drawdown in this library, and its volatility is the {highest_volatility} here.",
      "backtest_limits": "The longest record of the leveraged strategies here, which gives the optimised parameters more historical basis than most of their peers. It is still much shorter than the two unleveraged 27-year strategies in this library, and length does not address the fitting problem below.",
      "signal": "The thresholds are reinforcement-learning optimised, and the strategy stays long through most downturns relying on those precise exit points rather than a broad regime filter like a 200-day average. Thresholds fitted to historical SOXL and TQQQ behaviour may be overfit and could behave differently in a new regime. Its Calmar and Sharpe are modest for the risk taken.",
      "hedge": "SOXS, SPXS and SQQQ are all leveraged inverse positions, so the defensive states are directional bets rather than ballast. TMF and TMV are the only non-equity legs and they point in opposite directions.",
      "concentration": "Semiconductors are the core exposure, and the strategy has recorded single-month losses approaching half the portfolio. That is what concentration and leverage look like together on a bad month."
    },
    "tldr": {
      "thesis": "A machine-fitted trading rule that says so in its own name. The RL stands for reinforcement learning, and the thresholds show it: this strategy asks whether SOXL's 32-day RSI is at or below 62.1995, whether its 105-day return volatility is at or below 4.9226, whether its 30-day volatility is at or above 5.4135. Underneath the four decimal places it is a simple thing, a switch between 3x long semiconductors and 3x short semiconductors, and it landed on SOXL for 62.4% of all capital and SOXS for 27.1%. It carries the {deepest_drawdown} drawdown of any strategy in this library.",
      "works_well_in": [
        "Semiconductor bull markets. SOXL is what the logic chooses more than everything else combined, and across the 2,506 days the rules named it, it compounded +4,073,038.8%. The {cumulative_return} headline is that leg.",
        "Recoveries off a crash low, where the volatility tests clear and the strategy returns to 3x long quickly. Through the COVID recovery the reconstruction held SOXL on 56% of days and SPXL on 18% while SOXL rose 185.1%.",
        "Calm, grinding uptrends. The main branch resolves to plain SOXL whenever SOXL's 32-day RSI is moderate and its 105-day volatility is low, and that pair of conditions decided 1,615 days on its own. Through 2012 to 2014 the reconstruction held SOXL on 81% of days while SOXL rose 401.1%.",
        "Genuine crisis conditions, in the narrow sense that the crisis branch exists and does something. When SOXL's 60-day maximum drawdown reaches 50%, a different half of the tree takes over and reaches SPXS, SQQQ and TMV. That state covered 510 of {backtest_days} days."
      ],
      "struggles_in": [
        "Being short semiconductors during a semiconductor rally, which happened repeatedly. In the 2021 melt-up the reconstruction held SOXS on 54% of days. In the 2023 AI bull it held SOXS on 36% of days while SOXS fell 85.1% and SOXL rose 237.8%.",
        "Anything involving the short leg at all. SOXS was held on 1,056 days, more than a quarter of the record, and compounded -62.0% across them.",
        "Sharp declines the logic reads as ordinary. In the Q4 2018 selloff the reconstruction held SOXL on 79% of days while SOXL fell 57.0% and SOXS rose 75.9%. In the February 2018 volatility spike it held SOXL on 100% of days while SOXL fell 32.5%.",
        "Any environment where the thresholds are slightly wrong. Nothing in the logic is robust to a 62.1995 that should have been 61 or 64, and every one of the 15 conditions in the tree is a hard cutoff of that kind."
      ]
    },
    "assumptions": {
      "market": [
        "**Semiconductors rise over the long run and 3x leverage is the way to own them.** SOXL is 62.4% of all capital deployed and produced essentially the whole result. Everything else in the tree decides when to leave it.",
        "**A fitted threshold generalises to the future.** This is the assumption the whole page turns on. The strategy names its own method, and the numbers it landed on are precise to four decimal places on readings that are themselves noisy.",
        "**Volatility of returns predicts direction.** Five of the 15 conditions test a standard deviation of returns rather than a price or a trend. The design treats a calm market as a reason to be long and a volatile one as a reason to be short.",
        "**The short side is a position rather than a hedge.** SOXS is chosen by the same fitted thresholds that choose SOXL and is held for more than a quarter of the record, so it is a directional bet in its own right."
      ],
      "structural": [
        "**The thresholds are precise to four decimal places, and that is the largest warning on the page.** 62.1995, 4.9226, 5.4135, 57.49, alongside lookbacks of 32 and 105 days. No market process justifies that precision. A rule fitted this finely to {backtest_days} days of history is describing that history rather than a mechanism, and the strategy's own title records the fitting method.",
        "**One basket lists the same fund twice.** In two places the logic ranks TMV, SQQQ, SPXS and SPXS by 3-day return and takes the bottom two. Because SPXS occupies two of the four slots it can win both, in which case it receives the entire allocation rather than half. This is a defect in the symphony rather than a design choice.",
        "**The short leg lost most of its value over the days it was used.** SOXS compounded -62.0% across 1,056 days held. Three of the seven legs in the strategy lost money over their holding days: SOXS, SPXS at -2.9% and TMV at -8.6%.",
        "**TMF is in the universe and was never held.** It appears in two baskets across the record and the logic never once selected it.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown of any strategy in this library**, and {standard_deviation} annualized volatility is the {highest_volatility}. The worst single day in the record was {worst_day}, the {worst_single_day} single day recorded anywhere in this library.",
        "**A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar are modest for the risk taken.** They are the weakest pair among the strategies reviewed so far in this rollout, and they are earned on a path that lost seven eighths of its value at the worst point.",
        "**It is concentrated by construction.** It holds exactly one fund on 90.2% of days, and it can only ever hold eight, every one of them a 3x leveraged fund: four long and four short.",
        "**The record covers {backtest_days} trading days from March 2011**, bounded by the launch of the leveraged semiconductor funds, so it misses the 2008 crisis and the 2000 semiconductor collapse. Turnover is moderate for this library, at one allocation change every 7.4 trading days, but none of the figures here carries a commission, a spread or a slippage assumption."
      ]
    },
    "regimes": [
      {
        "regime": "Calm semiconductor uptrend",
        "expected": "Strong",
        "why": "The main branch resolves to plain SOXL whenever the 32-day RSI is moderate and 105-day volatility is low. That pair decided 1,615 days on its own and is where the record was made.",
        "example": "2012 to 2014: SPY +71.4%, SOXL +401.1%, and the reconstruction held SOXL on 81% of days."
      },
      {
        "regime": "Recovery off a crash low",
        "expected": "Strong",
        "why": "The crisis branch hands back to leveraged long once the drawdown and volatility tests clear, which tends to happen while the rebound is still running.",
        "example": "COVID recovery, 24 Mar to 31 Aug 2020: SOXL +185.1%, SPXL +167.9%. The reconstruction held SOXL on 56% of days and SPXL on 18%."
      },
      {
        "regime": "Prolonged crisis",
        "expected": "Mixed",
        "why": "A 60-day drawdown of 50% or more opens a separate half of the tree that reaches inverse and rate funds. It ran on 510 days in long blocks rather than short bursts, so it is genuinely tested, but two of the strategy's three losing legs, SPXS and TMV, are reachable only from it.",
        "example": "2022 bear market: SOXL -89.8%, SPXS +82.2%, SQQQ +120.7%, TMV +140.7%. The reconstruction held SOXL on 59% of days and SPXS on 15%."
      },
      {
        "regime": "Strong semiconductor rally",
        "expected": "Poor",
        "why": "The fitted thresholds read a fast rally as a reason to be short. This is the most damaging pattern in the record and it recurred.",
        "example": "2023 AI bull: SOXL +237.8%, SOXS -85.1%, and the reconstruction held SOXS on 36% of days. In the 2021 melt-up it held SOXS on 54%."
      },
      {
        "regime": "Sharp selloff below the crisis trigger",
        "expected": "Poor",
        "why": "A decline that does not push SOXL's 60-day drawdown to 50% leaves the strategy in its ordinary branch, which defaults long.",
        "example": "February 2018 spike: SOXL -32.5%, SOXS +38.8%, and the reconstruction held SOXL on 100% of days."
      },
      {
        "regime": "A market unlike the fitted sample",
        "expected": "Unknown",
        "why": "Every threshold in this strategy is a hard cutoff chosen to four decimal places against {backtest_days} days of history. Nothing in the record tests what happens when the readings sit slightly on the other side of them.",
        "example": "The tree contains 15 conditions, all distinct, including a 32-day RSI cutoff at 62.1995 and a 105-day volatility cutoff at 4.9226."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. No reconstructed return is quoted on this page. On a strategy that lost seven eighths of its value at its worst point, a modelled path with no costs would flatter the recovery more than it flatters anything else, so the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 4 March 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "nancy-pelosi-chips",
    "name": "Inside Nancy Pelosi's Chips - V3",
    "symphony_url": "https://app.composer.trade/symphony/HgK8mCeBnH4fQFNcfZ7q/details",
    "symphony_id": "HgK8mCeBnH4fQFNcfZ7q",
    "annualized_rate_of_return": 0.7796736562337367,
    "max_drawdown": -0.8628630045780826,
    "cumulative_return": 3900.146309,
    "calmar_ratio": 0.9035891585304167,
    "sharpe_ratio": 1.1194643193232463,
    "standard_deviation": 0.7945435672158413,
    "min": -0.3870724889463364,
    "mean": 0.0035296157684362927,
    "median": 0.002099371313796894,
    "max": 0.5462985210048812,
    "trailing_one_month_return": 1.0342940511681649,
    "trailing_three_month_return": 0.010867770220691853,
    "trailing_one_year_return": -0.041962621099281505,
    "backtest_days": 3614,
    "description": "A semiconductor mean-reversion strategy named after Nancy Pelosi's famous chip stock trading, using 5-day SOXX cumulative returns to detect weekly momentum extremes and then trading SOXL or SOXS at the reversal point, while applying individual RSI checks on NVDA and AMD to catch extreme overbought and oversold conditions in the key stocks.",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "mean-reversion",
      "inverse-etfs"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Named after the well-publicized chip-stock trading, this is a semiconductor mean-reversion strategy that uses 5-day SOXX cumulative returns to detect weekly momentum extremes, then trades SOXL or SOXS at the reversal point, while applying individual RSI checks on NVDA and AMD to catch extreme overbought and oversold conditions in the two bellwether names. The thesis is short-horizon reversion in chips: fade weekly extremes and lean on the most influential individual stocks to confirm the turn.",
      "This is the weakest risk-adjusted profile in the library, and its metrics should be read as a cautionary example: {annualized_rate_of_return:0} annualized over roughly 14 years, but an {max_drawdown_abs:0} max drawdown, the second deepest here behind SOXL Growth (Original), with a {sharpe_ratio} Sharpe and a Calmar of just {calmar_ratio}, meaning the annualized return is actually smaller than the maximum loss endured to earn it. Fading single-sector momentum without a strong regime gate exposes it to ruinous trends where the 'extreme' keeps extending. The long backtest only underscores that the poor ratios are structural, not a small-sample artifact; this strategy illustrates how high single-sector leverage can produce large returns and unacceptable risk simultaneously."
    ],
    "how_it_works": [
      "Inside Nancy Pelosi's Chips - V3 is named after U.S. House Speaker Nancy Pelosi, whose family made large and well-timed trades in semiconductor stocks including NVDA and AVGO during the period when the CHIPS and Science Act (2022) was being debated and signed into law. The strategy's name is an editorial comment on the information advantage that public officials might have in chip-sector legislative timing. The strategy itself uses purely technical signals, no news or legislative calendars, but focuses exclusively on the same semiconductor universe that made Pelosi's trades famous.",
      "The primary logic is a 5-day return mean-reversion framework on SOXX. When SOXX has gained more than 5% in the past five trading days (a strong week), the strategy checks whether today's 1-day return is sharply down (CumRet(SOXX,1d) < -2): if yes, it buys SOXL on the pullback within the strong week, betting the uptrend continues. If the day is not sharply down, it holds SOXS, betting the strong week has already over-extended. The mirror logic applies in the bearish case: CumRet(SOXX,5d) < -5 (weak week) with a positive day (> 2%) triggers SOXS (fading the dead-cat bounce), while a flat or down day triggers SOXL as a continuation dip-buy.",
      "In the normal regime (no extreme 5-day SOXX move), the strategy splits into two co-equal 50% sleeves, one driven by NVDA's individual RSI and one by AMD's, each using very tight thresholds. In each sleeve, RSI(8d) > 90 is an extreme overbought signal (only fires when the stock has gained unusually sharply over eight days) and holds SOXS, while RSI(3d) < 15 is extreme oversold (a severe short-term crash) and holds SOXL. Because the two sleeves are independent, they can disagree, blending to a mixed net position. When neither extreme fires in a sleeve, it uses a SOXX EMA trend cross: if SOXX's 10-day EMA is above its 200-day EMA (sector trending up), it runs a momentum filter that picks the single top 90-day-return name from [SOXX, NVDA, AMD, XLE, ENPH]; if the 10-day EMA is below the 200-day EMA (downtrend), it rotates defensively to the top two 90-day-return names from [SPY, DBC, XLE]."
    ],
    "signals": [
      {
        "name": "SOXX 5-Day Momentum Extremes",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Return(5)",
          "Return(1)"
        ],
        "description": "Primary mean-reversion gate: CumRet(SOXX,5d) > 5 (strong week) or CumRet(SOXX,5d) < -5 (weak week). Within each extreme, the 1-day return determines direction: down-day during a strong week = dip-buy (SOXL); up-day during a strong week = fade the rally (SOXS). Mirrors in the bearish case."
      },
      {
        "name": "NVDA RSI(8d) and RSI(3d) Extremes",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(8)",
          "RSI(3)"
        ],
        "description": "In normal regime: RSI(NVDA,8d) > 90 -> SOXS (extreme 8-day overbought in NVDA). RSI(NVDA,3d) < 15 -> SOXL (3-day extreme oversold). Thresholds are far tighter than the 79-80 / 30-31 used by most strategies, 90 and 15 fire only in true extremes."
      },
      {
        "name": "AMD RSI(8d) and RSI(3d) Extremes",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(8)",
          "RSI(3)"
        ],
        "description": "Parallel to NVDA: RSI(AMD,8d) > 90 -> SOXS. RSI(AMD,3d) < 15 -> SOXL. Using AMD as a separate co-equal component to NVDA means each chip leader independently signals overbought/oversold, firing either condition is enough to trigger the positioning."
      },
      {
        "name": "SOXX EMA(10d) vs EMA(200d) Cross",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "EMA(10)",
          "EMA(200)"
        ],
        "description": "When no RSI extreme fires: EMA(SOXX,10d) > EMA(SOXX,200d) (sector trending up) -> momentum filter picking the top 90-day-return name from [SOXX, NVDA, AMD, XLE, ENPH]. 10d EMA below 200d EMA (downtrend) -> defensive rotation to the top two 90-day-return names from [SPY, DBC, XLE]. A conventional trend gate: uptrend routes to chips, downtrend to broad/commodities."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "SOXL and SOXS, 3x long and 3x short semiconductors, with constant switching between them. Its max drawdown is the {deepest_drawdown} in this library.",
      "backtest_limits": "Bounded by ENPH, the record begins in 2012 and misses the 2008 financial crisis. Recent trailing returns have been negative, so the strategy has struggled in the most recent semiconductor cycles rather than only in distant history.",
      "signal": "The name marks this as a third revision, and V3's structure suggests the stock-specific RSI thresholds were updated and an EMA regime filter added after earlier versions underperformed. Its Calmar ranks {rank_calmar} of {library_count} in this library and is below 1.0, meaning the drawdown has not been repaid by the return.",
      "hedge": "SOXS is the only defensive instrument and it is 3x inverse semiconductors. There is no broad-market filter such as a SPY 200-day average, which most other strategies here use to avoid being long through a secular bear market.",
      "concentration": "Nine instruments, almost all semiconductors or energy. Switching between SOXL and SOXS changes direction, not exposure."
    },
    "tldr": {
      "thesis": "The name describes where the stock list came from, not what the strategy does. No congressional disclosure feeds into the logic and nothing in it reacts to a filing. What it actually runs is a short-horizon mean-reversion rule on SOXX, the semiconductor index, wrapped around a momentum picker over a five-name basket. The largest position in a strategy called Chips is ENPH, a solar company, at 23.2% of all capital deployed.",
      "works_well_in": [
        "Sustained single-name leadership, which is where nearly all of the return came from. The momentum filter picks the best of SOXX, NVDA, AMD, XLE and ENPH on 90-day average return, and it landed on the right one repeatedly: ENPH compounded +536.5% across 871 days held and NVDA +429.2% across 801.",
        "Semiconductor uptrends with clean momentum. Through the 2023 AI bull the reconstruction held NVDA on 60% of days while NVDA rose 246.1%.",
        "Sharp one-day reversals inside a strong or weak week. The two mean-reversion rungs at the top of the tree buy SOXL after a heavy week that ends with a down day and short after a weak week that ends with an up day. They decided 376 and 265 days across the record, and SOXL compounded +3,639.5% across the 546 days the rules named it.",
        "Commodity and energy regimes, because the defensive filter reaches SPY, DBC and XLE. Through the 2022 decline the reconstruction held XLE on 33% of days while XLE rose 44.5% and SPY fell 24.5%."
      ],
      "struggles_in": [
        "Anything involving the short leg. SOXS was held on 398 days and compounded -83.1% across them, the worst-performing leg of any strategy reviewed in this rollout so far.",
        "Strong rallies, which the top rungs read as a reason to short. A SOXX five-day return above 5% sends the logic to SOXS unless the most recent day fell more than 2%, and that inner escape fired on only 14 days across the whole record. Through the 2023 AI bull the reconstruction was in SOXS on 18% of days while SOXS fell 85.1%.",
        "Long grinding uptrends without a clear leader. Across 2012 to 2014 the reconstruction ended roughly flat while SPY rose 71.4%, because the momentum filter kept rotating between names that were not the ones running.",
        "Single-name collapses. The filter concentrates into one stock and holds it while it falls. ENPH, the largest position in the strategy, fell 70.2% across the 2015 to 2016 decline and 47.8% through the 2023 AI bull."
      ]
    },
    "assumptions": {
      "market": [
        "**Recent momentum in a single stock predicts the next stretch.** The 90-day average return filter is what actually decides most days, and it is a bet that the best performer of the last quarter is the best holding for the next one.",
        "**A strong week is a reason to short and a weak week a reason to buy.** The two rungs at the top of the tree are pure mean reversion on a 5-day SOXX return, applied through 3x leveraged funds. They are the rules the strategy is described by, and they decided 641 of {backtest_days} days between them.",
        "**An extreme short-horizon RSI marks a turn.** Two nearly identical sub-branches watch for an 8-day RSI above 90 or a 3-day RSI below 15 on NVDA and AMD. The oversold tests decided 319 days between them; the overbought tests, which need a reading above 90, decided 18.",
        "**This basket of five names will keep leading.** The universe was fixed in advance and includes two chip designers, a chip index fund, an energy fund and a solar company. Nothing in the logic revises it."
      ],
      "structural": [
        "**The name is not a signal.** There is no disclosure data anywhere in the logic, no filing date, no trade feed. The connection to the name is the choice of tickers, and the strategy would run identically if the list had come from anywhere else.",
        "**The largest holding is not a chip company.** ENPH, a solar microinverter manufacturer, is 23.2% of all capital deployed, ahead of NVDA at 21.8% and AMD at 16.2%. It is also the most volatile name in the basket, which is why the momentum filter reaches it so often.",
        "**Two of the tree's branches are the same branch twice.** An equal-weight group holds an NVDA half and an AMD half that are identical except for which stock the RSI tests read, and both then run the same trend test and the same two filters. Across the record the two halves named identical holdings on 88.9% of evaluable days, so the split adds far less than it appears to.",
        "**The short leg lost most of its value over the days it was used.** SOXS compounded -83.1% across 398 days. DBC also lost money, at -15.0% across 264 days. Those are the only two losing legs in the strategy, and one of them is its designated defensive position.",
        "**The inner reversal tests almost never fire.** A one-day SOXX move beyond plus or minus 2% decided 18 and 14 days respectively across {backtest_days} trading days. The escape hatches inside the mean-reversion rungs exist mostly on paper.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown in this library**, against a {sharpe_ratio} Sharpe that ranks {rank_sharpe} of {library_count} and a {calmar_ratio} Calmar that ranks {rank_calmar}. {standard_deviation} annualized volatility on a concentrated single-stock book is the reason, and the worst single day in the record was {worst_day}.",
        "**It is concentrated by construction.** It holds exactly one position on 82.2% of days, and that position is frequently a single stock rather than a fund.",
        "**The record covers {backtest_days} trading days from 7 August 2012, and the reason is a lookback rather than a listing.** ENPH first traded on 30 March 2012 and is the youngest name in the universe, and the momentum filter that reaches it needs 90 days of its history. The record begins the day that becomes computable. The 2008 crisis is absent, and so is any period in which this particular five-name basket was not the interesting one."
      ]
    },
    "regimes": [
      {
        "regime": "Clear single-name leadership",
        "expected": "Strong",
        "why": "The 90-day momentum filter concentrates into one stock and holds it, which is the best case for a picker over a small fixed basket.",
        "example": "2023 AI bull: NVDA +246.1%, and the reconstruction held NVDA on 60% of days."
      },
      {
        "regime": "Sharp reversal inside a volatile week",
        "expected": "Strong",
        "why": "The two mean-reversion rungs are built for exactly this and reach 3x leveraged funds when they fire.",
        "example": "COVID crash: SOXL -78.6% and SOXS +79.5% over the span, with the reconstruction holding SOXL on 43% of days and SOXS on 13%."
      },
      {
        "regime": "Energy or commodity leadership",
        "expected": "Strong",
        "why": "The defensive filter picks the best two of SPY, DBC and XLE, so a period when energy leads and equities fall is one the basket can actually express.",
        "example": "2022 bear market: SPY -24.5%, XLE +44.5%, DBC +21.4%. The reconstruction held XLE on 33% of days and DBC on 17%."
      },
      {
        "regime": "Strong semiconductor rally",
        "expected": "Poor",
        "why": "A SOXX five-day return above 5% sends the logic short unless the most recent day fell more than 2%, and that escape fired on 14 days in the entire record.",
        "example": "2023 AI bull: SOXS -85.1%, and the reconstruction held SOXS on 18% of days even while holding NVDA on 60%."
      },
      {
        "regime": "Broad grind higher with no leader",
        "expected": "Poor",
        "why": "The momentum filter rotates between names on a 90-day reading, and in a market where the index rises steadily but no single name in the basket dominates, it rotates into whatever just finished running.",
        "example": "2012 to 2014: SPY +71.4%, while the reconstruction spread its days across ENPH 34%, SOXL 12%, NVDA 12% and XLE 12%."
      },
      {
        "regime": "Single-name collapse",
        "expected": "Poor",
        "why": "The strategy holds one stock on most days with no stop and no position limit, so a name that turns after a strong quarter is held into the decline.",
        "example": "2015 to early 2016: ENPH -70.2% while SPY fell 12.2%. In the 2023 AI bull ENPH fell 47.8% while the index it belongs to rose."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that stock or fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which positions the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. Where a window is described as ending roughly flat, that is the reconstruction's own path and is quoted to rank the regime rather than as a return you could have earned. The reconstruction covers {backtest_days} trading days from 7 August 2012 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "top-cap-ma-rsi",
    "name": "Top Cap by MA + RSI ETF Hedge",
    "symphony_url": "https://app.composer.trade/symphony/wadbe3IfwvSES5vk6yiu/details",
    "symphony_id": "wadbe3IfwvSES5vk6yiu",
    "annualized_rate_of_return": 1.2348978078016537,
    "max_drawdown": -0.5776218857558806,
    "cumulative_return": 10687.990415,
    "calmar_ratio": 2.137899962335493,
    "sharpe_ratio": 1.5721974674397903,
    "standard_deviation": 0.6393748681703384,
    "min": -0.2344650869249596,
    "mean": 0.003988982335246253,
    "median": 0.0007766325873536095,
    "max": 0.35106205524852996,
    "trailing_one_month_return": 0.01698049710461902,
    "trailing_three_month_return": 0.006816993583352859,
    "trailing_one_year_return": 0.17380356262483088,
    "backtest_days": 2906,
    "description": "A three-branch strategy using SPY's extreme short-term RSI to toggle between UVXY volatility hedge (extreme overbought), leveraged ETF attack (extreme oversold), and momentum selection from a curated mega-cap stock basket spanning value, growth, and crypto-proxy names.",
    "tags": [
      "rsi",
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a clean three-branch strategy gated by SPY's extreme short-term RSI. When SPY is extremely overbought it rotates into a UVXY volatility hedge; when extremely oversold it attacks with leveraged ETFs; and in the normal middle state it runs momentum selection from a curated mega-cap basket spanning value, growth, and crypto-proxy names. The structure is intuitive (hedge the froth, buy the panic, and otherwise own the strongest large caps) which keeps it far more legible than the deeply nested semiconductor strategies.",
      "Over an 11-year backtest it returns {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe, {calmar_ratio} Calmar, and a {max_drawdown_abs:0} max drawdown. The notable risk is that drawdown: despite using only RSI and momentum, the leveraged-attack branch and high-beta mega-cap basket still produce deep losses in severe selloffs. Its appeal is simplicity and breadth, a transparent rule set over a diversified large-cap universe, for an investor who wants clear logic and accepts aggressive drawdowns."
    ],
    "how_it_works": [
      "Top Cap by MA + RSI ETF Hedge uses SPY's 6-day RSI as a binary traffic light that routes 100% of the portfolio into one of three distinct modes. The RSI window is unusually short, most strategies in this library use 10-day RSI. A 6-day RSI is more sensitive and therefore more selective: it reaches extreme readings (above 90 or below 28) only during very sharp short-term moves, not routine trending action. The 90 and 28 thresholds are also more extreme than the 79-80 / 30-31 used by most comparable strategies, meaning the hedge and leveraged-attack modes fire infrequently. The vast majority of trading days fall into the normal regime and route to the mega-cap stock basket.",
      "When SPY RSI(6d) >= 90, the portfolio rotates entirely to UVXY. This is an extreme overbought hedge: a 6-day RSI of 90 in SPY indicates SPY has moved almost continuously upward for 6 days, a condition historically followed by short-term pullbacks. UVXY (a leveraged long VIX-futures ETF) benefits from both the volatility spike and the reversal momentum. When SPY RSI(6d) <= 28, the strategy swings to its most aggressive allocation: from the leveraged attack basket [TQQQ, LABU, SPXL] it buys the single worst 5-day performer, a mean-reversion bounce play. A 6-day RSI of 28 in SPY means the market has fallen almost uninterrupted for 6 days, which often precedes a sharp relief bounce, precisely when holding 3x leveraged long positions offers the highest risk/reward.",
      "The default regime holds a momentum filter from the mega-cap stock universe: WMT (Walmart), MSTR (MicroStrategy, a Bitcoin treasury company), AMZN (Amazon), KO (Coca-Cola), BRK/B (Berkshire Hathaway Class B), AAPL (Apple), and TSLA (Tesla). This basket spans defensive value names (WMT, KO, BRK/B), mega-cap growth (AMZN, AAPL, TSLA), and a crypto proxy (MSTR). The filter selects the top performer by recent momentum, concentrating the position in whichever of these names is currently leading. This creates an unusual hybrid strategy: highly speculative leveraged ETFs at extremes, conservative mega-caps as the baseline."
    ],
    "signals": [
      {
        "name": "SPY RSI(6d) >= 90: UVXY Overbought Hedge",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(6)"
        ],
        "description": "When SPY's 6-day RSI reaches 90+, 100% of portfolio goes to UVXY (leveraged long VIX futures). The 6-day window and 90 threshold create an extremely selective trigger, firing only during sustained near-vertical SPY rallies, not routine momentum. Much more extreme than the 79-80 thresholds used by most strategies in this library."
      },
      {
        "name": "SPY RSI(6d) <= 28: Leveraged Attack",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(6)",
          "MA return(5)"
        ],
        "description": "When SPY's 6-day RSI hits 28 or below (extreme oversold), buys the single worst 5-day performer from [TQQQ, LABU, SPXL], a mean-reversion bounce bet rather than a momentum pick. LABU (3x biotech) is an unusual choice rarely seen in other strategies here, adding biotech exposure as a potential recovery leader alongside QQQ (TQQQ) and S&P500 (SPXL) leveraged ETFs."
      },
      {
        "name": "Mega-Cap Stock Momentum Filter",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "MA return(5)"
        ],
        "description": "Default regime: momentum filter over [WMT, MSTR, AMZN, KO, BRK/B, AAPL, TSLA]. Selects the top recent performer. Unique in combining defensive value (WMT, KO, BRK/B), mega-cap tech growth (AMZN, AAPL, TSLA), and a Bitcoin proxy (MSTR). No sector concentration, each name represents a different macro theme."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "SPXL and TQQQ form the leveraged attack basket, and LABU adds 3x biotech, sector volatility beyond the usual TQQQ and SPXL combination. Its max drawdown is materially lower than the pure leveraged semiconductor strategies in this library, which is what the unleveraged mega-cap basket buys.",
      "backtest_limits": "Bounded by LABU, the record begins in 2015 and is shorter than most peers here. MSTR sits in the mega-cap basket and only began its Bitcoin treasury strategy in 2020, so for most of the backtest MSTR was a materially different company, and the Bitcoin correlation the position carries today was largely absent from the data that validated it.",
      "signal": "The UVXY allocation fires during extreme overbought conditions. If the hedge fires early and no pullback follows, the position pays VIX futures roll decay for the whole duration.",
      "hedge": "UVXY is the only hedge leg, and it is a decaying instrument that only works over short holds.",
      "concentration": "The mega-cap basket is a handful of individual names including AAPL, AMZN, TSLA, MSTR, KO, WMT and BRK/B. That is a mix of defensives and high-beta single names rather than an index, so stock-specific risk is real."
    },
    "tldr": {
      "thesis": "Two tests, three outcomes, and that is the entire tree. On 92.5% of days none of the tests fires and the strategy holds whichever of seven large-cap stocks had the best five-day average return. The other two branches are extreme hedges, one into UVXY when SPY's 6-day RSI reaches 90 and one into the worst of three 3x funds when it drops to 28. Despite the name, the ETF hedge decided 213 of {backtest_days} days. What the strategy really is, is a five-day momentum rotation across seven stocks, and MSTR and TSLA between them took 48.3% of all capital deployed.",
      "works_well_in": [
        "Sharp, sustained single-name runs. The rotation concentrates fully into one stock and holds it while it leads. TSLA compounded +1,285.5% across 716 days held and MSTR +1,060.4% across 648.",
        "Markets where a crypto proxy is running. MSTR is in the basket and was its largest contributor in the strongest years: it rose 335.5% through the 2023 AI bull and 322.7% through 2024, with the reconstruction holding it on 35% and 40% of days respectively.",
        "Panic lows, in the narrow case the oversold branch catches one. A 6-day RSI on SPY at or below 28 fired on 191 days and buys the most beaten-down of TQQQ, LABU and SPXL. TQQQ compounded +229.1% and LABU +210.8% across the days the rules named them.",
        "Blow-off tops, again narrowly. The overbought branch fired on 22 days across {backtest_years} years and went to UVXY, which compounded +174.7% across them."
      ],
      "struggles_in": [
        "Broad declines with no obvious leader. The default branch is always fully invested in one stock, with no cash, no bonds and no way to be flat. Through the 2015 to 2016 decline the reconstruction rotated between AMZN, TSLA, WMT and AAPL while every one of them fell.",
        "Defensive rotations. WMT and KO are the two names meant to be steady, and they are the only two losing legs in the strategy: WMT compounded -19.1% across 261 days held and KO -14.2% across 183.",
        "Choppy markets. The ranking uses a five-day average return, so the holding changes on 1,180 of {backtest_days} days, about once every 2.4 trading days, across individual stocks.",
        "Sharp selloffs that never trigger the hedge. The overbought test needs a 6-day RSI of 90 and fired on 22 days in the whole record. In the Q4 2018 selloff the reconstruction held TSLA on 31% of days and LABU on 28% while LABU fell 71.8%."
      ]
    },
    "assumptions": {
      "market": [
        "**Five-day momentum in a single stock predicts the next five days.** This one reading decides 92.5% of days. Nothing else in the logic runs unless SPY reaches an extreme.",
        "**These seven names are the right seven.** The basket is fixed and was chosen after the fact. It contains AAPL, AMZN, TSLA, MSTR, BRK/B, WMT and KO, which is not a list anyone would have written in 2015 without knowing what came next.",
        "**An extreme short-horizon RSI marks a turning point.** Both hedge branches key off a 6-day RSI on SPY, at 90 and at 28. Those are rare readings by construction, and the strategy spends almost all of its life ignoring them.",
        "**Buying the most beaten-down leveraged fund at a panic low pays.** The oversold branch takes the bottom performer of TQQQ, LABU and SPXL, so it deliberately picks the one that has fallen furthest."
      ],
      "structural": [
        "**The hedge in the name decided 213 of {backtest_days} days.** The overbought branch fired on 22 and the oversold branch on 191, which is 7.5% of the record between them. This is a stock-picking strategy with two rarely-used escape hatches, not a hedged one.",
        "**MSTR is in a basket called Top Cap.** It is a software company that became a bitcoin holding vehicle, and it is the second largest position in the strategy at 23.0% of all capital. Including it is the single largest hindsight decision in the design, and it is also what produced the best years in the record.",
        "**The strategy is never diversified and never in cash.** It holds exactly one position on 100% of days across the entire record, and on 92.5% of them that position is a single stock.",
        "**Both defensive names lost money over the days they were held.** WMT compounded -19.1% and KO -14.2%. A five-day momentum ranking reaches a low-volatility staple mainly when everything else is falling, which is when the staple is falling too, just more slowly.",
        "**The symphony's own title advertises a different backtest than the one recorded here.** It reads TESTPORT #019 with +177% from 1 February 2018. The record on this page covers {backtest_days} trading days beginning 3 June 2015 and reports {cumulative_return}. The title is a working label from the author's own testing rather than a description of this window.",
        "**{max_drawdown_abs} maximum drawdown and {standard_deviation} annualized volatility are the price of the record above.** A {sharpe_ratio} Sharpe ranks {rank_sharpe} of the {library_count} strategies in this library and a {calmar_ratio} Calmar ranks {rank_calmar}, and the worst single day in the record was {worst_day}.",
        "**Turnover is high for a strategy holding individual stocks.** One allocation change every 2.4 trading days across a seven-name basket, and none of the figures on this page carries a commission, a spread or a slippage assumption.",
        "**The record covers {backtest_days} trading days from June 2015** and contains one full bear market. The 2008 crisis is absent."
      ]
    },
    "regimes": [
      {
        "regime": "Strong single-name leadership",
        "expected": "Strong",
        "why": "The five-day ranking concentrates fully into whichever name is running and stays there while it keeps running. This is the whole strategy working as intended.",
        "example": "2024 bull: MSTR +322.7%, TSLA +62.6%, and the reconstruction held MSTR on 40% of days and TSLA on 19%."
      },
      {
        "regime": "Crypto proxy rally",
        "expected": "Strong",
        "why": "MSTR is the most volatile name in the basket by a wide margin, so a five-day momentum ranking reaches it disproportionately when it moves.",
        "example": "2023 AI bull: MSTR +335.5%, and the reconstruction held it on 35% of days."
      },
      {
        "regime": "Panic low",
        "expected": "Strong",
        "why": "A 6-day RSI on SPY at or below 28 buys the most beaten-down of three 3x funds, which is the highest-beta way to express a bounce.",
        "example": "The oversold branch fired on 191 days, and across them TQQQ compounded +229.1% and LABU +210.8%."
      },
      {
        "regime": "Blow-off top",
        "expected": "Unknown",
        "why": "The overbought branch works when it fires but it fired on 22 days in {backtest_years} years, so there is very little evidence about it either way.",
        "example": "A 6-day RSI of 90 or more on SPY occurred on 22 of {backtest_days} days, and UVXY compounded +174.7% across them."
      },
      {
        "regime": "Broad decline with no leader",
        "expected": "Poor",
        "why": "The default branch is always fully invested in one stock. It has no cash option, and a five-day ranking in a falling market simply picks whichever name fell least last week.",
        "example": "2015 to early 2016: SPY -12.2%, TSLA -37.6%, AAPL -21.0%, BRK/B -12.8%, WMT -7.9%."
      },
      {
        "regime": "Fast selloff below the hedge trigger",
        "expected": "Poor",
        "why": "A decline that never drives SPY's 6-day RSI to 28 leaves the strategy fully invested in a single high-beta stock, and one that does trigger it buys the most beaten-down 3x fund available.",
        "example": "Q4 2018 selloff: SPY -19.2%, LABU -71.8%, AAPL -35.2%. The reconstruction held TSLA on 31% of days and LABU on 28%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that stock or fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which position the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. Because the holding changes about once every 2.4 trading days across individual stocks, no reconstructed return is quoted on this page, and the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 3 June 2015 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "mean-reversion-py",
    "name": "Mean Reversion Comparison to Python Code",
    "symphony_url": "https://app.composer.trade/symphony/KJqNBGxYyyKuCcEfdHhq/details",
    "symphony_id": "KJqNBGxYyyKuCcEfdHhq",
    "annualized_rate_of_return": 0.7388807833542432,
    "max_drawdown": -0.8165989340477027,
    "cumulative_return": 4463.910918,
    "calmar_ratio": 0.9048270240713792,
    "sharpe_ratio": 1.1735185848478946,
    "standard_deviation": 0.651870404282631,
    "min": -0.344651503561082,
    "mean": 0.0030356429934046748,
    "median": 0.0037198623324117275,
    "max": 0.5001155798152641,
    "trailing_one_month_return": 0.0981993882593517,
    "trailing_three_month_return": -0.3144978572770616,
    "trailing_one_year_return": -0.22198094404776358,
    "backtest_days": 3827,
    "description": "A minimalist SPY trend-following strategy with a TQQQ core and a UVXY overbought hedge, originally built to cross-validate a Python backtesting implementation. Uses SPY's moving average as the primary regime gate and TQQQ RSI(10d) as the only secondary signal, choosing between TQQQ, UVXY, or SPY across four simple branches.",
    "tags": [
      "rsi",
      "200d-ma",
      "momentum",
      "mean-reversion"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a deliberately minimalist SPY trend-follower with a TQQQ core and a UVXY overbought hedge, originally written to cross-validate a Python backtesting implementation. SPY's moving average is the only regime gate and TQQQ's 10-day RSI is the only secondary signal, producing just four simple branches that choose between TQQQ, UVXY, and SPY. Its value is pedagogical: it is the clearest possible illustration of a moving-average regime gate plus a single RSI hedge, with nothing else to obscure the mechanism.",
      "Over roughly 15 years it returns about {annualized_rate_of_return:0} annualized, but the bare-bones design shows in the risk: an {max_drawdown_abs:0} max drawdown, {standard_deviation:0} volatility, and a Calmar of {calmar_ratio}, meaning the annualized return has not quite repaid the maximum drawdown, just under the breakeven line for risk-adjusted appeal. With only one hedge and no bond or short branch, it has little defense in a sustained bear market, which is why the drawdown is so deep. It is best understood as a reference implementation and a baseline for what minimal logic achieves, not as an optimized strategy to deploy as-is."
    ],
    "how_it_works": [
      "Mean Reversion Comparison to Python Code was built as a validation tool, its name documents that the Composer symphony was constructed to replicate and compare against a separately coded Python backtesting implementation of the same strategy logic. This makes it structurally one of the simplest strategies in the library, as simplicity is necessary for accurate replication across two environments. The entire decision tree consists of four leaves: UVXY, TQQQ, SPY, or TQQQ (repeated in bear mode). The SPY primary gate checks whether SPY's current price is above its moving average, when true, the market is in an uptrend and the strategy is bullish; when false, the market is in a downtrend.",
      "In bull mode (SPY above its moving average), the strategy then checks RSI(TQQQ,10d) > 79. If TQQQ's 10-day RSI is above 79, the market is considered short-term overbought and the strategy rotates 100% to UVXY as a volatility hedge. This is identical to the logic used by Holy Grail, TQQQ For The Long Term, and The Four Horsemen, the 79 threshold on TQQQ 10d RSI is a standard overbought trigger used across multiple strategies. If RSI is not elevated, the strategy holds TQQQ for the leveraged bull-market upside.",
      "Bear mode (SPY below its moving average) is where this strategy diverges from its relatives. Rather than activating dip-buying on TECL or SOXL, or running a momentum filter between SQQQ and TLT, this strategy simply checks whether TQQQ RSI(10d) > 79. If overbought even in a bear market, it holds SPY outright (not UVXY, the bear-mode overbought response is a downgrade to unlevered equity, not a volatility bet). If RSI is not elevated in bear mode, the strategy holds TQQQ. Holding TQQQ in a sustained bear market explains a max drawdown among the deepest in this library, there is no bear-market exit strategy when RSI is not yet overbought."
    ],
    "signals": [
      {
        "name": "SPY Moving Average Trend Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Primary regime filter: SPY current price vs its moving average. Above = bull mode (TQQQ with UVXY hedge). Below = bear mode (TQQQ default with SPY as the overbought defensive). The simplest form of trend-following regime detection, with no secondary trend filters or duration requirements."
      },
      {
        "name": "TQQQ RSI(10d) > 79 Overbought Signal",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Shared by bull AND bear mode: RSI(TQQQ,10d) > 79 -> UVXY (bull) or SPY (bear). The same threshold triggers different responses depending on regime. Bull-mode RSI fires into UVXY for active hedging; bear-mode RSI fires into SPY as a passive defensive downgrade rather than a volatility bet."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "The strategy holds TQQQ as the default in both bull and bear regimes whenever RSI is not elevated. That single design choice explains a max drawdown among the deepest in this library: in a sustained bear market like 2022 or 2008, TQQQ can fall more than 80 percent and this strategy would hold it throughout as long as RSI stayed below 79.",
      "backtest_limits": "Bounded by UVXY, the record begins in late 2011 and matches Holy Grail and TQQQ For The Long Term exactly, which allows direct comparison. Against Holy Grail it delivers materially lower annualised return at nearly double the max drawdown. That gap is the measure of what Holy Grail's bear-mode dip-buy and defensive rotation add over this bare-bones implementation.",
      "signal": "There is no time-based exit from bear mode and no alternative long-term bear strategy. Its Calmar is below 1.0, meaning the drawdown has not been repaid by the return, which is precisely the comparison this strategy exists to make.",
      "hedge": "UVXY is the only non-equity instrument in a three-ticker universe, and it is a short-term volatility position rather than ballast.",
      "concentration": "Three instruments. This is a reference implementation rather than a portfolio and should be read as one."
    },
    "tldr": {
      "thesis": "Three conditional nodes, two distinct tests and three tickers. Its name says what it is: a symphony built to cross-check a separately written Python backtest, not a strategy designed to be traded. In practice it holds TQQQ on 96.2% of days and steps into UVXY on the 143 days when TQQQ's 10-day RSI passed 79. The one finding that matters most is that the SPY 200-day moving average gate, the thing the strategy is organised around, never changed a single holding across {backtest_days} days.",
      "works_well_in": [
        "Long Nasdaq uptrends, because that is essentially what it holds. TQQQ compounded +45,244.4% across the 3,603 days the rules named it, and a plain buy and hold of TQQQ over the same window returned +27,038.1%.",
        "Short-term overbought spikes, which is the one thing the logic actually does. UVXY was held on 143 days and compounded +1,493.3% across them, on 3.8% of all capital deployed.",
        "Melt-ups and recoveries, where a 3x fund with no defensive branch is exactly the right instrument. Through the COVID recovery TQQQ rose 270.4% and through the 2023 AI bull 204.9%, with the reconstruction in TQQQ on 96% and 98% of days.",
        "Being compared against. It shares a {backtest_days} day window with Holy Grail and TQQQ For The Long Term exactly, which is what it was built for, and the gap between them is a clean measure of what their extra branches add."
      ],
      "struggles_in": [
        "Bear markets, entirely. The below-the-average half of the tree holds TQQQ too, so falling below the 200-day moving average changes nothing. Through the 2022 bear market the reconstruction held TQQQ on 100% of days while TQQQ fell 78.8%.",
        "Fast crashes. In the Q4 2018 selloff and the 2025 spring drawdown the reconstruction was in TQQQ on 100% of days, and its path matched TQQQ exactly at -57.5% and -56.8%, because the overbought test does not fire on the way down.",
        "Any decline that starts from a calm reading. The only exit is an RSI above 79, which is a sign of strength rather than of danger, so the strategy is always fully invested in a 3x fund when a decline begins.",
        "Comparison with the strategies it was built alongside. Over the identical window it returned {annualized_rate_of_return} against 150.2% for Holy Grail, at {max_drawdown_abs} against Holy Grail's -47.4%."
      ]
    },
    "assumptions": {
      "market": [
        "**The Nasdaq 100 rises over the long run and 3x leverage is the way to own it.** TQQQ is the default on both sides of the tree and 96.2% of all capital deployed. Every other part of the logic only decides when to briefly leave it.",
        "**A 10-day RSI above 79 marks a short-term top.** This is the only test that ever moved money, and the 79 threshold on TQQQ is shared with several other strategies in this library.",
        "**Long volatility is the right expression of an overbought reading.** The bull branch goes to UVXY, a fund that decays structurally and lost more than 99% over the 2012 to 2014 stretch, which only pays if the timing is right.",
        "**SPY's price relative to its 200-day moving average identifies the regime.** The tree is built around this test. The record does not support the assumption, because the two halves it separates behave identically except in a state that never occurred."
      ],
      "structural": [
        "**The 200-day moving average gate never changed a holding.** SPY was above its average on 3,187 of {backtest_days} days and below it on 560, and the gate crossed 77 times. But the only difference between the two halves is what happens when TQQQ's 10-day RSI passes 79, and every one of those 143 days fell on the above-the-average side. The below-the-average RSI test decided zero days.",
        "**SPY is in the universe and was never held.** It appears only as the defensive holding in the branch that never resolved, so one of the strategy's three tickers is dead code.",
        "**It was built as a validation harness, and its name says so.** Simplicity here is a feature of that purpose rather than a design decision about risk, and the page reads it that way.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, and {worst_day} is the {worst_single_day} single day. There is no defensive holding anywhere in the tree.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.** A Calmar below 1.0 means the drawdown was larger than the annualized return that paid for it.",
        "**The comparison it was built for is unflattering to itself.** Over the identical {backtest_days} day window it returned {annualized_rate_of_return} annualized at {max_drawdown_abs}, against 150.2% at -47.4% for Holy Grail and 160.4% at -53.6% for TQQQ For The Long Term.",
        "**Turnover is low**, at one allocation change every 34.1 trading days, and it holds exactly one asset on 100% of days. None of the figures here carries a commission, a spread or a slippage assumption.",
        "**The record covers {backtest_days} trading days from 3 October 2011, bounded by UVXY**, which first traded on 4 October 2011. The 2008 crisis and the 2000 collapse of the index this strategy is leveraged to are both absent, and so is any period in which a levered Nasdaq position was a losing decade-long bet."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained Nasdaq uptrend",
        "expected": "Strong",
        "why": "The strategy is a 3x Nasdaq position with a rare exit. In a long uptrend that is the whole point and nothing gets in the way.",
        "example": "2012 to 2014: SPY +71.4%, TQQQ +442.6%, with the reconstruction in TQQQ on 95% of days."
      },
      {
        "regime": "Recovery off a crash low",
        "expected": "Strong",
        "why": "There is no re-entry condition to satisfy, because the strategy never left. It holds the rebound in full from the first day.",
        "example": "COVID recovery: TQQQ +270.4%, and the reconstruction held it on 96% of days."
      },
      {
        "regime": "Sharp overbought spike",
        "expected": "Strong",
        "why": "A 10-day RSI above 79 on TQQQ is the one test that moves money, and it reaches a fund that can move several hundred percent in weeks.",
        "example": "Across the 143 days the rules named UVXY it compounded +1,493.3%, on 3.8% of all capital deployed."
      },
      {
        "regime": "Bear market",
        "expected": "Poor",
        "why": "There is no defensive branch. Falling below the 200-day moving average moves the logic into a half of the tree that also holds TQQQ, so nothing changes.",
        "example": "2022 bear market: TQQQ -78.8%, with the reconstruction in TQQQ on 100% of days and its path matching TQQQ exactly."
      },
      {
        "regime": "Fast selloff from a calm reading",
        "expected": "Poor",
        "why": "The only exit requires an overbought RSI, which is the opposite of what a decline produces, so the strategy is fully invested in a 3x fund throughout.",
        "example": "Q4 2018 selloff: SPY -19.2%, TQQQ -57.5%, UVXY +143.9%, and the reconstruction held TQQQ on 100% of days."
      },
      {
        "regime": "Prolonged low-volatility drift",
        "expected": "Mixed",
        "why": "The RSI test fires more often in calm markets, and UVXY loses value structurally in them, so the hedge is most active exactly where it costs the most.",
        "example": "2017 low-volatility bull: TQQQ +112.9%, UVXY -93.2%, and the reconstruction was in UVXY on 12% of days, its highest share of any window."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. Where a window says the reconstruction matched TQQQ exactly, that is because the overbought test did not fire once inside it, so the modelled path and the fund's own price move are the same number. The reconstruction covers {backtest_days} trading days from 3 October 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "spy-energy-chips",
    "name": "SPY, Energy, Chips, Commodities",
    "symphony_url": "https://app.composer.trade/symphony/rtyBIBOKEY2cPSbJSQX8/details",
    "symphony_id": "rtyBIBOKEY2cPSbJSQX8",
    "annualized_rate_of_return": 0.6680771264987884,
    "max_drawdown": -0.6542447309371795,
    "cumulative_return": 1539.789295,
    "calmar_ratio": 1.0211425402567547,
    "sharpe_ratio": 1.125488363653148,
    "standard_deviation": 0.6282357455083141,
    "min": -0.26080428917966947,
    "mean": 0.0028058413539705077,
    "median": 0.0020595361842392634,
    "max": 0.3288889813892222,
    "trailing_one_month_return": -0.10195402546420285,
    "trailing_three_month_return": -0.3842072976495947,
    "trailing_one_year_return": -0.3718392335790508,
    "backtest_days": 3614,
    "description": "A two-component strategy combining a VIXM Black Swan Catcher (holding mid-term VIX when volatility has been persistently elevated) with a multi-sector momentum rotator that selects the best performer from a diversified pool spanning semiconductor leaders, broad market, energy, commodities, and clean energy.",
    "tags": [
      "rsi",
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This is a two-component strategy. A 'VIXM Black Swan Catcher' holds mid-term VIX futures when volatility has been persistently elevated, providing a crisis hedge, while a multi-sector momentum rotator selects the single best performer from a diversified pool spanning semiconductor leaders, the broad market, energy, commodities, and clean energy. The combination pairs a tail-risk hedge with a breadth-seeking momentum engine, so the strategy aims to rotate into whatever sector is leading while holding insurance for volatility spikes.",
      "Over roughly 14 years it returns {annualized_rate_of_return:0} annualized with a modest {sharpe_ratio} Sharpe, a {calmar_ratio} Calmar, and a deep {max_drawdown_abs:0} max drawdown. The weak Calmar signals the core issue: the sector-momentum sleeve still suffers large drawdowns, and the VIXM hedge, which bleeds during calm markets, drags on returns more than it protects in this configuration. The diversified sector universe is genuinely broad, but the metrics suggest the hedge-plus-rotation balance is not well tuned; it is a moderate strategy whose risk outweighs its return relative to the leveraged peers here."
    ],
    "how_it_works": [
      "SPY, Energy, Chips, Commodities (originally named with a black swan emoji '🦢' to signal its tail-risk awareness) runs two parallel components. The first is a 'Black Swan Catcher' that watches RSI(VIXM,40d) > 69. VIXM (ProShares VIX Mid-Term Futures ETF) tracks 4-7 month VIX futures rather than the 1-month futures tracked by VXX or the 2x daily version tracked by UVXY. Mid-term VIX moves more slowly and decays less aggressively from contango, making it a more sustainable fear hedge. A 40-day RSI of 69 in VIXM means volatility has been persistently elevated for over a month, this is not a daily spike signal but a sustained-fear detector.",
      "When the Black Swan Catcher is not triggered (RSI(VIXM,40d) <= 69), the entire portfolio falls to the second component: a momentum rotator across [SOXX, NVDA, AMD, SPY, DBC, XLE, ENPH]. This universe deliberately diversifies across uncorrelated sectors: SOXX (semiconductor ETF), NVDA and AMD (individual chip leaders), SPY (broad US equities), DBC (diversified commodity index), XLE (energy sector), and ENPH (Enphase Energy, solar/clean energy). The rotator selects the top performer by recent momentum, whichever asset has shown the strongest trend, and concentrates the full portfolio there. The strategy never holds multiple assets simultaneously in the rotation mode.",
      "The logic encodes a macro view: semiconductors and AI-adjacent companies (SOXX, NVDA, AMD), commodities and energy (DBC, XLE), and clean energy (ENPH) represent the three major secular growth themes of the 2010s-2020s. SPY serves as the benchmark safety net when no sector theme is outperforming. The Black Swan Catcher layer provides protection that the rotation cannot offer, when markets are in a sustained panic (not a single-day spike), VIXM will have persistently elevated RSI and the strategy parks there rather than chasing a collapsing sector. This differs from strategies that use instantaneous RSI(10d) spikes: the 40-day RSI of VIXM measures weeks of sustained fear, not a single day."
    ],
    "signals": [
      {
        "name": "VIXM RSI(40d) > 69 Black Swan Gate",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(40)"
        ],
        "description": "RSI(VIXM,40d) > 69 -> HOLD VIXM. Uses the ProShares VIX Mid-Term Futures ETF (not UVXY/VXX) and a 40-day window, producing a slow-burning signal that only triggers after weeks of sustained volatility elevation. Designed to capture multi-week panic periods rather than single-day spikes."
      },
      {
        "name": "Multi-Sector Momentum Rotator",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "MA return(90)"
        ],
        "description": "Default mode: Filter top-1 of [SOXX, NVDA, AMD, SPY, DBC, XLE, ENPH] by recent return. Spans semiconductors (SOXX, NVDA, AMD), broad market (SPY), commodities (DBC), energy (XLE), and clean energy (ENPH). No leveraged ETFs in the rotation pool, concentrates in the strongest non-leveraged asset."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "The rotation component is unleveraged. Its max drawdown comes not from 3x funds but from holding concentrated positions in volatile sectors through sector-specific crashes, and its Sharpe and Calmar are among the lowest in this library. That is what a large drawdown without leverage's upside looks like.",
      "backtest_limits": "Bounded by ENPH, the record begins around 2012, so the earlier history of ENPH and AMD is underrepresented and the 2008 financial crisis is absent.",
      "signal": "There is no SPY trend gate. The strategy can stay fully in semiconductor stocks through a bear market unless VIXM RSI triggers, and that requires sustained volatility elevation over 40 days rather than an immediate response to the market turning negative.",
      "hedge": "VIXM is the hedge leg. It carries moderate roll decay compared with UVXY and adds meaningful long-duration protection, which is the tradeoff it exists to make.",
      "concentration": "The rotation holds individual names including NVDA, AMD and ENPH. That is single-name risk inside volatile sectors, with no leverage to compensate for carrying it."
    },
    "tldr": {
      "thesis": "One test and one filter. If VIXM's 40-day RSI is above 69 the strategy holds VIXM, and otherwise it holds whichever of seven names had the best 90-day average return. The volatility test, the part the author named Black Swan Catcher, fired on 12 of {backtest_days} days in two episodes: the COVID crash of March 2020 and a single day in August 2024. Everything else in the record is the rotator, and the rotator is really a bet on three names. ENPH, NVDA and AMD took 86.5% of all capital deployed between them.",
      "works_well_in": [
        "Clear single-name leadership. The filter concentrates fully into one holding and stays with it while it leads. ENPH compounded +4,054.3% across the 1,202 days the rules named it and NVDA +1,030.7% across 1,055.",
        "Semiconductor uptrends. Through the 2023 AI bull the reconstruction held NVDA on 83% of days while NVDA rose 246.1%, and through 2024 it held NVDA on 82% while NVDA rose 178.9%.",
        "Energy and commodity leadership, which is what the non-technology half of the basket exists for. Through the 2022 bear market the reconstruction held ENPH on 49% of days and XLE on 47% while XLE rose 44.5% and SPY fell 24.5%.",
        "A genuine volatility shock, in the one case the catcher caught one. Across the COVID crash the reconstruction held VIXM on 48% of days while VIXM rose 97.7%."
      ],
      "struggles_in": [
        "Broad markets rising without a leader in this basket. Through the 2021 melt-up the reconstruction gained 19.8% against SPY's 30.5%, holding four different names across the window.",
        "Sharp declines that do not raise VIXM's 40-day RSI above 69, which is nearly all of them. In the Q4 2018 selloff the reconstruction held AMD on 98% of days while AMD fell 47.0%.",
        "Single-name collapses. The filter holds one stock with no stop and no position limit. Through the 2026 spring wobble it held ENPH on 100% of days while ENPH fell 27.4% and SPY rose 1.6%.",
        "Commodity exposure, which is the only losing leg in the strategy. DBC compounded -6.4% across the 59 days it was held."
      ]
    },
    "assumptions": {
      "market": [
        "**A 90-day average return predicts the next stretch.** This single reading decides 99.7% of days. There is no trend filter, no volatility check and no drawdown limit anywhere in the rotator.",
        "**A persistently elevated VIXM reading marks a crisis worth hiding from.** The threshold is a 40-day RSI above 69, which is a slow reading by design, so it is looking for sustained stress rather than a single bad day.",
        "**Mid-term VIX futures are a workable place to sit during that crisis.** VIXM decays structurally, so this only pays if the escape is brief and well timed.",
        "**These seven names cover the ground that matters.** The basket holds two chip designers, a chip index fund, the broad market, energy, commodities and a solar company. Nothing in the logic revises it, and it was chosen after the fact."
      ],
      "structural": [
        "**The Black Swan Catcher fired on 12 days in 14 years, in exactly two episodes.** Eleven of them are consecutive, 6 to 20 March 2020, and the twelfth is 5 August 2024. It did not fire in the 2022 bear market, the Q4 2018 selloff, the February 2018 volatility spike or the 2025 spring drawdown.",
        "**The rotator is three names wearing a diversified label.** ENPH is 34.0% of all capital deployed, NVDA 29.9% and AMD 22.6%. SPY, DBC and SOXX together account for 6.0%, so the broad market, the commodity fund and the chip index fund are close to decorative.",
        "**The largest holding in the strategy is a solar company.** ENPH is a microinverter manufacturer and the most volatile name in the basket, which is why a 90-day momentum ranking reaches it more often than anything else.",
        "**It is fully concentrated at all times.** It holds exactly one asset on 100% of days, with no cash branch, no bond branch and no partial position.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}. A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here, and a {calmar_ratio} Calmar ranks {rank_calmar}.",
        "**The simpler design beat the complicated one built on the same names.** Inside Nancy Pelosi's Chips rotates over these same seven unleveraged tickers across an identical {backtest_days} day window, and adds leveraged mean-reversion rungs on top. It returned 75.5% a year to this strategy's {annualized_rate_of_return}, but did so on a drawdown of -86.3% against {max_drawdown_abs}, so its Sharpe and Calmar are both lower.",
        "**Turnover is moderate**, at one allocation change every 13.3 trading days across individual stocks, and none of the figures on this page carries a commission, a spread or a slippage assumption.",
        "**The record covers {backtest_days} trading days from 8 August 2012**, bounded by the 90-day lookback on ENPH, the youngest name in the basket, which first traded in March 2012. The 2008 crisis is absent, and so is any period in which this particular seven-name basket was not the interesting one."
      ]
    },
    "regimes": [
      {
        "regime": "Clear single-name leadership",
        "expected": "Strong",
        "why": "A 90-day momentum ranking over a small fixed basket concentrates fully into whatever is running, which is the best case for this design.",
        "example": "2019 recovery: ENPH +431.1%, and the reconstruction held ENPH on 86% of days, ending the window up 330.1% against SPY's 31.1%."
      },
      {
        "regime": "Semiconductor uptrend",
        "expected": "Strong",
        "why": "Three of the seven names are chip exposure, so a semiconductor cycle is the one the basket can express most fully.",
        "example": "2023 AI bull: NVDA +246.1%, AMD +130.3%, and the reconstruction held NVDA on 83% of days, ending up 238.2%."
      },
      {
        "regime": "Energy or commodity leadership",
        "expected": "Strong",
        "why": "XLE and DBC are in the basket, so a market where energy leads and equities fall is one the rotation can rotate into.",
        "example": "2022 bear market: SPY -24.5%, XLE +44.5%, ENPH +34.5%. The reconstruction held ENPH on 49% of days and XLE on 47%, ending up 36.0%."
      },
      {
        "regime": "Sustained volatility shock",
        "expected": "Mixed",
        "why": "The catcher works when it fires, but it has fired in two episodes across the whole record, so there is very little evidence about it either way.",
        "example": "COVID crash: VIXM +97.7% and SPY -33.7%. The reconstruction held VIXM on 48% of days and ended the window up 32.5%."
      },
      {
        "regime": "Broad rally with no leader in the basket",
        "expected": "Poor",
        "why": "The filter always holds exactly one name, so a market where the index rises steadily but none of these seven dominates leaves it rotating into whatever just finished running.",
        "example": "2021 melt-up: SPY +30.5%, while the reconstruction gained 19.8% holding NVDA 40%, XLE 24%, ENPH 18% and AMD 16%."
      },
      {
        "regime": "Fast selloff below the volatility trigger",
        "expected": "Poor",
        "why": "A decline that does not push VIXM's 40-day RSI above 69 leaves the strategy fully invested in one high-beta stock, and the RSI is slow enough that most declines do not.",
        "example": "Q4 2018 selloff: AMD -47.0%, NVDA -56.0%, and the reconstruction held AMD on 98% of days, ending down 47.3% against SPY's 19.2%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that stock or fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those same holdings: it is a reading of the rules rather than a backtest, it carries no fees, no slippage and no rebalance timing, and it is quoted to rank the regime rather than as a return you could have earned. The allocation changes about once every 13.3 trading days, which is what makes that path meaningful enough to quote here. The reconstruction covers {backtest_days} trading days from 8 August 2012 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "simons-kmlm-switcher",
    "name": "Simon's KMLM Switcher (Original)",
    "symphony_url": "https://app.composer.trade/symphony/u5iBJE751BM5FKPRJvKf/details",
    "symphony_id": "u5iBJE751BM5FKPRJvKf",
    "annualized_rate_of_return": 4.824527077985744,
    "max_drawdown": -0.49234507781616665,
    "cumulative_return": 3803.755028,
    "calmar_ratio": 9.799076492011038,
    "sharpe_ratio": 2.5720926594152433,
    "standard_deviation": 0.815331553643857,
    "min": -0.3131905099417671,
    "mean": 0.008321858349670596,
    "median": 0.004691961956442503,
    "max": 0.38700982214405477,
    "trailing_one_month_return": -0.3281963048008121,
    "trailing_three_month_return": -0.24505952950679533,
    "trailing_one_year_return": 0.6948704034911466,
    "backtest_days": 1178,
    "description": "An aggressive three-layer RSI strategy by Simon: an 11-ticker overbought gate routes to UVXY whenever any market sector overheats; a sequential dip-buy cascade catches 3x ETF crashes at extreme oversold levels; and a KMLM momentum switch toggles between the two most oversold leveraged ETFs when tech leads or defensive SQQQ/TLT positions when managed futures momentum dominates.",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "managed-futures",
      "inverse-etfs",
      "vix-tiers",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Simon's KMLM Switcher is an aggressive three-layer RSI strategy. An 11-ticker overbought gate routes into UVXY whenever any tracked sector overheats; a sequential dip-buy cascade catches 3x ETF crashes at extreme oversold levels; and a KMLM momentum switch toggles between the two most oversold leveraged ETFs when tech leads, or defensive SQQQ/TLT when managed-futures momentum dominates. The layered design tries to do three jobs at once: hedge froth, buy capitulation, and pick the right regime between leveraged tech and managed-futures defense.",
      "Its backtested numbers are extraordinary ({annualized_rate_of_return:0} annualized, a {sharpe_ratio} Sharpe, and a {calmar_ratio} Calmar against a {max_drawdown_abs:0} max drawdown) but the central caveat is the 4-year ({backtest_days}-day) backtest. Like the related KMLM Switcher, those ratios lean heavily on the 2021 to 2024 window, where managed-futures diversification and sharp dip-buys looked exceptional; such returns are not a reasonable forward expectation. The strategy is a sophisticated, all-weather-style design, but its short, period-specific test means the spectacular metrics should be discounted far more than those of the 14-year-tested strategies."
    ],
    "how_it_works": [
      "The outermost layer checks RSI(10) on 11 market tickers in sequence: QQQE (equal-weight Nasdaq), VTV (value), VOX (communications), TECL (3x tech ETF), VOOG (S&P 500 growth), VOOV (S&P 500 value), XLP (consumer staples), TQQQ (3x QQQ), XLY (consumer discretionary), FAS (3x financials), and SPY. Thresholds range from 75 (XLP) to 80 (XLY, FAS, SPY), with most set at 79. If any single ticker crosses its threshold, 100% of the portfolio rotates to UVXY (a leveraged long VIX-futures ETF). The strategy treats any overbought sector as a systemic early warning, one hot ticker is enough to go defensive. This makes Simon's KMLM Switcher unusual: most strategies rely on 1-2 overbought signals, while this strategy checks 11 in parallel, dramatically increasing the frequency of UVXY rotations.",
      "When none of the 11 overbought conditions fire, the strategy cascades through four dip-buy checks on leveraged ETFs: TQQQ RSI(10) < 30 buys TECL (3x tech), SOXL RSI(10) < 30 buys SOXL, SPXL RSI(10) < 30 buys SPXL, and LABU RSI(10) < 25 buys LABU. These are strict oversold thresholds designed to catch 3x ETF capitulation events, moments when a leveraged instrument has fallen so sharply that RSI reaches extreme lows. Note the first branch reads TQQQ's oversold signal but expresses the trade through TECL rather than TQQQ itself; the remaining three buy the same ETF they measure. Each condition is checked in order; the first one that triggers takes 100% of the portfolio. The LABU threshold of 25 is tighter than the others, reflecting biotech's extreme volatility. This layer only activates in specific crash conditions, when a leveraged ETF is genuinely at panic-sell levels, and not during ordinary pullbacks.",
      "If neither the overbought layer nor the dip-buy layer fires, the strategy's core logic activates: comparing RSI(10) of XLK (iShares US Technology ETF) versus RSI(10) of KMLM (KFA Mount Lucas Managed Futures Index Strategy ETF). When XLK's RSI exceeds KMLM's, tech showing stronger short-term momentum than managed futures, the strategy selects the bottom two performers by RSI(10) from the trio {TECL, SOXL, SVIX (-1x Short VIX Futures)}, equal-weighting them. This is a mean-reversion bet in the most beaten-up leveraged assets during a tech-momentum environment. When KMLM's RSI exceeds XLK's, managed futures outperforming tech, typically a risk-off or trending market signal, the portfolio rotates entirely to whichever of SQQQ (3x inverse QQQ) or TLT (20+ year treasuries) has the higher RSI(10), placing the full portfolio in a defensive or bearish position."
    ],
    "signals": [
      {
        "name": "11-Ticker RSI Overbought Gate",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "RSI(10) above 75-80 on any of 11 tickers (QQQE, VTV, VOX, TECL, VOOG, VOOV, XLP, TQQQ, XLY, FAS, SPY) routes 100% to UVXY. The widest overbought screen in this library, any single trigger is sufficient to go defensive regardless of other market conditions."
      },
      {
        "name": "4-ETF Dip-Buy Cascade",
        "tag": "leveraged-etfs",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Sequential RSI(10) < 30 checks on TQQQ, SOXL, and SPXL; RSI(10) < 25 on LABU. Catches extreme 3x ETF capitulation events in tech, semiconductors, broad market, and biotech, each independently checked in order of priority. The TQQQ trigger buys TECL; the other three buy the ETF they measure."
      },
      {
        "name": "XLK vs. KMLM Momentum Switch",
        "tag": "managed-futures",
        "type": "Trend",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Core signal: XLK RSI(10) > KMLM RSI(10) -> bottom-2 by RSI from {TECL, SOXL, SVIX} (equal weight). KMLM RSI(10) > XLK RSI(10) -> top-1 by RSI from {SQQQ, TLT}. Uses managed futures momentum as a macro regime detector, when futures outperform tech, the strategy pivots to defensive positions."
      },
      {
        "name": "SVIX Volatility Premium Position",
        "tag": "vix-tiers",
        "type": "Composition",
        "indicator": [],
        "description": "SVIX (-1x Short VIX Futures ETF) enters the candidate pool alongside TECL and SOXL when XLK leads KMLM. In calm contango environments SVIX collects VIX roll yield; its negative RSI during volatility spikes makes it a frequent bottom-2 selection, adding a volatility-selling dimension to the leveraged-long rotation."
      },
      {
        "name": "SQQQ Defensive Inversion",
        "tag": "inverse-etfs",
        "type": "Selection",
        "indicator": [
          "RSI(10)"
        ],
        "description": "When KMLM momentum dominates XLK, SQQQ (3x inverse QQQ) is the aggressive defensive option, selected over TLT when SQQQ's RSI(10) is higher. Positions the strategy to profit from Nasdaq decline during managed-futures-dominant regimes."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "Constant rotation between UVXY hedges, 3x dip-buys and momentum-switched leveraged positions across SOXL, SPXL, TECL and LABU, with SQQQ inverse.",
      "backtest_limits": "Roughly 4.3 years from 2022, bounded by SVIX. Its Calmar is the {highest_calmar} in this library, its Sharpe the {highest_sharpe} and its annualised return the {highest_return}, and all of those figures come from a single window covering the 2022 bear and the 2023 to 2025 bull run, a period that may have been unusually favourable for this style of RSI switching. Interpret with significant caution; a longer out-of-sample record is essential before taking these metrics at face value.",
      "signal": "The 11-ticker UVXY overbought layer appears to provide meaningful downside protection during sharp sell-offs, which is why the max drawdown is moderate given how high the volatility is. Whether that layer generalises beyond the window that produced it is exactly what the short record cannot tell you.",
      "hedge": "UVXY, SQQQ, SVIX and TLT are all reachable. SVIX is short volatility, so it sits on the opposite side of the trade from UVXY and is not a hedge despite appearing in the same universe.",
      "concentration": "Eight instruments, and the leveraged legs are all US growth, semiconductors or biotech."
    },
    "author_note": "'Single pops' in the full symphony name refers to the sequential single-ticker overbought detection: each RSI check fires independently on a single ticker, unlike strategies that require multiple conditions simultaneously. KMLM (KFA Mount Lucas Managed Futures Index Strategy ETF) serves as the macro regime detector, when managed futures momentum outpaces tech, the strategy pivots to defensive or bearish positions.",
    "tldr": {
      "thesis": "Three layers stacked in one 58-line ladder. Eleven overbought tests come first, on eleven different indexes and sectors, and every one of them leads to the same holding: UVXY. Below them sit four oversold rungs that buy a specific 3x fund when it is beaten down. What is left, 81% of the record, reaches a switch that compares tech momentum against managed futures momentum and goes either to the two most oversold leveraged longs or to SQQQ and TLT. The number that should be read first is not the {annualized_rate_of_return} return. It is the {backtest_days} day record, which begins on 12 April 2022, one day before the backtest date written into the strategy's own title.",
      "works_well_in": [
        "Semiconductor and tech uptrends reached through the switch. SOXL compounded +12,316.6% across the 440 days the rules named it and TECL +3,118.8% across 375, and together they take 40.0% of all capital deployed.",
        "Falling markets, which it can be short in. SQQQ is the single largest position in the strategy at 23.1% of capital and compounded +349.8% across 254 days. Through the 2022 bear market the reconstruction held SQQQ on 52% of days while SQQQ rose 120.7%.",
        "Volatility spikes, in the eleven-rung sense. UVXY was held on 134 days, 12.2% of capital, and compounded +245.8% across them.",
        "Calm markets where short volatility pays. SVIX was held on 309 days and compounded +420.5%. Through the 2023 AI bull the reconstruction held it on 15% of days while SVIX rose 155.6%."
      ],
      "struggles_in": [
        "Any market that does not resemble April 2022 onward, because there is no other market in the record. The strategy was fitted from a stated start date and the record begins there, so nothing here is out of sample.",
        "Bonds as a defensive holding. TLT is the only losing leg in the strategy, at -1.5% across 100 days held, and it is one of only two places the logic can go when tech momentum fails.",
        "Sideways leveraged markets where every holding drifts down. Across 2024 SOXL fell 1.8%, SVIX 32.9% and SQQQ 52.2%, while the reconstruction spread its days across those three and TECL in near-equal shares.",
        "Anything that punishes turnover. The allocation changes on 399 of {backtest_days} days, about once every 2.8 trading days, entirely in 3x and inverse funds."
      ]
    },
    "assumptions": {
      "market": [
        "**An extreme 10-day RSI anywhere marks a top everywhere.** The eleven overbought rungs read QQQE, VTV, VOX, TECL, VOOG, VOOV, XLP, TQQQ, XLY, FAS and SPY. Ten of those eleven are things the strategy cannot hold, so the design assumes an overbought reading in one corner of the market is a reason to buy volatility across all of it.",
        "**An extreme oversold reading in a 3x fund is a buy.** The four pop rungs check TQQQ, SOXL, SPXL and LABU below 30 or 25, and buy the leveraged fund itself. This is mean reversion applied to the most volatile instruments available.",
        "**Tech momentum against managed futures momentum identifies the regime.** The switch compares a 10-day RSI on XLK against one on KMLM, and it decided 533 days, more than any other test in the tree.",
        "**When tech is not leading, the right response is to be short or in bonds.** The else side picks the higher-RSI of SQQQ and TLT, so the alternative to being long is a directional short position rather than cash."
      ],
      "structural": [
        "**The whole record is the fitting window.** The symphony's own title reads BT 4/13/22 = A.R. 466% / D.D. 22%, and the {backtest_days} day record begins on 12 April 2022. Every figure on this page describes the period the strategy was tuned on. There is no out-of-sample evidence of any kind.",
        "**The advertised backtest no longer matches the live record.** The title claims an annual 466% at a 22% drawdown. The live metrics report {annualized_rate_of_return} at {max_drawdown_abs}, so the drawdown is ten points deeper than the number in the name.",
        "**Eleven tests, one outcome.** All eleven overbought rungs hold UVXY. One of them, the VOOG rung, never decided a single day, because every day it was true had already been caught by a rung above it. The eleven together decided 134 days, and the most productive of them is the XLP rung at 40 days, a consumer staples signal with the lowest threshold in the ladder.",
        "**The strategy is named after a fund it never holds.** KMLM is a managed futures fund and appears only inside the comparison that names the strategy. Twelve tickers in this tree are signal-only against eight it can hold.",
        "**A {calmar_ratio} Calmar ranks {rank_calmar} and a {sharpe_ratio} Sharpe ranks {rank_sharpe} among the {library_count} strategies in this library.** On a 4.4 year record that is entirely in-sample, those are the numbers to be most careful with, not least so.",
        "**Every holdable asset is a leveraged or inverse fund.** Four 3x longs, one 3x short, one inverse volatility fund, one long volatility fund, and TLT. There is no cash branch and no unlevered equity anywhere.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown of the {library_count} here**, but it sits on {standard_deviation} annualized volatility, the {highest_volatility} here, and the worst single day in the record was {worst_day}.",
        "**Turnover is among the highest in this library**, at one allocation change every 2.8 trading days across 3x and inverse funds. It holds two positions on 533 days and one on 565. None of the figures on this page carries a commission, a spread or a slippage assumption."
      ]
    },
    "regimes": [
      {
        "regime": "Tech and semiconductor uptrend",
        "expected": "Strong",
        "why": "The switch sends the logic to the two most oversold of TECL, SOXL and SVIX, which is a leveraged long position taken on a pullback inside an uptrend.",
        "example": "2023 AI bull: SOXL +237.8%, TECL +211.9%, SVIX +155.6%. The reconstruction held SOXL on 26% of days, TECL on 18% and SVIX on 15%."
      },
      {
        "regime": "Sustained decline",
        "expected": "Strong",
        "why": "When tech momentum falls behind managed futures the logic can hold SQQQ outright, so a falling market is a market it is positioned for rather than one it hides from.",
        "example": "From 12 April 2022 through the rest of that bear market: SQQQ +120.7%, SOXL -89.8%, TECL -77.5%. The reconstruction held SQQQ on 52% of days."
      },
      {
        "regime": "Volatility spike",
        "expected": "Strong",
        "why": "Eleven separate overbought rungs all reach UVXY, so there are many ways into the long volatility position and it takes only one of them to fire.",
        "example": "Across the 134 days the eleven rungs named UVXY it compounded +245.8%, on 12.2% of all capital deployed."
      },
      {
        "regime": "Calm market after a shock",
        "expected": "Strong",
        "why": "SVIX is one of the three funds the switch can reach on the long side, and a falling volatility term structure is the one condition it needs.",
        "example": "2025 rebound: SVIX +19.4%, SOXL +97.3%, UVXY -42.5%. The reconstruction held SVIX on 43% of days and SOXL on 35%."
      },
      {
        "regime": "Sideways leveraged market",
        "expected": "Mixed",
        "why": "In a year where the long funds, the short fund and the volatility fund all drift lower, the result depends entirely on the daily switching rather than on the holdings, and holdings shares cannot show whether that switching worked.",
        "example": "2024: SOXL -1.8%, SVIX -32.9%, SQQQ -52.2%, TECL +47.5%, with the reconstruction spread across all four in near-equal shares."
      },
      {
        "regime": "A market unlike April 2022 onward",
        "expected": "Unknown",
        "why": "The record and the fitting window are the same {backtest_days} days. Sixteen conditions with hand-chosen thresholds have never been tested against a market the author did not already have in front of them.",
        "example": "The record begins 12 April 2022, one day before the backtest date written into the strategy's own title."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which funds the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. No reconstructed return is quoted on this page. The allocation changes about once every 2.8 trading days entirely in 3x and inverse funds, and a costless model of that path would say more about the absence of costs than about the strategy, so the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 12 April 2022 to 27 August 2026, matching the backtest window on record. Windows earlier than that date are outside the record and are not used here."
  },
  {
    "slug": "bnd-vs-sphb",
    "name": "10d BND vs. 10d SPHB (Original)",
    "symphony_url": "https://app.composer.trade/symphony/0HCtnEKGw1PRt8Om77a3/details",
    "symphony_id": "0HCtnEKGw1PRt8Om77a3",
    "annualized_rate_of_return": 0.8850781231594389,
    "max_drawdown": -0.7399246548736588,
    "cumulative_return": 14839.830966999998,
    "calmar_ratio": 1.1961733094440068,
    "sharpe_ratio": 1.2669578023722148,
    "standard_deviation": 0.6852395960441147,
    "min": -0.38707258548643864,
    "mean": 0.0034451176694542686,
    "median": 0.0,
    "max": 0.5462991005746929,
    "trailing_one_month_return": 0.24564404606870038,
    "trailing_three_month_return": -0.4331154418242692,
    "trailing_one_year_return": 0.6319449472380969,
    "backtest_days": 3817,
    "description": "A contrarian semiconductor strategy that uses the relative 10-day RSI of BND (total bond market) versus SPHB (high-beta stocks) as a regime signal, buying SOXL when bonds show stronger momentum than high-beta equities and holding cash (SHV) when high-beta stocks lead, with UVXY RSI tiers providing additional nuance within the bond-leading regime.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "mean-reversion",
      "vix-tiers"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "This strategy is built on a counterintuitive premise: when bonds (BND) are outperforming high-beta equities (SPHB) on a 10-day RSI basis, the strategy buys SOXL (3x semiconductors), the riskiest holding in this library. The logic inverts conventional risk-on thinking. BND momentum exceeding SPHB momentum signals a short-term risk-off sentiment extreme, which the strategy reads as a setup for a sharp reversal in speculative assets. The position is binary: fully in SOXL or fully in SHV (cash), with UVXY RSI tiers providing a separate volatility-based crash guard that can redirect to cash or SOXL depending on implied volatility conditions.",
      "Over approximately 14.7 years, the strategy posts {annualized_rate_of_return} annualized returns with a {max_drawdown_abs:0} max drawdown, one of the deepest in this library. The backtest begins around May 2011 when SPHB launched, so it excludes both the 2008 financial crisis and the dot-com bust, two periods that would almost certainly produce larger drawdowns. The 100x+ returns are compelling but the {max_drawdown_abs:0} drawdown and the extreme SOXL concentration are the defining risk characteristics. This suits only investors who can accept losing most of their portfolio value mid-cycle while trusting that a relative RSI signal between bonds and high-beta stocks is a durable edge in semiconductors."
    ],
    "how_it_works": [
      "The strategy's central signal compares the 10-day RSI of BND (Vanguard Total Bond Market ETF) versus SPHB (Invesco S&P 500 High Beta ETF), two proxies at opposite ends of the risk spectrum. When BND's 10-day RSI exceeds SPHB's, the strategy interprets this as a short-term risk-off signal and takes its most aggressive position: holding SOXL (3x leveraged semiconductors). The rationale is mean-reversion. Defensive assets outperforming aggressive ones on a 10-day basis often signals a temporary sentiment extreme, and the leveraged semiconductor position profits from the eventual rotation back to risk-on. The inverse also holds: when SPHB RSI exceeds BND RSI (risk-on environment), the strategy defaults to SHV (near cash), treating high-beta outperformance as a sign the rally may be overextended.",
      "Within the bond-leading regime (BND RSI > SPHB RSI), two sequential conditions refine the default SOXL position. First, if SOXX RSI(10) exceeds 80 (semiconductors overbought despite broad defensiveness), the strategy rotates to SHV to avoid a blow-off top entry. Second, if SOXX is not overbought, the strategy checks UVXY RSI(10) as a volatility gauge. A reading above 84 (extreme panic) triggers an unconditional SOXL buy. Between 74 and 84 (elevated volatility), SOXL is only bought if its own RSI(10) is below 30 (doubly confirmed oversold); otherwise the strategy holds SHV. If UVXY RSI is below 74 (calm market), the strategy simply holds SOXL as the default bond-leading position with no fear signal required.",
      "The risk-on branch (SPHB RSI > BND RSI) is simpler: the only exception to holding SHV is if SOXL RSI(10) falls below 30, which overrides the risk-on signal with a dip-buy. Outside that extreme, the strategy sits in cash when the market is broadly bullish and risk-seeking. This design, holding SOXL when the market is defensive and holding cash when the market is euphoric, makes 10d BND vs. 10d SPHB a high-patience, high-conviction contrarian strategy. SPHB launched in May 2011, which anchors the backtest start date and prevents testing through the 2008 financial crisis or the dot-com bust."
    ],
    "signals": [
      {
        "name": "BND vs. SPHB Relative RSI(10)",
        "tag": "mean-reversion",
        "type": "Trend",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Primary regime signal: BND RSI(10) > SPHB RSI(10) (bonds outperforming high-beta) defaults to SOXL (contrarian long). SPHB RSI(10) > BND RSI(10) (risk-on) defaults to SHV (cash). Inverts the conventional risk-on/risk-off response: aggressive when the market is defensive, defensive when the market is aggressive."
      },
      {
        "name": "UVXY RSI Tiers (74 and 84)",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Within the bond-leading regime: UVXY RSI(10) above 84 (extreme panic) buys SOXL unconditionally. Between 74 and 84 (elevated) buys SOXL only if SOXL RSI(10) is below 30, else holds SHV. Below 74 (calm) holds SOXL by default. Two-tier VIX filter calibrates the contrarian long trade by volatility severity."
      },
      {
        "name": "SOXX RSI(10) > 80 Overbought Guard",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "In the bond-leading regime: if SOXX (semiconductor sector ETF) RSI(10) exceeds 80, exit to SHV regardless of other signals. Prevents buying SOXL into a semiconductor blow-off top even when the broader market is rotating defensively."
      },
      {
        "name": "SOXL RSI(10) < 30 Dip-Buy Override",
        "tag": "leveraged-etfs",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Applied in both regimes: SOXL RSI(10) below 30 triggers a SOXL dip-buy even in the risk-on branch (which normally defaults to SHV). Catches extreme semiconductor capitulation events that override the conservative risk-on default."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "The strategy concentrates exclusively in SOXL or SHV with no middle-ground position. SOXL alone can lose 80 to 90 percent during a semiconductor bear market, which is what produces a max drawdown among the highest in this library.",
      "backtest_limits": "Bounded by SOXL, the record runs from roughly 2011 and covers the 2020 COVID crash, the 2022 tech bear when SOXL fell over 90 percent, and the 2023 to 2025 AI bull run. It does not cover 2008. Its Calmar and Sharpe are respectable given the drawdown severity.",
      "signal": "The signal reads BND against SPHB over 10 days, so a bond fund and a high-beta equity index decide a position in leveraged semiconductors. The instruments being measured are not the instruments being traded.",
      "concentration": "Two instruments. All of the risk sits in one 3x sector fund and the only alternative is cash.",
      "suitability": "Requires exceptional risk tolerance and very long holding periods to survive inevitable periods of severe loss."
    },
    "author_note": "The median daily return was not available from the Composer API for this symphony and is displayed as 0.00%. SPHB (Invesco S&P 500 High Beta ETF) launched in May 2011, which is why the backtest cannot extend to the 2008 financial crisis or the dot-com bust despite both BND and SOXL having longer histories.",
    "tldr": {
      "thesis": "Neither fund in the name is ever held. BND and SPHB are read as signals, and the strategy owns exactly two things: SOXL, a 3x semiconductor fund, and SHV, a Treasury bill fund that stands in for cash. The gate is deliberately contrarian, and it is worth reading twice. When bonds have stronger 10-day momentum than high-beta stocks, which is the risk-off reading, the strategy buys 3x semiconductors. When high-beta stocks lead, it sits in cash. It was in cash on 54.8% of {backtest_days} days.",
      "works_well_in": [
        "Falling markets where high-beta leadership has already broken. Through the 2022 bear market the reconstruction sat in SHV on 67% of days while SOXL fell 89.8% and SPY fell 24.5%.",
        "Semiconductor recoveries taken from a contrarian entry. SOXL compounded a very large gain across the 1,689 days the rules named it, and through the COVID recovery the reconstruction held it on 69% of days while SOXL rose 185.1%.",
        "Long semiconductor uptrends, even at partial participation. Across 2012 to 2014 the reconstruction held SOXL on 44% of days while SOXL rose 401.1%, and through the 2019 recovery it held it on 53% while SOXL rose 223.3%.",
        "Periods when being out is the whole job. SHV is 54.8% of all capital deployed, so more than half of this strategy's life is spent holding Treasury bills, and the record credits it with the drawdowns it avoided."
      ],
      "struggles_in": [
        "Whipsaw, which is the defining problem here. The gate crossed 596 times across {backtest_days} days, about once every six trading days, and 187 of the 299 stretches on the bond-leading side lasted five days or fewer.",
        "Declines where bond momentum leads all the way down, because that is the signal to be long 3x semiconductors. Through the 2025 spring drawdown the reconstruction held SOXL on 85% of days while SOXL fell 73.7%.",
        "Sharp selloffs generally. In the Q4 2018 selloff it held SOXL on 78% of days while SOXL fell 57.0%.",
        "Sustained rallies led by high-beta stocks, which put the strategy in cash for the duration. Through the 2021 melt-up it sat in SHV on 63% of days while SOXL rose 121.9%."
      ]
    },
    "assumptions": {
      "market": [
        "**Relative 10-day momentum between bonds and high-beta stocks identifies the regime.** This comparison decided 1,699 of {backtest_days} days directly and gates every other test in the tree.",
        "**The right response to that signal is the opposite of the obvious one.** Bonds outrunning high-beta stocks is normally read as risk-off, and this strategy reads it as the moment to hold a 3x semiconductor fund. The design is a bet that the reading marks a washout rather than the start of a decline.",
        "**Semiconductors are the right thing to be contrarian in.** There is no other risky holding anywhere in the tree. The signal is about the broad market and bonds; the expression is entirely in one sector, at 3x leverage.",
        "**An extreme volatility reading means capitulation, and a moderate one means danger.** A 10-day RSI on UVXY above 84 buys SOXL, while a reading between 74 and 84 goes to cash unless SOXL is itself oversold. The tiers are ordered so that more fear means more risk taken."
      ],
      "structural": [
        "**The two funds in the name are never held.** BND and SPHB are signal-only, alongside SOXX and UVXY. Four tickers feed the logic and two are holdable.",
        "**It is a binary switch with nothing in between.** SOXL or SHV, one position on 100% of days. There is no partial allocation, no second risky asset and no hedge.",
        "**The gate whipsaws badly.** 596 crossings in {backtest_days} days, a median stretch of three days on the bond-leading side, and 187 of 299 such stretches lasting five days or fewer. Every one of those is a full switch between a 3x fund and Treasury bills.",
        "**Three of the five tests barely matter.** The SOXX overbought rung decided 7 days, the two identical SOXL oversold rungs decided 36 between them, and the upper UVXY tier decided 13. The bond-versus-high-beta comparison decided 1,699 days on its own.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}. A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} and a {calmar_ratio} Calmar ranks {rank_calmar}.",
        "**Half the record is spent earning a cash return.** SHV compounded +13.6% across the 2,047 days it was held, which is roughly what Treasury bills paid over that stretch. The other half carries all of the risk and all of the return.",
        "**Turnover is meaningful for a two-asset strategy**, at one allocation change every 5.9 trading days, each one a full move between a 3x leveraged fund and a bill fund. None of the figures on this page carries a commission, a spread or a slippage assumption.",
        "**The record covers {backtest_days} trading days from 17 October 2011**, bounded by UVXY, which first traded on 4 October 2011, plus the 10-day lookback its RSI test needs. The 2008 crisis is absent, and so is the 2000 semiconductor collapse."
      ]
    },
    "regimes": [
      {
        "regime": "Decline after high-beta leadership breaks",
        "expected": "Strong",
        "why": "Once high-beta stocks stop leading, the gate flips to the side that holds cash, so the strategy is out of the way for the part of the decline that follows.",
        "example": "2022 bear market: SPY -24.5%, SOXL -89.8%. The reconstruction sat in SHV on 67% of days."
      },
      {
        "regime": "Semiconductor recovery",
        "expected": "Strong",
        "why": "The contrarian gate tends to be on the SOXL side coming out of a washout, and SOXL is the only risky thing it can own.",
        "example": "COVID recovery: SOXL +185.1%, and the reconstruction held it on 69% of days."
      },
      {
        "regime": "Capitulation spike",
        "expected": "Unknown",
        "why": "A 10-day RSI on UVXY above 84 goes straight into SOXL, so the most extreme fear reading in the tree is the one that takes the most risk. It fired on 13 days in {backtest_days}, which is far too few to judge.",
        "example": "That rung was true on 15 of {backtest_days} days and decided 13 of them. The tier below it, a UVXY reading between 74 and 84, goes to cash instead unless SOXL is itself oversold."
      },
      {
        "regime": "High-beta led rally",
        "expected": "Poor",
        "why": "When high-beta stocks lead, the gate holds cash, so the strategy sits out exactly the rallies its own risky asset would benefit from most.",
        "example": "2021 melt-up: SOXL +121.9%, and the reconstruction sat in SHV on 63% of days."
      },
      {
        "regime": "Decline led by bond strength",
        "expected": "Poor",
        "why": "Bonds outrunning high-beta stocks is the signal to be long a 3x semiconductor fund, and a decline in which that stays true holds the position all the way down.",
        "example": "2025 spring drawdown: SOXL -73.7%, and the reconstruction held SOXL on 85% of days."
      },
      {
        "regime": "Choppy market with no clear leadership",
        "expected": "Poor",
        "why": "The gate crosses about once every six trading days and each crossing is a complete switch between a 3x fund and Treasury bills, so an indecisive market maximises the number of round trips.",
        "example": "Across the record the gate crossed 596 times, with a median stretch of three days on the bond-leading side."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which of the two funds the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. No reconstructed return is quoted on this page. Every allocation change here is a full switch between a 3x leveraged fund and a Treasury bill fund, and one happens about every 5.9 trading days, so a costless model of that path would flatter it substantially. The regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 17 October 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "dip-buying-tech",
    "name": "Dip Buying Tech",
    "symphony_url": "https://app.composer.trade/symphony/98cACZSS00eDg8Kv5BBV/details",
    "symphony_id": "98cACZSS00eDg8Kv5BBV",
    "annualized_rate_of_return": 0.13759493057964356,
    "max_drawdown": -0.26338157971171494,
    "cumulative_return": 34.580605,
    "calmar_ratio": 0.5224166805068466,
    "sharpe_ratio": 0.8020714547805539,
    "standard_deviation": 0.18104245109803563,
    "min": -0.09488489554158941,
    "mean": 0.0005762261195604711,
    "median": 0.0006789694322413276,
    "max": 0.15981248033095286,
    "trailing_one_month_return": -0.03678177641600011,
    "trailing_three_month_return": -0.017843015668643214,
    "trailing_one_year_return": 0.1030394979699365,
    "backtest_days": 6981,
    "description": "A three-branch SPY 200-day MA strategy that holds SPY in bull markets, defaults to XLP (consumer staples) when the market is in a downtrend, and dip-buys XLK (technology ETF) during bear markets when QQQ's 10-day RSI falls below 30, backtested from April 1999 through the dot-com crash as an educational baseline.",
    "tags": [
      "rsi",
      "200d-ma",
      "mean-reversion"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Dip Buying Tech is explicitly designed as a backtesting study and educational baseline, not a live portfolio strategy. The author built it to test whether a simple two-signal decision tree (a 200-day moving average trend gate plus a single oversold trigger) could survive the dot-com crash, which the 27.2-year backtest window starting April 1999 directly validates. The logic is three branches: hold SPY in bull markets, retreat to XLP consumer staples as the defensive base in bear markets, and dip-buy XLK technology when QQQ's 10-day RSI falls below 30. No leverage, no exotic tickers, nothing hidden.",
      "The {annualized_rate_of_return} annualized return is modest but represents 27-plus years of live-through-it performance including two major crashes and a rate shock, all with a {max_drawdown_abs} max drawdown. Its value is conceptual: it demonstrates that even the simplest possible regime-plus-oversold structure can outperform passive SPY over the long run without leverage. The strategy is intentionally simple enough to explain in one sentence, making it the clearest possible baseline for understanding how more complex strategies in this library build on the same two-signal foundation."
    ],
    "how_it_works": [
      "Dip Buying Tech is one of the simplest strategies in this library: a three-leaf decision tree with a single trend gate and one dip-buy signal. In bull mode, when SPY's current price is above its 200-day simple moving average, the strategy holds SPY outright with 100% allocation. No overbought guards, no leveraged ETFs, no momentum filters. The full Composer name makes the educational intent explicit: 'Dip Buying Tech Below 10d RSI of 30 using XLP as the cash position and XLK as the tech ETF to backtest through the dot com crash.' The strategy was designed as a transparent baseline to test whether adding a single tech dip-buy signal to a SPY 200d MA framework meaningfully improves returns over a 27-year window that includes two catastrophic bear markets.",
      "When SPY crosses below its 200-day moving average, the strategy enters bear mode and shifts to XLP (Consumer Staples Select Sector SPDR Fund) as its default holding. Consumer staples companies generate steady revenues across economic cycles, making XLP one of the most reliable defensive sector rotations. The strategy uses XLP rather than cash or bonds because the 1999 backtest start date predates many bond ETFs, and because XLP provides equity-like returns during mild bear markets while limiting catastrophic losses during severe ones. XLP is essentially the strategy's low-volatility parking position between dip-buy entries.",
      "The one active signal in bear mode is a QQQ RSI dip-buy: when QQQ's 10-day RSI falls below 30, the strategy rotates from XLP to XLK (Technology Select Sector SPDR Fund). A QQQ RSI(10) below 30 requires a sustained sharp decline in the Nasdaq 100, not a single bad day. During bear markets, tech often leads the decline; when RSI hits extreme oversold levels, the strategy bets on a mean-reversion bounce and positions in the unleveraged XLK. The use of XLK over TQQQ or TECL keeps the risk profile conservative even at the dip-buy entry. When QQQ RSI recovers above 30, the strategy returns to XLP until SPY reclaims its 200d moving average."
    ],
    "signals": [
      {
        "name": "SPY 200-Day MA Trend Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Primary regime filter: SPY current price vs. SMA(200). Above 200d MA = bull mode (hold SPY). Below = bear mode (XLP default with QQQ RSI override). The most common trend gate in this library, here used in its simplest possible form."
      },
      {
        "name": "QQQ RSI(10) < 30 Tech Dip-Buy",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Bear mode only: QQQ 10-day RSI below 30 triggers a rotation from XLP to XLK (1x technology ETF). Catches tech capitulation in bear markets as a contrarian entry. Uses unleveraged XLK rather than TQQQ or TECL, appropriate for a conservative educational baseline and the 1999 start date."
      },
      {
        "name": "XLP Defensive Default",
        "tag": "mean-reversion",
        "type": "Composition",
        "indicator": [],
        "description": "When SPY is below its 200d MA and QQQ is not oversold, the strategy holds XLP (consumer staples). Defensive rotation away from growth exposure during downtrends, used as the safety parking position between dip-buy entries."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "backtest_limits": "At 27 years from 1999 this is one of the two longest records in this library and one of the few that contains the dot-com crash and the 2008 financial crisis as well as the 2020 COVID crash and the 2022 tech bear. Both early crises are visible in the drawdown: even XLP's defensive positioning could not prevent meaningful losses.",
      "signal": "A single RSI dip-buy signal on top of a SPY 200-day framework. Its Calmar and Sharpe are both below 1.0, so the returns have not repaid the drawdown, and the strategy's value is as a clean benchmark for measuring what that one signal actually adds.",
      "concentration": "Three instruments, one of them a broad market index. Concentration is not the risk here.",
      "suitability": "Conservative relative to the rest of this library, with modest returns for a strategy that is always invested and never leveraged. Its value is educational rather than competitive."
    },
    "author_note": "The full Composer name: 'Dip Buying Tech Below 10d RSI of 30 using XLP as the \"cash\" position and XLK as the \"tech\" etf to backtest through the dot com crash. Backtest to April 26th 1999.' The author explicitly positions this as a backtesting study and validation tool rather than a live strategy recommendation.",
    "tldr": {
      "thesis": "One of the plainest strategies in this library, with the {longest_record} record here. Two tests, three unlevered ETFs, no leverage anywhere. If SPY is above its 200-day moving average it holds SPY, and that covers 84.9% of days. If not, it holds XLP, consumer staples, unless QQQ's 10-day RSI has fallen below 30, in which case it buys XLK. The dip buy the strategy is named for is the smallest part of it: XLK is 1.8% of all capital deployed. Its {annualized_rate_of_return} return is the {lowest_return} of the {library_count} strategies here, and its {max_drawdown_abs} drawdown is the {shallowest_drawdown}.",
      "works_well_in": [
        "Bear markets, which is what it is actually built for. Through the 2022 bear market the reconstruction lost 8.9% against SPY's 24.5%, sitting in XLP on 68% of days.",
        "Fast crashes, where the moving average gets it out. Across the COVID crash the reconstruction lost 22.3% against SPY's 33.7%, and across the 2011 downgrade selloff 10.4% against 17.9%.",
        "Corrections that resolve sideways. Through the 2015 to 2016 China and oil decline the reconstruction gained 2.4% while SPY fell 12.2%.",
        "Long uptrends, where it simply is SPY. Through 2017, the 2021 melt-up and 2024 it held SPY on 100% of days and matched the index exactly."
      ],
      "struggles_in": [
        "Recoveries, because the gate is slow to turn back on. Through the COVID recovery the reconstruction gained 32.6% against SPY's 44.3%, and through the 2023 AI bull 20.1% against 26.7%.",
        "Any comparison based on return alone. {annualized_rate_of_return} annualized is the {lowest_return} figure among the {library_count} strategies in this library, and a {sharpe_ratio} Sharpe is the {lowest_sharpe}.",
        "Whipsaw around the moving average. The gate crossed 78 times across the reconstructed span, 21 of the 39 stretches below the average lasted five days or fewer, and each one moves the whole portfolio between an index fund and a staples fund.",
        "Being judged as a dip-buying strategy at all. The dip test only runs when SPY is already below its 200-day average, so a tech selloff inside a bull market is ignored. QQQ's 10-day RSI fell below 30 on 135 days and only 72 of them reached XLK."
      ]
    },
    "assumptions": {
      "market": [
        "**SPY's price relative to its 200-day moving average identifies the regime.** This one test decides everything. Unlike some strategies in this library that organise themselves around the same gate, here the two sides genuinely differ, and the record shows the difference doing work.",
        "**Consumer staples is a workable stand-in for cash.** XLP is where the strategy waits out downtrends, so it accepts equity risk rather than holding bills or bonds. Across the 531 days it was held it compounded +21.1%.",
        "**An oversold Nasdaq inside a downtrend is a buying opportunity.** The dip rung buys technology, not the broad market, on the theory that the most beaten-down sector rebounds hardest.",
        "**A 200-day average is slow enough to avoid noise and fast enough to matter.** No confirmation period, no second filter and no minimum stretch is applied to the crossing."
      ],
      "structural": [
        "**The dip buy is nearly vestigial.** XLK is 1.8% of all capital deployed and was held on 72 of the 3,989 reconstructed days. The condition that reaches it was true on 135 days, so nearly half the dips it identifies are ignored because SPY happened to be above its average at the time.",
        "**It is SPY with a staples escape hatch.** SPY is 84.9% of all capital deployed. In four of the sixteen windows examined the reconstruction held SPY on every single day and matched the index exactly.",
        "**The ticker choices are documented in the strategy's own title, and the reason is a good one.** It names XLP as the cash position and XLK as the tech fund specifically so the backtest could run through the dot-com crash. Both listed in December 1998, which is what makes a {backtest_days} day record possible.",
        "**{backtest_days} trading days is the {longest_record} record in this library**, running from April 1999, and the only kind of window here that contains both the dot-com crash and the 2008 financial crisis.",
        "**Every figure here is unlevered.** Three plain sector and index funds, one position on 100% of days, no leveraged fund, no inverse fund and no volatility product anywhere in the tree.",
        "**{standard_deviation} annualized volatility is the {lowest_volatility} in this library and {max_drawdown_abs} the {shallowest_drawdown} drawdown.** The worst single day in the record was {worst_day}, which is mild by the standards of everything else here.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here, and a {calmar_ratio} Calmar ranks {rank_calmar}.** Read alongside the risk figures, that says the defensive machinery costs more in return than it earns back in smoothness, at least measured this way.",
        "**Turnover is low**, at one allocation change every 30.5 trading days, though none of the figures here carries a commission, a spread or a slippage assumption."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained bear market",
        "expected": "Strong",
        "why": "The moving average keeps the strategy in staples for most of a long decline, which is the whole design.",
        "example": "2022 bear market: SPY -24.5%, XLK -33.1%, XLP -10.6%. The reconstruction sat in XLP on 68% of days and lost 8.9%."
      },
      {
        "regime": "Fast crash",
        "expected": "Strong",
        "why": "A sharp break through the 200-day average moves the portfolio out of the index within days rather than weeks.",
        "example": "COVID crash: SPY -33.7%, while the reconstruction lost 22.3% holding XLP on 48% of days and XLK on 17%."
      },
      {
        "regime": "Long uptrend",
        "expected": "Mixed",
        "why": "Above the average the strategy is SPY, so it neither adds nor subtracts. That is a reasonable outcome, and it is also the reason the return figures sit at the bottom of this library.",
        "example": "2021 melt-up and 2024: the reconstruction held SPY on 100% of days in both and returned exactly the index, +30.5% and +25.6%."
      },
      {
        "regime": "Recovery off a low",
        "expected": "Poor",
        "why": "The gate needs SPY back above a 200-day average before the strategy is fully invested again, so it participates late in the strongest part of the rebound.",
        "example": "COVID recovery: SPY +44.3%, while the reconstruction gained 32.6% and was still in XLP on 39% of days."
      },
      {
        "regime": "Choppy market around the average",
        "expected": "Poor",
        "why": "The crossing has no confirmation period, so a market oscillating around its 200-day average moves the whole portfolio back and forth.",
        "example": "Across the reconstructed span the gate crossed 78 times, and 21 of the 39 stretches below the average lasted five days or fewer."
      },
      {
        "regime": "Tech selloff inside a bull market",
        "expected": "Poor",
        "why": "The dip rung sits inside the below-average branch, so an oversold Nasdaq while SPY is still in an uptrend does nothing at all.",
        "example": "QQQ's 10-day RSI fell below 30 on 135 reconstructed days, and only 72 of them reached XLK."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those same holdings: a reading of the rules rather than a backtest, with no fees, no slippage and no rebalance timing, quoted to rank the regime rather than as a return you could have earned. Turnover of one change every 30.5 trading days in unlevered funds is what makes that path meaningful enough to quote. **One limit matters more here than on any other page.** The record on file covers {backtest_days} trading days from April 1999, but the price history available for this reconstruction begins on 18 October 2010, so it covers 3,989 of those days. The dot-com crash and the 2008 financial crisis are inside the strategy's record and outside this reconstruction, and nothing in the table above is evidence about either."
  },
  {
    "slug": "ob-os-staple-bonds",
    "name": "Ob Os Staple my Bonds (Original)",
    "symphony_url": "https://app.composer.trade/symphony/OmMmeWyyAu0IRN2yOP6k/details",
    "symphony_id": "OmMmeWyyAu0IRN2yOP6k",
    "annualized_rate_of_return": 0.17745105103005065,
    "max_drawdown": -0.195985882414342,
    "cumulative_return": 91.377818,
    "calmar_ratio": 0.9054277218544442,
    "sharpe_ratio": 1.0544582841083068,
    "standard_deviation": 0.16827003061634563,
    "min": -0.09488469589394455,
    "mean": 0.0007041020942482701,
    "median": 0.0004904102884348838,
    "max": 0.1672153745795042,
    "trailing_one_month_return": -0.019401042845660466,
    "trailing_three_month_return": 0.16767219504717068,
    "trailing_one_year_return": 0.20641153267862467,
    "backtest_days": 6981,
    "description": "A two-signal defensive strategy that buys QQQ when the Nasdaq reaches extreme oversold territory (RSI(10) <= 30) and otherwise holds whichever of XLP (consumer staples) or VBF (Invesco Bond Fund) currently has the lower 10-day RSI, always rotating to the more beaten-up defensive asset. The V0.0 Original baseline from 1999, first in a multi-version series.",
    "tags": [
      "rsi",
      "mean-reversion"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Ob Os Staple my Bonds V0.0 is the original baseline of a multi-version strategy series. The name decodes as Overbought/Oversold (Ob/Os) plus Staples (XLP) plus Bonds (VBF). The core logic is continuous relative-value rotation between two defensive assets: whichever of XLP (consumer staples) and VBF (Invesco Bond Fund) currently has the lower 10-day RSI receives the full allocation. This treats RSI as a relative beaten-down signal rather than an absolute threshold, rotating toward whichever defensive asset has been sold down more recently. The single offensive override fires when QQQ's RSI(10) falls to or below 30, rotating the entire portfolio to unleveraged QQQ for a mean-reversion dip-buy.",
      "The result is one of the most conservative profiles in this library: {annualized_rate_of_return} annualized with a {max_drawdown_abs} max drawdown across 27.2 years including the dot-com crash, 2008 financial crisis, and 2022 rate shock. That combination of steady compounding and low drawdown reflects what a strategy looks like when its default state is always in something defensive. The V0.0 designation means this page covers only the 1999-start original; the author notes later versions (V0.1 through V0.3) use progressively shorter backtest windows, which typically improves reported metrics. This version is best understood as a long-run reference for defensive RSI rotation behavior across full market cycles."
    ],
    "how_it_works": [
      "Ob Os Staple my Bonds V0.0 is the original baseline of a multi-version strategy series. The name decodes as Overbought/Oversold (Ob/Os) + Staples (XLP) + Bonds (VBF). The strategy operates on a single oversold threshold: when QQQ's 10-day RSI falls to or below 30, it exits its defensive position and buys QQQ outright. A QQQ RSI(10) at or below 30 signals a sustained sharp Nasdaq decline, and the strategy enters expecting a mean-reversion bounce. Unlike most strategies in this library that use leveraged ETFs (TQQQ, TECL, SOXL) for dip-buying, V0.0 holds unleveraged QQQ, reflecting both its 1999 origin date when 3x ETFs did not yet exist and its conservative design philosophy.",
      "When QQQ is not in extreme oversold territory, the strategy runs a two-asset competition between XLP (Consumer Staples Select Sector SPDR Fund) and VBF (Invesco Bond Fund, an actively managed bond fund). It evaluates the 10-day RSI of both and holds whichever has the lower reading, always rotating to the more beaten-up of the two. If XLP has been selling off while VBF has been rising, the strategy holds XLP. If VBF has been declining while staples hold steady, it moves to VBF. The result is a defensive portfolio that continuously tilts toward the asset experiencing more near-term stress, applying mean-reversion logic within an already-conservative two-asset universe.",
      "The multi-version series (V0.0 from 1999, V0.1 from 2007, V0.2 from 2010, V0.3 from 2011) stress-tests the same logic across different market eras. V0.0 is the most demanding test, covering both the dot-com crash (Nasdaq fell 78% from 2000 to 2002) and the 2008 financial crisis. The {shallowest_drawdown} max drawdown in this library, earned since 1999 despite those two historic bear markets, reflects the protective power of the XLP/VBF defensive default and the QQQ dip-buy's discipline in waiting for RSI(10) <= 30 before entering. VBF (Invesco Bond Fund) is an actively managed bond fund, distinct from passive ETFs like BND or TLT, and its inclusion reflects the instruments available at the 1999 backtest start date."
    ],
    "signals": [
      {
        "name": "QQQ RSI(10) <= 30 Oversold Dip-Buy",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Primary entry signal: QQQ 10-day RSI at or below 30 triggers a full rotation to unleveraged QQQ. Fires only during sustained sharp Nasdaq declines. The <= 30 threshold (not just < 30) means RSI exactly at 30 also triggers, a slightly wider gate than many comparable strategies use."
      },
      {
        "name": "XLP vs. VBF Lower-RSI Rotation",
        "tag": "mean-reversion",
        "type": "Selection",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Default regime: compares RSI(10) of XLP (consumer staples) and VBF (Invesco Bond Fund) and holds whichever has the lower reading. Always rotates to the more beaten-up defensive asset. A contrarian micro-rotation between two conservative positions, continuously chasing the underperformer within the defensive pair."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "backtest_limits": "27 years from 1999, one of the two longest records here, covering the dot-com crash, the 2008 financial crisis and the 2022 tech bear. Its max drawdown is the {shallowest_drawdown} in this library and it was earned across that window rather than in a favourable slice of it.",
      "signal": "The strategy holds unleveraged QQQ only during brief extreme oversold windows and otherwise sits in consumer staples or bonds. That is why recent trailing returns have significantly underperformed the broader bull market, and it is the design working as intended rather than failing.",
      "concentration": "Three instruments, none of them a concentrated position.",
      "suitability": "VBF (Invesco Bond Fund) is an actively managed closed-end bond fund. Anyone replicating this strategy today might substitute a passive alternative such as BND or AGG."
    },
    "author_note": "The strategy notes four versions by start date in its Composer description: V0.0 (1999), V0.1 (2007), V0.2 (2010), V0.3 (2011). The (23,19,1999) in the symphony name likely refers to a specific backtest start date of November 23 or November 19, 1999. This page covers V0.0 only.",
    "tldr": {
      "thesis": "A defensive pair-switch with a rarely-used equity escape. On 96.4% of days it holds either XLP, consumer staples, or VBF, a bond fund, and it picks whichever of the two has the lower 10-day RSI. That is mean reversion applied between two defensive assets: it buys the one that has been beaten down more. The remaining 3.6% is the only time it owns stocks at all, when QQQ's own 10-day RSI drops to 30 or below. It carries the {shallowest_drawdown} drawdown of any strategy in this library at {max_drawdown_abs}, and its {annualized_rate_of_return} return ranks {rank_return} of {library_count}.",
      "works_well_in": [
        "Equity selloffs where staples and bonds hold up. Through the Q4 2018 selloff SPY fell 19.2% and QQQ 22.7%, while XLP fell 8.7% and VBF 3.6%, and the reconstruction sat in VBF on 55% of days and XLP on 34%.",
        "Nasdaq capitulation, in the narrow window the escape opens. The QQQ rung was reached on 149 days across the reconstructed span and QQQ compounded +205.6% across them.",
        "Corrections that resolve sideways. Through the 2015 to 2016 China and oil decline SPY fell 12.2% while VBF rose 5.2% and XLP was roughly flat.",
        "Any comparison where the drawdown is what matters. {max_drawdown_abs} is the {shallowest_drawdown} in this library and {standard_deviation} annualized volatility the {lowest_volatility}, over a record that is the {longest_record} here."
      ],
      "struggles_in": [
        "Bull markets, which it sits out almost entirely. Through the 2023 AI bull SPY rose 26.7% and QQQ 55.9%, while the reconstruction held XLP on 51% of days and VBF on 47% and those two returned -0.4% and +0.3%.",
        "Rising rates, because the bond leg is a position rather than a haven. VBF is 54.3% of all capital deployed and fell 23.9% through the 2022 bear market, a window in which the reconstruction held it on 64% of days.",
        "Stress that hits both defensives at once. Across the COVID crash VBF fell 23.2% and XLP 24.2%, so the switch had nowhere useful to go.",
        "Trading friction, which this design is unusually exposed to. The allocation changes about every 5.1 trading days, and more than half of those changes involve a closed-end fund rather than an ETF."
      ]
    },
    "assumptions": {
      "market": [
        "**The more beaten-down of two defensive assets is the better one to own.** The filter takes the bottom performer by 10-day RSI, so a run of weakness in staples is the reason to buy staples. This single choice decides 96.4% of days.",
        "**Consumer staples and corporate bonds are different enough to rotate between.** The design assumes one is usually recovering while the other is not. The record contains two windows where both fell hard together.",
        "**An oversold Nasdaq is worth a full equity position, briefly.** The escape holds QQQ outright, unhedged and at full weight, whenever its 10-day RSI reaches 30 or below.",
        "**A 10-day RSI is the right horizon for all three decisions.** Every test and the filter itself use the same lookback. There is no slow trend filter anywhere to say whether the beaten-down asset is in a downtrend or a dip."
      ],
      "structural": [
        "**VBF is not an ETF, and it is the largest position in the strategy.** The Invesco Bond Fund is a closed-end fund: it trades at a discount or premium to its net asset value, on far lower volume than a comparable ETF. It is 54.3% of all capital deployed, and the strategy moves in or out of it every few days.",
        "**Turnover is high for a defensive strategy.** The allocation changed on 827 of the 4,178 reconstructed days, about once every 5.1 trading days. None of the figures on this page carries a commission, a spread or a slippage assumption, and on a closed-end fund that omission is larger than it would be elsewhere.",
        "**The equity escape is a small part of the strategy.** The QQQ rung decided 149 of 4,178 reconstructed days. For the other 96.4% this is a two-asset defensive rotation, whatever the market is doing.",
        "**Both defensive holdings fell together in the two worst stress windows.** Across the COVID crash VBF fell 23.2% and XLP 24.2%; through the 2022 bear market VBF fell 23.9% and XLP 10.6%. A rotation between two assets cannot help when both are falling.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library** and {standard_deviation} annualized volatility the {lowest_volatility}. The worst single day in the record was {worst_day}.",
        "**{annualized_rate_of_return} annualized ranks {rank_return} of {library_count} here, and a {sharpe_ratio} Sharpe ranks {rank_sharpe}.** A {calmar_ratio} Calmar ranks {rank_calmar}. The calm is real and it is paid for in return.",
        "**{backtest_days} trading days is the {longest_record} record in this library**, running from April 1999. QQQ first traded on 10 March 1999 and the 10-day lookback its test needs sets the start date. XLP listed in December 1998 and VBF has traded since 1970, so the equity leg is what bounds the window.",
        "**Nothing here is leveraged.** Three unlevered funds, one position on 100% of days, no inverse fund and no volatility product anywhere in the tree."
      ]
    },
    "regimes": [
      {
        "regime": "Equity selloff with defensives intact",
        "expected": "Strong",
        "why": "This is the case the strategy is built for: stocks fall, staples and bonds do not, and it is already holding one of them.",
        "example": "Q4 2018 selloff: SPY -19.2%, QQQ -22.7%, XLP -8.7%, VBF -3.6%. The reconstruction sat in VBF on 55% of days and XLP on 34%."
      },
      {
        "regime": "Nasdaq capitulation",
        "expected": "Strong",
        "why": "The escape takes a full, unhedged QQQ position at an extreme oversold reading, which is the only equity exposure in the design.",
        "example": "The rung was reached on 149 of 4,178 reconstructed days, and QQQ compounded +205.6% across them."
      },
      {
        "regime": "Correction that resolves sideways",
        "expected": "Strong",
        "why": "A decline in stocks that leaves bonds and staples steady is one where holding the defensive pair is simply the right position.",
        "example": "2015 to 2016 China and oil decline: SPY -12.2%, QQQ -13.0%, VBF +5.2%, XLP -0.6%."
      },
      {
        "regime": "Sustained bull market",
        "expected": "Poor",
        "why": "There is no trend filter and no way to be long stocks except through an oversold reading, so a market that keeps rising is one the strategy never joins.",
        "example": "2023 AI bull: SPY +26.7%, QQQ +55.9%, while XLP returned -0.4% and VBF +0.3% and the reconstruction held those two on 98% of days between them."
      },
      {
        "regime": "Rising rates",
        "expected": "Poor",
        "why": "More than half of all capital sits in a bond fund that is chosen for being beaten down, so a sustained bond decline is bought into rather than avoided.",
        "example": "2022 bear market: VBF -23.9%, and the reconstruction held it on 64% of days."
      },
      {
        "regime": "Stress in stocks and bonds together",
        "expected": "Poor",
        "why": "The switch chooses between two assets. When both fall there is no third place to go, and the equity escape makes it worse by buying stocks into the decline.",
        "example": "COVID crash: VBF -23.2%, XLP -24.2%, QQQ -27.9%, and the reconstruction held QQQ on 22% of days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. **No reconstructed return is quoted here, and this page has a concrete reason.** The modelled path returns more than either of its two holdings in several windows, gaining 55.7% across 2019 when VBF returned 29.7% and XLP 28.2%. That gap is what costless daily switching between two mean-reverting assets produces, not a result, and quoting it would be misleading. The regimes above are ranked from holdings and price moves alone. One further limit: the record on file covers {backtest_days} trading days from April 1999, but the price history available for this reconstruction begins on 19 January 2010 and covers 4,178 of them, so the dot-com crash and the 2008 financial crisis are inside the strategy's record and outside this table."
  },
  {
    "slug": "sometimes-tqqq",
    "name": "Sometimes TQQQ (Original)",
    "symphony_url": "https://app.composer.trade/symphony/MyRyWhvbdxTsRfzHmE1U/details",
    "symphony_id": "MyRyWhvbdxTsRfzHmE1U",
    "annualized_rate_of_return": 3.043018887846811,
    "max_drawdown": -0.5165650997742808,
    "cumulative_return": 1644938089.99478,
    "calmar_ratio": 5.89087201047166,
    "sharpe_ratio": 2.6315919964532446,
    "standard_deviation": 0.5963037977468555,
    "min": -0.21466239017702404,
    "mean": 0.006227096434941664,
    "median": 0.001678999492817912,
    "max": 0.5731657065500582,
    "trailing_one_month_return": 0.3399037725859855,
    "trailing_three_month_return": 0.010844753563792109,
    "trailing_one_year_return": 0.334958061721947,
    "backtest_days": 3827,
    "description": "A five-regime TQQQ framework that runs unconditional RSI dip-buy and overbought gates first, then routes the bull market through Choppy, Bull 1, and Bull 2 sub-strategies and the bear market through Bear 1 and Bear 2, using layered bond vs. equity momentum signals to decide when TQQQ exposure is warranted and when to rotate to SQQQ, GLD, PSQ, or BIL.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "inverse-etfs",
      "200d-ma",
      "vix-tiers",
      "mean-reversion"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Sometimes TQQQ earns its name through a priority-first architecture: before any regime analysis, two unconditional safety checks run. If QQQ's 10-day RSI falls below 32, the strategy rotates immediately to TECL (3x tech sector) for an early dip-buy entry. If SPY's 10-day RSI falls below 30, it rotates to UPRO (3x S&P 500). These priority gates can fire regardless of the broader market regime. After the priority checks clear, the strategy routes through five sub-regimes: Choppy, Bull 1, Bull 2, Bear 1, and Bear 2, each deciding whether TQQQ exposure is warranted based on layered bond-versus-equity momentum signals, ultimately choosing between TQQQ, various leveraged alternatives, and defensive positions.",
      "Over approximately 14.7 years the strategy posts {annualized_rate_of_return} annualized returns and a roughly 1.9 billion times cumulative return, among the highest backtest figures in this library, with a {max_drawdown_abs} max drawdown that is large in absolute terms but notably restrained relative to those headline numbers. The backtest starts around October 2011 when UVXY launched, excluding 2008 and the early stages of the 2010 flash crash. The {sharpe_ratio} Sharpe and {calmar_ratio} Calmar are exceptional by any standard. The five-regime depth and the priority-gate architecture are the distinguishing design features: the strategy is not 'always TQQQ' or 'sometimes TQQQ based on one signal' but a carefully sequenced decision tree that treats TQQQ as the preferred outcome and routes away from it only under explicit disqualifying conditions."
    ],
    "how_it_works": [
      "'Sometimes TQQQ' describes the strategy's core design principle: TQQQ (3x Nasdaq 100) is the preferred holding, but only under specific conditions, hence 'sometimes.' Two priority checks run before any regime analysis. If QQQ's 10-day RSI falls below 32, the strategy immediately rotates to TECL (3x technology sector ETF), entering tech recoveries slightly above the classic 30 threshold for earlier positioning. If QQQ is not that oversold but SPY's 10-day RSI falls below 30 (a broader market capitulation signal), it rotates to UPRO (3x S&P 500). These two dip-buy gates are unconditional: they fire regardless of what the SPY 200-day moving average or any other regime signal says. Their counterparts at the upper end of the RSI range are overbought exits: if QQQ RSI(10) exceeds 81 or SPY RSI(10) exceeds 80, the strategy buys UVXY (1.5x long VIX futures) as an overbought hedge, converting extreme RSI readings into volatility-long positions.",
      "If no RSI extreme is active and SPY is above its simple moving average (bull market), the strategy enters one of three bull sub-regimes. A 60-day SPY RSI reading above 61 signals an extended or choppy bull market, routing to a sub-strategy that compares QQQ's 100-day RSI against VPU (Vanguard Utilities ETF) and uses CORP vs. BIL cumulative returns to choose between UPRO, SPY, SH (1x inverse S&P), or BIL. When the 60-day SPY RSI is below 61 (healthy trend pace), the strategy further splits on TLT vs. PSQ RSI: if TLT RSI is below PSQ RSI, it enters the Bull 1 sub-strategy; otherwise Bull 2. Both sub-strategies target TQQQ as the primary holding, using layered cumulative return comparisons (60-day BND vs. BIL, BND vs. SH RSI, BND vs. QQQ RSI) to confirm bond conditions support staying long 3x Nasdaq, and routing to PSQ (1x inverse Nasdaq), GLD, or SQQQ (3x inverse) when they do not.",
      "When SPY falls below its moving average (bear market), the strategy routes into one of two bear sub-strategies. If QQQ has lost more than 12% over 60 days (Bear 1, deep bear), it distinguishes between a mature bear (QQQ down 20%+ over 252 days, suggesting capitulation near) and an ongoing decline, using QQQ's 20-day moving average plus TLT-vs-SQQQ RSI and 10-day bounce detection to choose between unleveraged QQQ, TQQQ dip-buys, and SQQQ. In the shallower bear (Bear 2, QQQ down less than 12% over 60 days), TQQQ's own moving average becomes the key gate: above it the strategy seeks exposure through TQQQ or SQQQ based on bond strength; below it the strategy rotates to GLD or SQQQ based on IEF vs. PSQ momentum. The layered architecture means the strategy almost always has a directional opinion rather than defaulting to cash."
    ],
    "signals": [
      {
        "name": "QQQ and SPY RSI(10) Dip-Buy Gates",
        "tag": "mean-reversion",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Two unconditional priority gates: QQQ RSI(10) < 32 rotates to TECL (3x tech sector dip-buy, slightly above the classic 30 for early entry). SPY RSI(10) < 30 rotates to UPRO (3x S&P500 broad-market dip-buy). Both fire before any regime analysis, overriding the SPY 200d MA gate and sub-strategy routing."
      },
      {
        "name": "UVXY Overbought Exits",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "QQQ RSI(10) > 81 or SPY RSI(10) > 80 triggers a rotation to UVXY (1.5x long VIX futures). Converts overbought RSI extremes into volatility-long positions, hedging against sudden reversals at market peaks. Applied in the bull market path after the dip-buy gates."
      },
      {
        "name": "SPY 200d MA Bull and Bear Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Primary trend gate: SPY above its simple moving average routes to bull sub-strategies (Choppy Market, Bull 1, Bull 2). Below routes to bear sub-strategies (Bear 1, Bear 2). Applied after the RSI priority gates; the five named sub-strategies only activate once this gate resolves."
      },
      {
        "name": "Bond vs. Equity Momentum Router",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "RSI(10)",
          "Return(60)"
        ],
        "description": "Multiple bond vs. equity momentum comparisons determine TQQQ exposure across sub-strategies: TLT RSI vs. PSQ RSI (routes Bull 1 vs. Bull 2), 60-day BND vs. BIL cumulative returns (confirms bond health supports TQQQ), IEF RSI vs. PSQ RSI (bear context), BND RSI vs. SH RSI. Strong bond momentum relative to inverse-equity signals supports TQQQ; weak bond momentum routes to PSQ, SQQQ, GLD, or BIL."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "Frequent 3x positions in TQQQ, TECL and UPRO. Its cumulative return over the full window is among the highest backtest figures in this library, and that number is the compounding of leverage across 14 years rather than a repeatable expectation.",
      "backtest_limits": "Bounded by UVXY, the record begins in late 2011. It covers the post-2011 secular bull market in technology, the 2020 COVID crash and recovery and the 2022 tech bear, and misses the 2008 financial crisis. Its risk-adjusted ratios are exceptional, and every figure here should be read with caution given how strongly leveraged funds compound over long periods.",
      "hedge": "PSQ, SH, SQQQ and UVXY are all reachable, plus GLD and BIL. That is an unusually broad defensive set for a strategy in this tier.",
      "concentration": "The last recorded holdings show the strategy fully allocated to TQQQ. A backtest that compounds a small initial stake into an implausible figure is one that spent its later years fully invested in a single leveraged fund, and that concentration is inherent in the result rather than incidental to it."
    },
    "author_note": "The symphony name in Composer is 'Sometimes TQQQ v2'. Authored by Guybogles (Discord: aly9923); last semantic update June 26, 2024. The backtest_days field ({backtest_days}) is estimated from the API's first_day and last_market_day fields, as the size field returned None for this symphony. The backtest begins approximately October 2011 when UVXY first became available. The author notes: 'Please feel free to change the 60d SPY RSI check as well as any VIX ticker to whatever you feel comfortable with.'",
    "tldr": {
      "thesis": "234 nodes and 45 conditions, over eleven funds it can hold and seven more it only reads. The name understates what it does. It held TQQQ on 1,921 of {backtest_days} days, 51.3% of all capital deployed, so sometimes means more than half the time. The rest is an elaborate set of escapes into gold, cash, inverse funds and volatility. Three other strategies in this library run on this exact {backtest_days} day window, and it beats all three on return, on drawdown and on both risk-adjusted measures.",
      "works_well_in": [
        "Nasdaq uptrends, which is what the whole structure is arranged around. TQQQ compounded an enormous gain across the 1,921 days the rules named it. Through the 2023 AI bull the reconstruction held it on 48% of days while TQQQ rose 204.9%.",
        "Recoveries off a crash low, where it goes fully leveraged early. Across the COVID recovery it held TQQQ on 89% of days while TQQQ rose 270.4%.",
        "Sustained bear markets, because it can be short. SQQQ was held on 327 days and compounded +1,594.1%. Through the 2022 bear market the reconstruction held SQQQ on 39% of days while SQQQ rose 120.7% and TQQQ fell 78.8%.",
        "Volatility spikes. UVXY was held on 148 days and compounded the highest rate of any leg here. Through the February 2018 spike the reconstruction sat in BIL on 56% of days and UVXY on 22% while UVXY rose 181.4%."
      ],
      "struggles_in": [
        "Fast drawdowns that the logic reads as ordinary. Through the 2025 spring drawdown the reconstruction held TQQQ on 32% of days and TECL on 32% while those two fell 56.8% and 62.0% and SQQQ rose 103.6%.",
        "Anything that punishes turnover. The allocation changed on 1,017 of {backtest_days} days, about once every 3.7 trading days, mostly between 3x leveraged funds.",
        "Any market where the thresholds are slightly wrong. There are 45 conditions here with hand-set cutoffs at -10.5, 5.5, 81, 80, 65, 61, 32, 30, 3, -12, -20 and -33, and nothing in the design is robust to any of them being off.",
        "Being understood. Twenty-seven distinct tests are spread across 45 nodes, several of the branches never decide anything, and no reader can hold the whole thing in mind at once."
      ]
    },
    "assumptions": {
      "market": [
        "**An oversold Nasdaq is a buy, and the right response is 3x technology.** The very first rung holds TECL whenever QQQ's 10-day RSI falls below 32, and it decided 171 days.",
        "**An overbought market is a reason to own volatility.** Two rungs near the top hold UVXY on an extreme 10-day RSI in QQQ or SPY, and they decided 129 of the 148 days the strategy held it.",
        "**Bond and credit momentum predicts equity direction.** Six of the seven signal-only tickers are bond or credit funds: AGG, BND, CORP, IEF, STIP and TLT. The tree repeatedly asks whether corporate bonds beat Treasury bills over 60 days, or whether BND's 20-day RSI beats SH's 60-day, and uses the answer to decide whether to hold a 3x Nasdaq fund.",
        "**SPY's 200-day moving average separates two different strategies.** It decided 3,091 days, more than any other test here, and the halves on either side of it share almost no structure."
      ],
      "structural": [
        "**It holds TQQQ more than half the time.** 51.3% of all capital deployed, across 1,921 of {backtest_days} days. Everything else in the tree is machinery for deciding when to be somewhere other than the default.",
        "**Forty-five conditions, twenty-seven distinct.** One test, BND's 20-day RSI against SH's 60-day, appears four times. Six others appear three times each, including a complete three-node pattern copied verbatim into three separate branches.",
        "**Several branches are decorative.** One condition decided zero days across the whole record and three others decided exactly one day each. A reader cannot tell which parts of this tree carry weight by looking at it.",
        "**GLD is the second largest position in a strategy about TQQQ**, at 15.6% of all capital across 584 days. Every route to it runs through the same comparison of TQQQ's 25-day RSI against STIP's, which is one of the tests that appears three times.",
        "**It beats the three strategies that share its exact window, on every axis.** Holy Grail, TQQQ For The Long Term and Mean Reversion Comparison to Python Code all run on the same {backtest_days} days. This one reports {annualized_rate_of_return} at {max_drawdown_abs}, against 150.2% at -47.4%, 160.4% at -53.6% and 79.4% at -81.7%. Its {sharpe_ratio} Sharpe ranks {rank_sharpe} of the {library_count} strategies here, and its {calmar_ratio} Calmar ranks {rank_calmar}.",
        "**That result rests on 45 hand-set thresholds and one window.** The comparison above is the strongest case for this design and also the reason to be careful with it: a tree this large has enough degrees of freedom to fit the period it was built on, and the record contains no second period to check it against.",
        "**PSQ and SPY are the only losing legs**, at -6.0% across 77 days and -1.1% across 17. Nine of the eleven holdable funds made money over the days the rules named them.",
        "**It is fully concentrated at all times**, holding exactly one fund on 100% of days, with no partial allocation anywhere despite eleven possible holdings.",
        "**The record covers {backtest_days} trading days from 3 October 2011**, bounded by UVXY, which first traded that month. The 2008 crisis is absent. None of the figures on this page carries a commission, a spread or a slippage assumption."
      ]
    },
    "regimes": [
      {
        "regime": "Nasdaq uptrend",
        "expected": "Strong",
        "why": "TQQQ is the default holding and the structure is arranged to stay in it, so a rising Nasdaq is the case everything else defers to.",
        "example": "2023 AI bull: TQQQ +204.9%, TECL +211.9%. The reconstruction held TQQQ on 48% of days."
      },
      {
        "regime": "Recovery off a crash low",
        "expected": "Strong",
        "why": "The oversold rungs at the top of the tree put it into leveraged funds early, so it participates from near the bottom rather than waiting for a trend to confirm.",
        "example": "COVID recovery: TQQQ +270.4%, and the reconstruction held it on 89% of days."
      },
      {
        "regime": "Sustained bear market",
        "expected": "Strong",
        "why": "Below the 200-day moving average an entirely separate half of the tree takes over, and it can hold SQQQ, PSQ, gold or Treasury bills rather than defaulting long.",
        "example": "2022 bear market: SQQQ +120.7%, TQQQ -78.8%. The reconstruction held SQQQ on 39% of days, TECL on 16%, TQQQ on 14% and BIL on 13%."
      },
      {
        "regime": "Volatility spike",
        "expected": "Strong",
        "why": "Two overbought rungs sit above almost everything else and reach UVXY directly, so a spike that follows a strong run is caught early.",
        "example": "February 2018 spike: UVXY +181.4%, TQQQ -28.6%. The reconstruction sat in BIL on 56% of days and UVXY on 22%."
      },
      {
        "regime": "Fast drawdown from a calm reading",
        "expected": "Poor",
        "why": "A decline that does not trigger the overbought rungs, does not break the 200-day average and does not reach the oversold thresholds leaves the strategy in its leveraged default.",
        "example": "2025 spring drawdown: TQQQ -56.8%, TECL -62.0%, SQQQ +103.6%. The reconstruction held TQQQ on 32% of days and TECL on 32%."
      },
      {
        "regime": "A market unlike the fitted sample",
        "expected": "Unknown",
        "why": "Forty-five conditions with hand-set cutoffs, tuned against one {backtest_days} day window, and no second period in the record to test them against.",
        "example": "One condition in the tree decided zero days and three decided one day each, which is what a structure larger than its evidence looks like."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. No reconstructed return is quoted on this page. The allocation changes about once every 3.7 trading days, mostly between 3x leveraged funds, and a costless model of that path would say more about the absence of costs than about the strategy, so the regimes above are ranked from holdings and price moves alone. The reconstruction covers {backtest_days} trading days from 3 October 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "triple-accelerator",
    "name": "Triple Accelerator",
    "symphony_url": "https://app.composer.trade/symphony/0jPwZ5Lm2Y3xH24oEijB/details",
    "symphony_id": "0jPwZ5Lm2Y3xH24oEijB",
    "annualized_rate_of_return": 0.7035030293443596,
    "max_drawdown": -0.6166832366887769,
    "cumulative_return": 3266.450142,
    "calmar_ratio": 1.1407850700170699,
    "sharpe_ratio": 1.277695467089049,
    "standard_deviation": 0.5226054975292982,
    "min": -0.18918701984482744,
    "mean": 0.002649724901861117,
    "median": 0.0032779730500784865,
    "max": 0.5001155827318926,
    "trailing_one_month_return": 0.0038583243632910325,
    "trailing_three_month_return": -0.36956948792535305,
    "trailing_one_year_return": -0.3331183152876134,
    "backtest_days": 3827,
    "description": "A three-asset rotation between TQQQ, SPY, and UVXY controlled by two nested gates: a top-level TQQQ RSI(10) overbought check that triggers a UVXY volatility hedge when RSI exceeds 79, and an SPY 200-day moving average gate that routes between TQQQ in the bull case and unleveraged SPY in the bear case.",
    "tags": [
      "rsi",
      "leveraged-etfs",
      "200d-ma",
      "vix-tiers"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Triple Accelerator is authored by Inverteum Capital as a minimal but purposeful rotation across three assets: TQQQ, SPY and UVXY. The backtest begins around October 2011, coinciding with UVXY's inception. Its Sharpe and Calmar reflect a strategy that earns strong returns by staying leveraged through bull markets while managing the two main failure modes of 3x leverage: overbought reversals and trend deterioration.",
      "The architecture is deliberately simple: a single TQQQ RSI(10) check runs first -- if RSI exceeds 79, the strategy rotates to UVXY as a volatility hedge against an overbought market. If not, an SPY 200-day moving average gate decides the allocation: TQQQ during confirmed uptrends, unleveraged SPY during downtrends. The result is a three-state machine with about 12.6 annual portfolio switches (annualized turnover). The roughly 56% win rate and right-skewed return distribution (skewness 1.14, max single-day gain of 50.0%) suggest a strategy that captures large upside days while the MA gate limits prolonged drawdown exposure."
    ],
    "how_it_works": [
      "Triple Accelerator uses a two-gate decision tree evaluated top-down. The first gate checks TQQQ's 10-day RSI: if it exceeds 79, the strategy allocates entirely to UVXY, a leveraged long VIX-futures ETF. This overbought hedge runs unconditionally before any trend analysis, which means the strategy can hold UVXY even in a nominal bull market when leveraged tech has become technically extreme. The intuition is that when TQQQ RSI(10) is above 79 the market has been rising hard, mean-reversion risk is elevated, and a volatility spike from a sudden reversal is the most likely near-term scenario -- UVXY profits from exactly that.",
      "If the RSI overbought condition is not active, the strategy falls through to the second gate: SPY's current price versus its 200-day simple moving average. Above the moving average (confirmed uptrend), the strategy allocates 100% to TQQQ for maximum leveraged upside in Nasdaq. Below the moving average (downtrend), it rotates to unleveraged SPY rather than going to cash or inverse ETFs, preserving equity exposure while eliminating 3x leverage risk during bear markets. The three resulting states -- UVXY at RSI extremes, TQQQ in bull trends, SPY in bear trends -- cover the full regime space with no overlapping conditions and no default-to-cash dead zones."
    ],
    "signals": [
      {
        "name": "TQQQ RSI(10) Overbought Gate",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Top-level check: if TQQQ's 10-day RSI exceeds 79, the strategy immediately rotates to UVXY. This gate fires before the SPY 200d MA gate, meaning the UVXY hedge can activate even in a bull market when leveraged tech is technically stretched."
      },
      {
        "name": "SPY 200d MA Bull/Bear Gate",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "Secondary check (runs only when TQQQ RSI is not overbought): SPY current price vs. its 200-day moving average routes between TQQQ (above MA, confirmed uptrend) and SPY (below MA, downtrend capital preservation)."
      },
      {
        "name": "UVXY Overbought Hedge",
        "tag": "vix-tiers",
        "type": "Composition",
        "indicator": [],
        "description": "UVXY (leveraged long VIX futures) is held exclusively when the TQQQ RSI(10) > 79 gate fires. Unlike strategies that hold UVXY in bear markets, Triple Accelerator deploys UVXY as a mean-reversion play targeting volatility spikes off technically overbought peaks."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Holds 3x leveraged Nasdaq for the majority of bull-market time. That is the source of both its max drawdown and its annualised volatility, and its Sharpe and Calmar are solid without being exceptional.",
      "backtest_limits": "Bounded by UVXY, the record begins in late 2011 and misses the 2008 financial crisis. At the most recent data collection the strategy was fully allocated to TQQQ with a modest trailing one-year return and negative recent months, which reflects current pressure in technology rather than any change in the strategy.",
      "signal": "Three states and nothing between them. The simplicity is both a strength, minimal overfitting risk, and a constraint: there are no intermediate sub-regimes for choppy or recovering markets. Roughly 44 percent of trading days are negative, and the distribution is right-skewed, so large single-day gains are more frequent than large single-day losses.",
      "hedge": "UVXY is the only non-equity instrument in a three-ticker universe, and its roll decay limits it to short holds.",
      "concentration": "Three instruments. When invested, this is a single leveraged Nasdaq position."
    },
    "author_note": "Strategy authored by Inverteum Capital (blog.inverteum.com). The backtest begins approximately October 2011 coinciding with UVXY's inception date, covering roughly 14.8 years of market history including the 2015-2016 volatility spikes, the February 2018 VIX spike, the 2020 COVID crash and recovery, and the 2022 tech bear market. Last semantic update per Composer: 2026-07-29. Symphony ID: 0jPwZ5Lm2Y3xH24oEijB.",
    "tldr": {
      "thesis": "Eleven nodes, two tests, three funds. If TQQQ's 10-day RSI is above 79 it holds UVXY; otherwise it holds TQQQ when SPY is above its 200-day moving average and plain SPY when it is not. What makes this page worth reading alongside another is that Mean Reversion Comparison to Python Code uses the same three funds, the same two thresholds and almost the same window, and differs only in the order of the tests and in what the bear branch holds. That one holds TQQQ below the average and this one holds SPY. The drawdowns are {max_drawdown_abs} here and -81.7% there.",
      "works_well_in": [
        "Long Nasdaq uptrends, which is the default. TQQQ is 81.3% of all capital deployed, and through 2012 to 2014 the reconstruction held it on 94% of days and gained 859.3% against SPY's 71.4%.",
        "Melt-ups, where the trend gate stays on and nothing interrupts. Through the 2021 melt-up it held TQQQ on 97% of days and gained 147.4% against SPY's 30.5%.",
        "Recoveries, once the average is reclaimed. Across the COVID recovery it gained 369.1% against SPY's 44.3%, holding TQQQ on 58% of days and SPY on 39%.",
        "Short-term overbought spikes. UVXY was held on 143 days and compounded +1,493.3% across them, on 3.8% of all capital."
      ],
      "struggles_in": [
        "The start of every decline, because a 200-day average is slow. In 2022 the gate did not turn off until 21 January, by which point TQQQ had already fallen 33.8% from the start of the year while SPY had fallen 8.3%.",
        "Bear markets generally. Through the 2022 bear market the reconstruction lost 59.9% against SPY's 24.5%, even though it sat in unlevered SPY on 78% of days, because the leveraged days came first.",
        "Sharp crashes. Across the COVID crash it lost 53.9% against SPY's 33.7%, and in the Q4 2018 selloff 43.3% against 19.2%.",
        "Bear markets as a place to wait. The below-average branch holds SPY, not cash or bonds, so a long decline is spent fully invested in the index that is falling."
      ]
    },
    "assumptions": {
      "market": [
        "**The Nasdaq 100 rises over the long run and 3x leverage is the way to own it while it does.** TQQQ is the default holding on 81.3% of all capital deployed.",
        "**SPY's 200-day moving average is a good enough signal to decide leverage.** The gate does not decide whether to be invested, only whether to be leveraged. Below the average the strategy is still fully long equities.",
        "**A 10-day RSI above 79 on TQQQ marks a short-term top.** This threshold is shared with several other strategies in this library, and here it sits above the trend gate, so it fires regardless of the market regime.",
        "**Long volatility is the right expression of an overbought reading.** UVXY decays structurally, so this only pays when the timing is right, and it was right often enough to compound +1,493.3% across 143 days."
      ],
      "structural": [
        "**The test order is the whole difference between this and a near-identical strategy.** Here the overbought check sits above the trend gate; in Mean Reversion Comparison to Python Code it sits below. Both held UVXY on exactly the same 143 days, and both cover the same stretch of market history to within three trading days.",
        "**The bear branch is what actually separates them.** This one holds SPY below the moving average, on 557 days and 14.9% of all capital deployed. That one holds TQQQ, which is why its own moving-average gate never changed a holding. The result is {max_drawdown_abs} against -81.7% and a {calmar_ratio} Calmar against 0.97, at almost the same annualized return.",
        "**The gate protects late, not early.** A 200-day average cannot react to the first weeks of a decline, and those weeks are when a 3x fund does most of its damage. The 2022 example is the clearest: 33.8% of TQQQ was gone before the gate turned off.",
        "**There is no cash, no bond and no defensive holding anywhere.** The three funds are a 3x Nasdaq fund, the S&P 500 and a volatility fund. The safest thing this strategy can hold is the index itself.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility. A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} and a {calmar_ratio} Calmar ranks {rank_calmar}, and the worst single day in the record was {worst_day}.",
        "**Turnover is low**, at one allocation change every 20.0 trading days, and it holds exactly one fund on 100% of days. None of the figures on this page carries a commission, a spread or a slippage assumption.",
        "**The record covers {backtest_days} trading days from 6 October 2011**, bounded by UVXY, which first traded that month. The 2008 crisis is absent, and so is any period in which a levered Nasdaq position was a losing decade-long bet."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained Nasdaq uptrend",
        "expected": "Strong",
        "why": "The gate stays on, nothing interrupts, and the strategy is a 3x Nasdaq position for the duration.",
        "example": "2012 to 2014: SPY +71.4%, TQQQ +442.6%. The reconstruction held TQQQ on 94% of days and gained 859.3%."
      },
      {
        "regime": "Recovery after the average is reclaimed",
        "expected": "Strong",
        "why": "Once SPY is back above its 200-day average the strategy is fully leveraged again, and it holds the index rather than cash while it waits, so it does not miss the first leg either.",
        "example": "COVID recovery: SPY +44.3%, TQQQ +270.4%. The reconstruction gained 369.1%, holding TQQQ on 58% of days and SPY on 39%."
      },
      {
        "regime": "Short-term overbought spike",
        "expected": "Strong",
        "why": "The overbought test sits above everything else, so a UVXY signal is acted on whatever the trend gate says.",
        "example": "Across the 143 days the rule named UVXY it compounded +1,493.3%, on 3.8% of all capital deployed."
      },
      {
        "regime": "Slow decline that breaks the average early",
        "expected": "Mixed",
        "why": "The gate moves the position from a 3x fund to the plain index, which halves the damage but does not stop it. There is nowhere defensive to go.",
        "example": "2015 to 2016 China and oil decline: SPY -12.2%, TQQQ -40.1%. The reconstruction held SPY on 63% of days and lost 16.2%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "A 200-day average cannot react inside a few weeks, and those weeks are when a 3x fund loses the most.",
        "example": "COVID crash: SPY -33.7%, TQQQ -69.8%. The reconstruction lost 53.9% while holding SPY on 65% of days."
      },
      {
        "regime": "Bear market",
        "expected": "Poor",
        "why": "The defensive holding is the S&P 500 itself, so a long decline is spent fully invested in a falling index, after a leveraged start.",
        "example": "2022 bear market: SPY -24.5%, TQQQ -78.8%. The reconstruction lost 59.9% despite sitting in SPY on 78% of days, because the gate did not turn off until 21 January."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those same holdings: a reading of the rules rather than a backtest, with no fees, no slippage and no rebalance timing, quoted to rank the regime rather than as a return you could have earned. Turnover of one change every 20.0 trading days is what makes that path meaningful enough to quote here. The comparison with Mean Reversion Comparison to Python Code uses the same engine on both strategies, so the two are measured the same way. The reconstruction covers {backtest_days} trading days from 6 October 2011 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "gold-miner-original",
    "name": "The Gold Miner (Original)",
    "symphony_url": "https://app.composer.trade/symphony/tlDwKY3NRXjYU61jCt0g/details",
    "symphony_id": "tlDwKY3NRXjYU61jCt0g",
    "annualized_rate_of_return": 5.360808586220781,
    "max_drawdown": -0.6388506507383569,
    "cumulative_return": 40796.190416000005,
    "calmar_ratio": 8.391333060434363,
    "sharpe_ratio": 2.4825656271469625,
    "standard_deviation": 0.9162157600869355,
    "min": -0.385980363646245,
    "mean": 0.009026054575564102,
    "median": 0.0023671787792187704,
    "max": 0.2950107487503255,
    "trailing_one_month_return": 0.15098798677467795,
    "trailing_three_month_return": -0.34143082984948225,
    "trailing_one_year_return": 1.1579644817316348,
    "backtest_days": 1445,
    "description": "A four-state rotation between GDXU (3x long gold miners), GDXD (3x inverse gold miners), and GLD (physical gold), using GDXU RSI(10) overbought and oversold gates as priority checks before routing through QQQ momentum and TLT vs. QQQ comparisons to pick the right miner or gold regime. This is the original Gold Miner algorithm by plaindamnscared with GLD replacing BIL as the defensive holding.",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "inverse-etfs",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "The Gold Miner (Original) is plaindamnscared's original Gold Miner algorithm with one change: BIL (cash) is replaced by GLD (physical gold) as the defensive holding. The backtest begins in March 2021, when GDXU and GDXD launched. Its exceptional Calmar reflects a period dominated by a powerful gold bull market, and the trailing one-year return shows how violently the gold miner sector has re-rated in 2025 and 2026.",
      "The architecture is a four-state machine built around GDXU's RSI. Two priority gates handle extremes: RSI(10) above 79 routes to GDXD (inverse miners, fade the overbought spike), RSI(10) below 30 routes to GDXU (leveraged miners, buy the dip). Between those extremes, two momentum comparisons determine whether to hold GDXU or GLD. The highest annualized standard deviation in this library and a high annual turnover reflect the leveraged 3x miner ETFs at the core; this is an aggressive sector strategy, not a diversified portfolio."
    ],
    "how_it_works": [
      "The strategy uses GDXU's own RSI as its primary signal, evaluating two extremes before consulting any broader market context. If GDXU's 10-day RSI exceeds 79, the strategy immediately rotates to GDXD (a 3x inverse gold miners ETF), treating the overbought reading as a mean-reversion signal. If GDXU's RSI drops below 30, it rotates into GDXU directly as an oversold dip-buy. These two gates fire unconditionally, bypassing all other checks.",
      "When RSI is between 30 and 79, the strategy uses two cumulative return comparisons to route between GDXU and GLD. The first checks whether QQQ's 90-day return exceeds its 70-day return, which signals that the equity trend has been building for a sustained period. If true, a second check compares GDXU's 70-day return against its 75-day return: if the shorter window is lagging (recent momentum fading), it holds GDXU expecting a continuation; if the shorter window is ahead (momentum strong), it rotates to GLD. If QQQ's 90-day return does not exceed its 70-day return, the strategy checks whether TLT's 95-day return is less than QQQ's 35-day return: if bonds are losing to short-term equity momentum, it holds GDXD; otherwise it holds GLD. The result is that GLD acts as a refuge during ambiguous momentum conditions rather than cash, keeping some exposure to gold's safe-haven demand even when the leveraged miner case is unclear."
    ],
    "signals": [
      {
        "name": "GDXU RSI(10) Overbought and Oversold Gates",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Top-level priority checks on GDXU's 10-day RSI. Above 79 routes immediately to GDXD (fade overbought miners). Below 30 routes immediately to GDXU (buy oversold miners). Both gates fire before any momentum comparisons."
      },
      {
        "name": "QQQ 90d vs. 70d Momentum Router",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(90)",
          "Return(70)"
        ],
        "description": "When RSI is between extremes, compares QQQ's 90-day and 70-day cumulative returns to gauge trend duration. A stronger 90-day reading signals a sustained trend and routes to a GDXU vs. GLD sub-check; a weaker 90-day reading routes to a TLT vs. QQQ comparison."
      },
      {
        "name": "GDXU Window Momentum and TLT vs. QQQ Check",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(70)",
          "Return(75)",
          "Return(95)"
        ],
        "description": "Two second-level comparisons that finalize the GDXU/GLD/GDXD decision. In the sustained-trend path: GDXU 70d vs. 75d return picks between holding GDXU (lagging recent window) or GLD (leading recent window). In the weakening-trend path: TLT 95d vs. QQQ 35d picks between GDXD (bonds losing to equities) or GLD (bonds winning, flight to safety)."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "GDXU and GDXD are 3x long and short gold miners. Its annualised standard deviation is the {highest_volatility} of any strategy in this library, which is what 3x leverage on gold miners produces.",
      "backtest_limits": "Roughly 5.4 years from March 2021, bounded by GDXU's own launch. The record includes the sharp 2022 gold-miner selloff, likely the source of its {max_drawdown_abs:0} max drawdown, but has no pre-2021 history and is dominated by the explosive 2024 to 2026 gold bull market, so the full drawdown profile over a complete commodity cycle is still limited. Its Calmar is exceptional by any measure and comes largely from that recent window.",
      "signal": "The strategy switches roughly every four trading days. Its win rate is only slightly above a coin flip, so the returns come from the shape of the distribution rather than from being right often: winning days are larger than losing days on average.",
      "hedge": "GDXD is the only defensive position and it is 3x inverse gold miners. The defensive state is a leveraged directional bet on the same underlying, so there is no ballast in this strategy at all.",
      "concentration": "Three instruments, all gold. Current holdings are entirely GDXU."
    },
    "author_note": "Originally created by plaindamnscared on Composer. This version is identical to the original except BIL (cash) has been replaced with GLD (physical gold) as the defensive holding. The backtest begins March 2021 coinciding with the GDXU and GDXD inception dates. Last semantic update per Composer: 2026-08-19. Symphony ID: tlDwKY3NRXjYU61jCt0g.",
    "tldr": {
      "thesis": "Gold miners at 3x leverage move far enough in both directions that mechanically rotating between the long leg, the short leg and unlevered gold can compound faster than the sector itself. The whole case rests on the switches being timed well enough to outrun the decay that eats both leveraged legs while it is being wrong.",
      "works_well_in": [
        "A sustained gold-miner trend in either direction. GDXU trend continuation is the single largest state, running 29.8% of days in a reconstruction of the logic over real prices.",
        "Sharp oversold flushes, where the RSI(10) gate below 30 buys the dip without waiting for any momentum confirmation.",
        "Periods when gold holds firm while miners chop. GLD absorbs the indecision, which is the one change this version makes to plaindamnscared's original: BIL became GLD, so the defensive state stays long gold instead of stepping aside into cash."
      ],
      "struggles_in": [
        "Whipsaw with no trend, which is the genuine worst case rather than a down market. Through 2026 to 21 August, GDXU fell 23.5% and GDXD fell 81.9%: both leveraged legs lost at the same time, and only GLD was up, at 6.3%.",
        "Down markets that are choppy rather than smooth. Across the 2022 hiking cycle GDXU lost 73.8% while GDXD, the inverse leg meant to profit from exactly that, gained only 1.4%.",
        "Post-event repricing, where the state flips after the move rather than before it. GDXU lost 41.7% in the 41 trading days after the November 2024 election.",
        "Any environment where the cost of switching matters. The logic changes asset roughly every 4.2 trading days, and GDXU and GDXD are not deeply liquid."
      ]
    },
    "assumptions": {
      "market": [
        "**Gold miners trend, and trends persist long enough to be caught mechanically.** Every branch of this logic is a momentum or mean-reversion bet on a sector that has spent long stretches doing neither.",
        "**Gold is a genuine refuge rather than a lower-beta version of the same trade.** Swapping BIL for GLD turned the defensive state into a directional long-gold position. It paid in 2026, when GLD rose 6.3% while both miner legs fell, and it is still a bet rather than a step aside.",
        "**The 2024 to 2026 gold re-rating is representative of the future.** This is the largest assumption on the page. The backtest is {backtest_days} trading days and contains one enormous sector bull market: GDXU rose 695.2% during 2025 alone. It contains no full commodity bear cycle, because GDXU did not exist before December 2020.",
        "**Equity and bond momentum say something useful about gold miners.** Two of the four routing decisions are made by QQQ and TLT, not by anything gold-related."
      ],
      "structural": [
        "**RSI(10) at 79 and 30 marks something real.** Worth weighing against how rarely it matters: in a reconstruction of the logic over real prices, the two RSI gates fired on 10.6% of days. The momentum branches made the other 89.4% of the decisions, so the strategy is named and described by a signal that runs about one day in ten.",
        "**A 70-day and a 75-day lookback are meaningfully different.** The sustained-trend branch turns on GDXU's 70-day return against its 75-day return, windows that differ by five trading days out of seventy. That comparison is load-bearing and there is nothing in the logic explaining why those two lengths rather than any other pair.",
        "**Daily rebalancing survives real spreads.** At roughly 60 portfolio changes a year in 3x leveraged notes, the gap between the modelled 0.05% slippage and what a real fill costs compounds faster here than on almost anything else in this library.",
        "**Path matters more than direction, because 3x notes reset daily.** Holding the correct directional view through a volatile week can still lose money. That is the mechanism behind both legs falling together in 2026.",
        "**GDXU and GDXD are exchange-traded notes, not funds.** They are senior unsecured debt of the issuing bank, with no basket of assets behind them, and the issuer can call or delist them. That risk sits underneath every state this strategy can occupy except GLD."
      ]
    },
    "regimes": [
      {
        "regime": "Sustained gold-miner bull",
        "expected": "Strong",
        "why": "The trend-continuation branch holds GDXU and 3x compounds with the move. This is the state the headline return was earned in.",
        "example": "2025 full year: GDXU +695.2%, GDXD -97.2%, GLD +61.5%."
      },
      {
        "regime": "Smooth miner downtrend",
        "expected": "Mixed to strong",
        "why": "GDXD pays, but only while the decline is orderly. A clean downtrend is the one case where the short leg earns its decay.",
        "example": "Apr to Sep 2021: GDXU -64.2% while GDXD gained 104.9%."
      },
      {
        "regime": "Hiking cycle and dollar surge",
        "expected": "Poor",
        "why": "Miners fall, but choppily, so the inverse leg decays almost as fast as it gains. Being directionally right is not enough.",
        "example": "Jan to Oct 2022: GDXU -73.8%, and GDXD gained only 1.4% across the same span."
      },
      {
        "regime": "Whipsaw with no trend",
        "expected": "Poor. The worst case.",
        "why": "Both leveraged legs decay at once and every switch pays a spread. There is no state the logic can rotate into that helps, except gold.",
        "example": "Jan to 21 Aug 2026: GDXU -23.5% and GDXD -81.9% together, GLD +6.3%."
      },
      {
        "regime": "Rangebound chop, gold firm",
        "expected": "Mixed",
        "why": "The GLD state absorbs the indecision. This is the regime the BIL-to-GLD swap was made for, and the one where it most clearly beats holding cash.",
        "example": "Jun to Oct 2023: GDXU -45.0% while GLD finished flat at +0.2%."
      },
      {
        "regime": "Post-event repricing",
        "expected": "Poor",
        "why": "A gap repricing happens faster than a 10-day RSI or a 70-day return can register it, so the state flips after the damage.",
        "example": "Nov to Dec 2024, after the US election: GDXU -41.7% in 41 trading days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each figure is the move in that ticker between the first and last trading day of the window, computed from daily closes. The regimes themselves were identified by reconstructing this strategy's state machine over those same prices, which is a reading of the logic rather than a backtest: it carries no fees and no slippage. It reproduces the pipeline's own turnover figure independently, changing asset every 4.2 trading days against the 60.7 annual rebalances Composer reports, which is the reason it is trusted this far and no further."
  },
  {
    "slug": "safe-sectors-or-bonds-original",
    "name": "Safe Sectors or Bonds (Original)",
    "symphony_url": "https://app.composer.trade/symphony/DtlEo2Y1DWR7hngZkxTB/details",
    "symphony_id": "DtlEo2Y1DWR7hngZkxTB",
    "annualized_rate_of_return": 0.20375406556481068,
    "max_drawdown": -0.4095079596548613,
    "cumulative_return": 162.73797,
    "calmar_ratio": 0.497558254390311,
    "sharpe_ratio": 1.2298575359030879,
    "standard_deviation": 0.16137394577598235,
    "min": -0.1219489789076712,
    "mean": 0.0007875673147262228,
    "median": 0.0006633644594553623,
    "max": 0.23476153523853927,
    "trailing_one_month_return": -0.032211496669667605,
    "trailing_three_month_return": 0.005068483124277101,
    "trailing_one_year_return": -0.019494727284592783,
    "backtest_days": 6927,
    "description": "The original, 1999-start version of the most-copied defensive template on Composer. Each day it holds whichever single fund has the lowest 10-day RSI from a basket of seven safe havens: consumer staples (XLP) plus a set of bond and municipal income funds (BKT, VBF, NAN, MMU, PMM, EVN). There is no leverage and no growth equity, just a daily rotation into the most beaten-down defensive asset on the theory that it is the one most likely to bounce.",
    "tags": [
      "rsi",
      "mean-reversion",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Safe Sectors or Bonds is a pure defensive mean-reversion rotator, and this entry is its earliest 1999-start form, the seed that dozens of later Composer variants were forked from. The entire strategy is a single selection step: rank seven safe-haven funds by their 10-day RSI and hold the one that is most oversold, rebalanced daily. The pool mixes consumer staples (XLP) with income and municipal bond funds (BKT, VBF, NAN, MMU, PMM, EVN), so the strategy is always parked in something defensive and simply rotates toward whichever one the market has pushed down hardest. There is no leverage, no equity beta beyond staples, and no directional market call.",
      "Its numbers are modest by design and that is the point. Over its full history back to 1999, one of the longest backtests in this library at about 27 years, it compounds at about {annualized_rate_of_return} annualized with a {max_drawdown_abs} max drawdown and the lowest volatility in the library at {standard_deviation}, a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar. The long window is its real strength: it has lived through the dot-com crash, 2008, 2020, and the 2022 rate shock rather than a single favorable stretch. The main caveat is that a basket of closed-end bond and municipal funds carries interest-rate and liquidity risk of its own, so the safe in the name means low equity beta, not the absence of drawdown."
    ],
    "how_it_works": [
      "The strategy is a single selection rule applied every trading day. It computes the 10-day RSI of all seven candidate funds and allocates 100% to the one with the lowest reading. Because RSI falls as an asset sells off, the lowest RSI is the most recently beaten-down fund, so the rule is a systematic bet that the most oversold defensive holding is the one most likely to mean-revert upward next.",
      "The candidate pool is deliberately defensive. XLP (consumer staples) is the only equity sleeve, and it is one of the lowest-volatility sectors. The other six holdings are income and municipal bond funds (BKT, VBF, NAN, MMU, PMM, EVN), which behave more like rate-sensitive credit than like the stock market. Rotating among them keeps the portfolio in low-beta assets at all times while still expressing a short-horizon reversion view about which one to own.",
      "There is no trend gate, no leverage, and no offensive branch. The strategy never holds growth equities or 3x ETFs, which is why its return is modest and its drawdown shallow relative to almost everything else in this library. The (29,32,1999) in the source symphony name refers to its parameters and the 1999 backtest start; this page documents that original long-history configuration."
    ],
    "signals": [
      {
        "name": "Lowest RSI(10) Defensive Selection",
        "tag": "rsi",
        "type": "Selection",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Ranks all seven candidate funds by 10-day RSI each day and holds the single lowest one. RSI is used as a relative beaten-down gauge rather than an absolute threshold, so the portfolio always rotates toward the most oversold defensive asset."
      },
      {
        "name": "Staples vs. Bond/Muni Rotation",
        "tag": "mean-reversion",
        "type": "Composition",
        "indicator": [],
        "description": "The candidate pool pairs consumer staples (XLP) with six income and municipal bond funds (BKT, VBF, NAN, MMU, PMM, EVN). Rotating among low-beta assets expresses a short-horizon mean-reversion view while keeping the strategy defensive at all times."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. The strategy holds a single unleveraged fund at a time, either consumer staples or an income/municipal bond fund. This is the source of its low {standard_deviation} volatility, the {lowest_volatility} in this library.",
      "backtest_limits": "Runs from 1999, one of the longest records here at about 27 years, spanning the dot-com crash, 2008, 2020, and the 2022 rate shock. Its modest Calmar of {calmar_ratio} reflects that steady, low-return profile rather than a period-specific fluke.",
      "signal": "A single daily RSI(10) ranking with no confirmation. The portfolio can rotate frequently between similar defensive funds, and the edge rests entirely on short-horizon mean reversion within a low-beta universe.",
      "concentration": "One fund at a time out of seven. Six of the seven are interest-rate-sensitive bond or municipal funds, so despite the diversified-looking pool the dominant risk is duration and credit, not equities.",
      "suitability": "Fits a capital-preservation sleeve or a low-volatility complement to an aggressive strategy, not a primary growth engine."
    },
    "author_note": "This is the original long-history version of the widely forked Safe Sectors or Bonds template (source symphony name 'Safe Sectors or Bonds (29,32,1999)'), whose 1999 start gives it the {longest_record} backtest in this library. It is featured as the original because dozens of later Composer symphonies rebuild the same lowest-RSI defensive rotation on shorter windows. Symphony ID: DtlEo2Y1DWR7hngZkxTB.",
    "tldr": {
      "thesis": "There are no conditions in this strategy at all. The entire logic is one filter: rank seven funds by 10-day RSI and hold the single most beaten-down one, every day. Six of those seven are closed-end funds and four of those are municipal income funds, so what looks like a diversified basket of safe havens is six bond funds and one equity ETF. The word safe describes the intent rather than the record: {standard_deviation} annualized volatility is the {lowest_volatility} in this library, and the {max_drawdown_abs} drawdown alongside it gives the {lowest_calmar} Calmar here.",
      "works_well_in": [
        "Equity selloffs that leave municipal bonds alone. Through the Q4 2018 selloff SPY fell 19.2% while MMU rose 8.8% and BKT 1.1%, and the reconstruction spread its days evenly across MMU, VBF, XLP and EVN.",
        "Falling rate environments, which is what municipal closed-end funds are levered to. Through the 2015 to 2016 China and oil decline SPY fell 12.2% while EVN rose 13.8%, PMM 10.4% and NAN 10.1%.",
        "Flights to quality. Across the 2011 downgrade selloff SPY fell 17.9% while MMU rose 8.3% and BKT 3.2%.",
        "Its one equity holding, in the periods staples lead. XLP is 20.1% of all capital deployed and the strongest leg here, compounding +226.4% across the 840 days the rules named it."
      ],
      "struggles_in": [
        "Rising rates, which hit every holding at once. Through the 2022 bear market all seven funds fell: PMM 29.5%, NAN 27.4%, EVN 26.4%, BKT 24.7%, VBF 23.9%, MMU 21.9% and XLP 10.6%.",
        "Liquidity crises, where closed-end fund discounts widen just when the underlying bonds are already falling. Across the COVID crash MMU fell 28.5%, PMM 28.4% and EVN 27.4%, against SPY's 33.7%.",
        "Bull markets, which it has no way to participate in. Through the 2023 AI bull SPY rose 26.7% while the best of these seven funds, NAN, rose 7.5% and XLP fell 0.4%.",
        "Trading friction. The holding changes on 1,563 of the 4,178 reconstructed days, about once every 2.7 trading days, and six of the seven instruments are closed-end funds rather than ETFs."
      ]
    },
    "assumptions": {
      "market": [
        "**The most beaten-down defensive asset is the one most likely to bounce.** That single idea is the entire strategy. There is no trend filter to say whether the beaten-down fund is in a dip or a decline.",
        "**A 10-day RSI is the right way to measure beaten-down.** One lookback, applied to all seven funds, with no confirmation and no second reading.",
        "**These seven funds are different enough to rotate between.** Four of them are municipal income closed-end funds and two more are other bond funds, and the record contains two windows in which all seven fell together.",
        "**Closed-end fund prices are tradeable signals.** A closed-end fund's price moves with both its underlying bonds and its discount to net asset value, so a low RSI here can mean the bonds fell, or that the discount widened, or both."
      ],
      "structural": [
        "**The tree contains zero conditional nodes.** One filter, seven assets, bottom one by 10-day RSI. Nothing else. There is no regime gate, no cash branch and no way to be out.",
        "**Six of the seven holdings are closed-end funds, and only XLP is an ETF.** BKT, NAN, MMU, PMM, EVN and VBF all trade at a discount or premium to net asset value, on volume far below a comparable ETF.",
        "**Turnover is very high, and it happens in the least liquid instruments in this library.** One allocation change every 2.7 trading days, 1,563 of them across the reconstructed span. None of the figures on this page carries a commission, a spread or a slippage assumption, and that omission is larger here than anywhere else.",
        "**The basket is less diversified than it looks.** NAN, MMU, PMM and EVN are all municipal income funds and BKT is a bond trust, so rotating into the most beaten-down defensive usually means rotating between near-identical instruments. In the 2022 bear market they fell 21.9% to 29.5% together.",
        "**{standard_deviation} annualized volatility is the {lowest_volatility} in this library, and a {calmar_ratio} Calmar is the {lowest_calmar}.** Those two facts sit either side of a {max_drawdown_abs} drawdown, which is what a low-volatility strategy looks like when its assets are correlated and it has nowhere to hide.",
        "**{annualized_rate_of_return} annualized ranks {rank_return} of {library_count} here and a {sharpe_ratio} Sharpe ranks {rank_sharpe}.** The worst single day in the record was {worst_day}.",
        "**Two of the seven legs barely earned anything.** MMU compounded +5.1% across 562 days held and NAN +13.8% across 517. No leg lost money, but the median one did little.",
        "**{backtest_days} trading days is the {longest_record} record in this library**, running from 1999. It shares both a naming convention and two of its holdings, XLP and VBF, with Ob Os Staple my Bonds, which is built on the same idea."
      ]
    },
    "regimes": [
      {
        "regime": "Equity selloff with municipals intact",
        "expected": "Strong",
        "why": "The basket is bond-heavy and largely uncorrelated with equities in an ordinary selloff, so it simply is not exposed to what is falling.",
        "example": "Q4 2018 selloff: SPY -19.2%, MMU +8.8%, BKT +1.1%, XLP -8.7%. The reconstruction spread its days across MMU, VBF, XLP and EVN at roughly 22% each."
      },
      {
        "regime": "Falling rates",
        "expected": "Strong",
        "why": "Municipal closed-end funds are leveraged holders of long-duration bonds, so a fall in yields moves them more than the bonds themselves.",
        "example": "2015 to 2016 China and oil decline: SPY -12.2%, EVN +13.8%, PMM +10.4%, NAN +10.1%. The reconstruction held VBF on 32% of days and XLP on 30%."
      },
      {
        "regime": "Flight to quality",
        "expected": "Strong",
        "why": "A shock that sends money into bonds is one where six of the seven holdings are on the receiving end of it.",
        "example": "2011 downgrade selloff: SPY -17.9%, MMU +8.3%, BKT +3.2%, VBF +1.3%."
      },
      {
        "regime": "Rising rates",
        "expected": "Poor",
        "why": "Every holding except XLP is a bond fund, and most of them are leveraged, so a rate rise has nowhere to rotate to.",
        "example": "2022 bear market: PMM -29.5%, NAN -27.4%, EVN -26.4%, BKT -24.7%, VBF -23.9%, MMU -21.9%, XLP -10.6%."
      },
      {
        "regime": "Liquidity crisis",
        "expected": "Poor",
        "why": "Closed-end fund discounts widen in a scramble for liquidity, so these funds fall by more than the bonds they hold, exactly when a defensive strategy is supposed to work.",
        "example": "COVID crash: MMU -28.5%, PMM -28.4%, EVN -27.4%, NAN -24.2%, against SPY's -33.7%."
      },
      {
        "regime": "Sustained bull market",
        "expected": "Poor",
        "why": "There is no equity exposure beyond consumer staples and no mechanism to add any, so a rising market is one the strategy watches.",
        "example": "2023 AI bull: SPY +26.7%, while the best of the seven, NAN, rose 7.5% and XLP fell 0.4%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. **No reconstructed return is quoted here, for the same reason as on Ob Os Staple my Bonds and more strongly.** The modelled path repeatedly returns more than any of its seven holdings, gaining 133.1% across 2012 to 2014 when the best of them returned 62.0%. That is what costless daily switching between correlated mean-reverting assets manufactures, and here the switching happens every 2.7 trading days in closed-end funds with real spreads. The regimes above are ranked from holdings and price moves alone. One further limit: the record on file covers {backtest_days} trading days from 1999, and the price history available for this reconstruction begins on 19 January 2010 and covers 4,178 of them, so the dot-com crash and the 2008 financial crisis are inside the strategy's record and outside this table."
  },
  {
    "slug": "tqqq-or-not-original",
    "name": "TQQQ or Not (Original)",
    "symphony_url": "https://app.composer.trade/symphony/g0J87gnk7SausotpUoCt/details",
    "symphony_id": "g0J87gnk7SausotpUoCt",
    "annualized_rate_of_return": 1.0744510681603754,
    "max_drawdown": -0.29685780703404663,
    "cumulative_return": 51081.958667,
    "calmar_ratio": 3.619413209628496,
    "sharpe_ratio": 2.002296287895746,
    "standard_deviation": 0.4024917617384938,
    "min": -0.19604642110280068,
    "mean": 0.0031980466684031956,
    "median": 0.00010906703980761989,
    "max": 0.5001159266353123,
    "trailing_one_month_return": 0.04595796042956435,
    "trailing_three_month_return": 0.06996619470648091,
    "trailing_one_year_return": 0.15723739929960368,
    "backtest_days": 3743,
    "description": "One of Composer's most-forked leveraged strategies (source name 'TQQQ or not/Pop'). A fast TQQQ RSI(10) above 79 puts the whole book in UVXY as an overbought fade; otherwise the portfolio is a 50/50 blend of two sleeves that run at once. One sleeve holds TQQQ (3x Nasdaq 100) unless a six-day crash or a bond-versus-equity regime read pushes it to cash, and the other is a 'Pop' ensemble of tiered RSI bots on QQQ, SMH and SPY that buy leveraged tech and semis (TQQQ, SPXL, SOXL) when oversold, short them (SQQQ, SOXS) or buy UVXY when overbought, and sit in cash (BIL) otherwise.",
    "tags": [
      "rsi",
      "momentum",
      "mean-reversion",
      "leveraged-etfs",
      "inverse-etfs",
      "vix-tiers",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "TQQQ or Not is the seed of a large family of hold-3x-Nasdaq-but-only-when-conditions-allow strategies, and this is its original long-history build (source name 'TQQQ or not/Pop'). It is not a single default-plus-overrides rule but a small ensemble. One gate sits on top: a fast TQQQ RSI(10) above 79 is read as overbought and puts the whole book in UVXY. Below that gate the portfolio splits 50/50 into two sleeves that run at the same time. The first, 'BlackSwan MeanRev BondSignal', holds TQQQ in a normal market but steps to cash or a volatility pop when a six-day TQQQ crash beyond -12%, a QQQ or TMF drawdown, or a bond-versus-equity regime read says conditions are hostile. The second, 'Pop', is a set of RSI pop-bots across QQQ, SMH and SPY that go long leveraged funds when they are oversold, short them or buy UVXY when overbought, and hold cash otherwise, with a VIXM volatility read switching between a defensive tiered version and a more aggressive one.",
      "Over a long, multi-cycle backtest that begins around 2011 it compounds at about {annualized_rate_of_return:0} annualized with a {max_drawdown_abs} max drawdown, a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar. That drawdown is notably shallow for a strategy whose upside comes from 3x ETFs, which is the whole appeal of being in TQQQ sometimes rather than always: the overbought fade and the crash and pop gates take it out of the way of the worst leveraged declines. The trade-off is complexity. Many interacting RSI, cumulative-return and cross-asset thresholds fit the historical record more tightly than a single rule would, so some of the backtest polish should be read as parameter tuning rather than durable edge."
    ],
    "how_it_works": [
      "The held universe is small: TQQQ, SPXL and SOXL (leveraged long tech, S&P and semis), SQQQ and SOXS (leveraged inverse), UVXY (volatility) and BIL (cash). One gate sits above everything: if TQQQ's 10-day RSI is above 79, the entire portfolio holds UVXY, treating a fast overbought reading as a pullback setup. When that gate is not triggered, the book is an equal-weight 50/50 blend of two sleeves that are evaluated independently, so on a typical day it can hold a mix such as half TQQQ and half cash. BND, SPY, IEF, TLT, QQQ, SMH, VIXM and TMF are used only as signals, never held.",
      "The first sleeve, 'BlackSwan MeanRev BondSignal', holds TQQQ unless something is wrong. If TQQQ's six-day cumulative return is below -12% it looks for a violent one-day rebound above 5.5% to capture in UVXY, and otherwise runs a small mean-reversion check that keeps TQQQ while it is deeply oversold (RSI(10) below 32) or while TMF's 10-day drawdown is contained, dropping to cash (BIL) if not. In a normal market it holds TQQQ only when QQQ is above its 25-day average and neither QQQ nor TMF is in a drawdown; when QQQ is below that average it defers to a bond-versus-equity regime read (a 60-day SPY RSI, BND versus SPY RSI, and IEF versus TLT RSI) that keeps TQQQ only if bonds are not clearly leading, and sits in cash otherwise.",
      "The second sleeve, 'Pop', is a set of RSI 'pop-bots'. A VIXM 10-day RSI above 70 switches it into a defensive '321 Pop' blend that runs three RSI tiers (10, 20 and 30-day) on both QQQ and SMH, going short (SQQQ or SOXS) when a tier is overbought, long leverage (TQQQ or SOXL) when it is oversold, and cash otherwise. Below that VIXM level it runs 'Pop Bot' and 'Double Popped' groups on TQQQ, SPXL, SOXL and SPY that fade overbought readings into UVXY, dip-buy oversold leverage, and confirm longs against the same 60-day SPY RSI and bond-versus-equity checks before holding TQQQ or falling back to cash. Because both sleeves and the 321 tiers are blended, the strategy frequently holds several positions at once rather than a single name."
    ],
    "signals": [
      {
        "name": "TQQQ RSI(10) Overbought Fade",
        "tag": "rsi",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "The primary override: TQQQ RSI(10) above 79 rotates out of leveraged tech into UVXY, treating a fast overbought reading as a pullback setup rather than trend continuation."
      },
      {
        "name": "Six-Day Crash and One-Day Pop Check",
        "tag": "mean-reversion",
        "type": "Threshold",
        "indicator": [
          "Return(6)",
          "Return(1)",
          "Drawdown(10)"
        ],
        "description": "In the first sleeve, when TQQQ's six-day cumulative return falls below -12% a pop branch captures a sharp one-day rebound (single-day gain above 5.5%) in UVXY, otherwise a small mean-reversion check holds TQQQ while it is very oversold or TMF's drawdown is contained, and drops to cash (BIL) if not."
      },
      {
        "name": "Cross-Asset Bond vs. Equity Regime Filter",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "RSI(10)",
          "RSI(60)"
        ],
        "description": "Both sleeves defer to relative RSI comparisons (BND vs SPY, IEF vs TLT) plus a 60-day SPY RSI trend to judge whether bonds or equities lead, keeping each sleeve in TQQQ only when bonds are not clearly leading and sitting in cash (BIL) otherwise."
      },
      {
        "name": "VIXM Volatility Gate and Pop-Bot Tiers",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)",
          "RSI(20)",
          "RSI(30)"
        ],
        "description": "A VIXM 10-day RSI above 70 switches the second sleeve into a defensive tiered '321 Pop' version, running 10, 20 and 30-day RSI tiers on QQQ and SMH that short (SQQQ, SOXS) when overbought and buy leverage (TQQQ, SOXL) when oversold; separately, 10-day max-drawdown reads on QQQ and TMF push the first sleeve to cash."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Upside comes from 3x ETFs (TQQQ, SPXL, SOXL) and it can hold inverse 3x funds (SQQQ, SOXS). The overbought fade and crash gates limit time spent in leverage during declines, which is why the max drawdown is moderate for this asset class.",
      "backtest_limits": "A genuinely long, multi-cycle window that begins around 2011 and covers 2018, 2020 and 2022. The {max_drawdown_abs} max drawdown and {calmar_ratio} Calmar are strong for a leveraged strategy, but the many tuned thresholds mean out-of-sample results may be softer than the backtest.",
      "signal": "A deep, nested decision tree with dozens of RSI, cumulative-return and cross-asset thresholds. This is powerful but hard to audit, and its behavior in a novel regime is less predictable than a single-rule trend filter.",
      "concentration": "Below the top overbought gate the book is a 50/50 blend of two sleeves, and the defensive Pop tier splits across six slots, so it often holds several positions at once rather than one name. That said, in its aggressive states both sleeves can land in leveraged tech at the same time, concentrating risk heavily.",
      "hedge": "UVXY and the inverse ETFs are the defensive states, both directional volatility or short bets rather than ballast, so the defense is itself a leveraged position."
    },
    "author_note": "Featured as the original of the widely forked TQQQ or Not family (source symphony name 'TQQQ or not/Pop'). Dozens of later Composer symphonies rebuild the same 'default to TQQQ, override on overbought, crash and regime signals' pattern. Symphony ID: g0J87gnk7SausotpUoCt.",
    "tldr": {
      "thesis": "314 nodes, 47 conditions and seven funds it can hold, and the answer to the question in the name is usually not. Treasury bills are 61.0% of all capital deployed; TQQQ is 33.4%. The structure is a mean-reversion engine bolted to a bond-signal filter, running two branches side by side, so it holds more than one position on 60% of days. It also contains a complete short side, SQQQ and SOXS, that the record never once reaches.",
      "works_well_in": [
        "Nasdaq uptrends with pullbacks to buy. TQQQ compounded an enormous gain across the 2,141 days the rules named it. Through 2012 to 2014 the reconstruction held TQQQ on 37% of days while TQQQ rose 442.6%.",
        "Volatility spikes. UVXY was held on 190 days and is the fastest-compounding leg here. Across the COVID crash the reconstruction held UVXY on 13% of days while UVXY rose 552.3%, and through the February 2018 spike on 17% of days while UVXY rose 181.4%.",
        "Sustained bear markets, by being absent from them. Through the 2022 bear market TQQQ fell 78.8% while the reconstruction sat in BIL on 76% of days.",
        "Semiconductor washouts, narrowly. SOXL was held on 151 days, reached only through oversold rungs, and compounded +1,565.0% across them."
      ],
      "struggles_in": [
        "Fast drawdowns that begin from an oversold reading, because the mean-reversion rungs buy into them. Through the 2025 spring drawdown the reconstruction held TQQQ on 33% of days and SOXL on 3% while TQQQ fell 56.8%.",
        "Bull markets that never pull back, since the entries it depends on need a dip to fire. Through 2024 TQQQ rose 66.7% while the reconstruction sat in BIL on 70% of days.",
        "Anything that would call for the short side, which does not exist in practice. SQQQ and SOXS are in the universe and were never held.",
        "Turnover. The allocation changed on 1,104 of {backtest_days} days, about once every 3.3 trading days, across 3x leveraged funds and a bill fund."
      ]
    },
    "assumptions": {
      "market": [
        "**An oversold leveraged fund is a buy and an overbought one is a top.** Nearly every rung in the tree is one of those two readings, applied to TQQQ, SPXL, SOXL, QQQ or SMH at lookbacks of 10, 20 and 30 days.",
        "**Bond momentum tells you whether to own stocks.** A comparison of BND's RSI against SPY's decides whether the strategy holds TQQQ or Treasury bills, and it appears six times in the tree. A second pair, IEF's 200-day RSI against TLT's, appears four times.",
        "**A 10-day drawdown in TMF says something about equities.** Two rungs read the recent drawdown of a 3x long-Treasury fund and route to bills when it exceeds 7%. That test decided 1,144 days, more than any other except the SPY trend readings.",
        "**Being in cash is an acceptable default.** Unlike most strategies in this library, the fallback here is Treasury bills rather than an equity position, and the record spends most of its life there."
      ],
      "structural": [
        "**The entire short side is unreachable, and the reason is structural.** SQQQ and SOXS are the only inverse funds in the universe and neither was ever held. The six rungs that lead to them sit inside a group entered only when VIXM's 10-day RSI is above 70, and the first thing that group asks is whether QQQ or SMH is overbought. A sustained volatility spike and an overbought Nasdaq do not occur together. The VIXM gate opened on 131 days; inside it those six rungs fired on none.",
        "**Two further rungs are shadowed by one above them.** A 10-day RSI above 80 on TQQQ reaches UVXY in two places, but the very top of the tree already catches anything above 79, so both decided zero days. Eight of the 47 conditions here decided nothing at all.",
        "**It answers its own question with no.** BIL is 61.0% of all capital deployed across 3,436 days. TQQQ is 33.4% across 2,141. The remaining three funds share 5.6% between them.",
        "**Forty-seven conditions over thirty distinct expressions.** BND's 20-day RSI against SPY's appears six times, SPY's 60-day RSI against 50 four times, and IEF's 200-day RSI against TLT's four times. A complete four-node subtree, labelled Double Pop Bot, is copied verbatim into five places.",
        "**It runs two branches at once.** Unlike most strategies here it holds more than one position on 60% of days: two on 2,064 days, three on 122 and four on 10.",
        "**The shallow drawdown is bought with time in cash.** {max_drawdown_abs} is the {shallowest_drawdown} among the {library_count} strategies in this library and {standard_deviation} annualized volatility the {lowest_volatility}, which is what holding Treasury bills most of the time produces. A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} and a {calmar_ratio} Calmar ranks {rank_calmar}.",
        "**The group name advertises a different backtest than the record.** The top-level group is labelled Popped Waves, 3 May 2017, 141% and 19%. The record on file covers {backtest_days} trading days from 2 February 2012 and reports {annualized_rate_of_return} at {max_drawdown_abs}.",
        "**The record covers {backtest_days} trading days from 2 February 2012.** The 2008 crisis is absent. None of the figures on this page carries a commission, a spread or a slippage assumption, and the worst single day in the record was {worst_day}."
      ]
    },
    "regimes": [
      {
        "regime": "Nasdaq uptrend with pullbacks",
        "expected": "Strong",
        "why": "The mean-reversion rungs need a dip to buy, and an uptrend that keeps offering them is the case the whole structure is built for.",
        "example": "2012 to 2014: TQQQ +442.6%, and the reconstruction held TQQQ on 37% of days and BIL on 57%."
      },
      {
        "regime": "Volatility spike",
        "expected": "Strong",
        "why": "The very first test in the tree reaches UVXY on an overbought TQQQ, so a spike that follows a strong run is caught before anything else runs.",
        "example": "COVID crash: UVXY +552.3%, TQQQ -69.8%. The reconstruction held UVXY on 13% of days and BIL on 49%."
      },
      {
        "regime": "Sustained bear market",
        "expected": "Strong",
        "why": "The bond-signal filters route to Treasury bills and keep it there, so a long decline is one the strategy mostly sits out.",
        "example": "2022 bear market: TQQQ -78.8%, and the reconstruction sat in BIL on 76% of days and held TQQQ on 20%."
      },
      {
        "regime": "Semiconductor washout",
        "expected": "Mixed",
        "why": "SOXL is reachable only through oversold rungs, so it is bought at extremes and held briefly. It worked over the days it was named, but 151 days is a thin base.",
        "example": "SOXL was held on 151 of {backtest_days} days and compounded +1,565.0% across them, on 0.9% of all capital deployed."
      },
      {
        "regime": "Bull market with no pullbacks",
        "expected": "Poor",
        "why": "Entries depend on oversold readings, so a market that rises without dipping leaves the strategy in Treasury bills watching it.",
        "example": "2024: TQQQ +66.7%, while the reconstruction sat in BIL on 70% of days and held TQQQ on 26%."
      },
      {
        "regime": "Fast drawdown from an oversold reading",
        "expected": "Poor",
        "why": "The mean-reversion rungs buy a beaten-down leveraged fund, and a decline that keeps going is bought into repeatedly.",
        "example": "2025 spring drawdown: TQQQ -56.8%, SOXL -73.7%. The reconstruction held TQQQ on 33% of days and SOXL on 3%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which funds the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. No reconstructed return is quoted on this page. The allocation changes about once every 3.3 trading days across 3x leveraged funds, and a costless model of that path would say more about the absence of costs than about the strategy, so the regimes above are ranked from holdings and price moves alone. Holdings shares here do not sum the way they do on a single-position strategy, because this one holds two or more funds on 60% of days. The reconstruction covers {backtest_days} trading days from 2 February 2012 to 27 August 2026, matching the backtest window on record."
  },
  {
    "slug": "beta-ballers-original",
    "name": "Beta Ballers (Original)",
    "symphony_url": "https://app.composer.trade/symphony/mlgAKFuUIPZiCT0aV7ho/details",
    "symphony_id": "mlgAKFuUIPZiCT0aV7ho",
    "annualized_rate_of_return": 6.578895904091663,
    "max_drawdown": -0.782901731701056,
    "cumulative_return": 1646568.591493,
    "calmar_ratio": 8.40322052909158,
    "sharpe_ratio": 2.5733371402848886,
    "standard_deviation": 0.9557045355796889,
    "min": -0.23488161593536305,
    "mean": 0.009759325303753707,
    "median": 0.0031923241191645912,
    "max": 0.5815548327178819,
    "trailing_one_month_return": 0.20435759383880203,
    "trailing_three_month_return": 0.1379693693281827,
    "trailing_one_year_return": -0.2652163949271744,
    "backtest_days": 1780,
    "description": "The original Beta Baller + TCCC build, one of the most-forked names in the Composer community, with roughly 200 symphonies in the database sharing the Beta Baller name. It is a large, daily-rebalanced regime-switching machine trading a 33-instrument universe of leveraged, inverse, bond, commodity, currency and volatility ETFs, leaning more on buy-the-dip mean reversion in leveraged funds than on momentum, with layered trend, interest-rate and volatility gates that pull it toward defense when conditions turn. Best treated as a showcase of how far community regime-switching can be pushed, not a set-and-forget allocation.",
    "tags": [
      "rsi",
      "momentum",
      "mean-reversion",
      "leveraged-etfs",
      "inverse-etfs",
      "vix-tiers",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Strip away the complexity and Beta Ballers is mostly a buy-the-dip bet on leveraged funds: when a high-beta ETF sells off, it tends to buy the weakest recent performer expecting a bounce, and it wraps that core idea in layers of trend, interest-rate and volatility gates that pull it into inverse funds, bonds, commodities or volatility when conditions turn hostile. Despite the aggressive name it is more mean-reversion than momentum, with more of its selection steps picking the weakest recent performer than the strongest. That same density of branches and hand-tuned thresholds is the catch, making it powerful in the conditions it was shaped around but genuinely hard to reason about, and impossible to treat as a simple black box.",
      "The headline numbers are extraordinary, and they deserve equal skepticism. Since its December 2019 backtest start it shows about {annualized_rate_of_return:0} annualized against a {max_drawdown_abs} max drawdown, a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar. Three cautions dominate. The drawdown is brutal, meaning you would have had to sit through losing more than three-quarters of the account at the worst point; the backtest window opens right before the 2020 to 2021 leveraged bull run and leans heavily on it, while the trailing one-year return here is negative; and the sheer number of tuned branches makes overfitting a genuine risk rather than a footnote. Treat it as the seed concept behind a large family and a study in aggressive design, not a recommendation to deploy capital as it stands."
    ],
    "how_it_works": [
      "Beta Ballers rebalances daily across a 33-instrument held universe: leveraged long equity (TQQQ, UPRO, SPXL, SOXL, TECL, QLD, MVV, USD, CURE), unleveraged sector and international equity (PUI, EEM, EFA, EPI, EWZ), inverse equity (SQQQ, SPXS, SPXU, SOXS, TECS), volatility (UVXY, VIXY), treasuries and cash (TMF, TMV, AGG, SHY, BIL), commodities and energy (UCO, ERX, DBC, GLD) and currencies (UUP, EUO, YCS). TLT, IEF, HIBL and SPY appear only as signals, never held. The single top-level switch compares the 7-day RSI of BIL against IEF; the branch where BIL is relatively stronger is tiny (buy volatility if SPY is overbought, otherwise hold SOXL), and almost the entire tree lives in the other branch.",
      "That main branch runs a cascade of gates. It first checks the S&P for stress: a 6-day SPY RSI below 27 is treated as extreme oversold (going long leveraged, or short via SOXS/SQQQ depending on a SHY-versus-HIBL RSI check), and a 10-day SPY RSI below 30 triggers a dip-buy that takes the worst 5-day performer from a leveraged basket. Failing those, it reads volatility through UVXY's 10-day RSI, holding UVXY outright between the 74 and 84 tiers and dropping into a large 'bear market / high inflation' sub-tree above 84 and, in the normal case, below 74. That sub-tree is driven by interest rates: TLT relative to its 200-day average and the sign of TLT's 20-day return split it into rising-rate baskets (favoring TMV) and falling-rate baskets (favoring TMF), and inside each, a 210-day EMA versus 360-day SMA of SPY plus a SPY-versus-DBC trend comparison route between offensive leveraged baskets and defensive ones.",
      "Positions are chosen by 74 filter steps that rank a small pool over 5 to 22-day windows of moving-average return, cumulative return or RSI and take a single name. Most of them, 46 of 74, select the bottom of the pool (the weakest recent performer), so the engine is more contrarian dip-buying than trend-chasing, with 28 momentum-style top picks alongside. Tactical overlays recur throughout the tree: a TQQQ 11-day RSI above 77 flips to UVXY as an overbought fade (8 times), a TQQQ 10-day RSI below 30 forces a dip-buy, a 6-day TQQQ crash beyond -10% paired with a one-day pop above 5.5% buys UVXY, a 2-day SPY drop of -2% and an SPXU-6-day-versus-UPRO-3-day comparison flag crashes, and 'Defense | Modified' groups compare the 20-day standard deviation of DBC against SPY to decide when to sit in bonds, gold, cash-like SHY and BIL, or inverse funds."
    ],
    "signals": [
      {
        "name": "BIL vs. IEF RSI Switch",
        "tag": "rsi",
        "type": "Trend",
        "indicator": [
          "RSI(7)"
        ],
        "description": "A 7-day RSI comparison of BIL (cash) against IEF (treasuries) is both the top-level switch and the single most-repeated condition in the tree (15 uses). At the top it gates a tiny branch; deeper in the tree it is the recurring offense-versus-defense toggle that picks between leveraged and defensive baskets."
      },
      {
        "name": "TLT Interest-Rate Regime",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)",
          "Return(20)"
        ],
        "description": "The large sub-tree that holds most of the logic is driven by rates: TLT against its 200-day moving average, and the sign of TLT's 20-day return, split it into rising-rate baskets (favoring 3x short treasuries, TMV) and falling-rate baskets (favoring 3x long treasuries, TMF)."
      },
      {
        "name": "Mean-Reversion and Momentum Rotations",
        "tag": "mean-reversion",
        "type": "Selection",
        "indicator": [
          "MA return",
          "RSI",
          "Return(5)"
        ],
        "description": "74 filter steps rank small pools by 5 to 22-day moving-average return, cumulative return or RSI and take a single name. 46 of the 74 pick the weakest performer (buy-the-dip mean reversion) and 28 pick the strongest (momentum), so the engine leans contrarian rather than trend-chasing."
      },
      {
        "name": "TQQQ Overbought/Crash Gates and UVXY Tiers",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(11)",
          "RSI(10)",
          "Return(6)"
        ],
        "description": "Tactical overlays layered across the tree: TQQQ RSI(11) above 77 flips to UVXY (8 uses) and RSI(10) below 30 forces a dip-buy, a six-day TQQQ crash beyond -10% with a one-day pop above 5.5% buys UVXY, and UVXY's own 10-day RSI tiers at 74 and 84 gate volatility exposure."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "The offensive baskets are built largely from leveraged ETFs, mostly 3x (TQQQ, UPRO, SPXL, SOXL, TECL, TMF, TMV) with some 2x (QLD, MVV, USD, UCO, ERX, EUO, YCS), and even the defensive rotations often land in leveraged inverse or 3x-bond instruments. That is what produces both the {annualized_rate_of_return:0} annualized figure and the roughly {max_drawdown_abs:0} max drawdown.",
      "backtest_limits": "The record begins in December 2019, so it is dominated by the 2020 to 2021 leveraged bull market and does not include a full pre-2020 cycle. The trailing one-year return in this refresh is negative, a reminder that the headline annualized number is period-driven.",
      "signal": "A very large, deeply nested tree with dozens of branches and tuned thresholds. This flexibility is its strength in-sample and its overfitting risk out-of-sample; behavior in a genuinely new regime is hard to predict.",
      "concentration": "Despite touching 30-plus tickers, the strategy holds only one or a few sleeves at a time via its bottom-1 and top-1 selection steps, so daily concentration is high.",
      "hedge": "Defensive states include 3x inverse ETFs, TMF, GLD, AGG, SHY and BIL, a genuine mix, but the inverse and 3x-bond options are directional leveraged bets rather than pure ballast."
    },
    "author_note": "The original Beta Baller + TCCC collaborative build (source symphony version V3.0.2, backtest dated 1 December 2019), featured as the original of roughly 200 forked variants that share the Beta Baller name. The source symphony credits a group of community authors (Deez, BrianE, HinnomTX, DereckN, Garen, DJKeyhole, comrade). Its marketing name advertises a much higher no-fee return; the metrics shown here are Composer's standard backtest with slippage and fees applied. Symphony ID: mlgAKFuUIPZiCT0aV7ho.",
    "tldr": {
      "thesis": "The most extreme strategy in this library at both ends. {annualized_rate_of_return} annualized is the {highest_return} of the {library_count} here and {standard_deviation} annualized volatility is the {highest_volatility}, over a {backtest_days} day record that is the {shortest_record}. It can hold 33 funds, nearly all of them 3x leveraged, and it switches between them about every 2.3 trading days. It has also returned {trailing_one_year_return} over the trailing year, the {worst_trailing_year} of any strategy here. Of its 93 conditions, 51 decided nothing at all.",
      "works_well_in": [
        "Semiconductor uptrends, which is what it is really built around. SOXL is 27.8% of all capital deployed across 472 days and compounded an enormous gain across them. Through the 2023 AI bull SOXL rose 237.8% and the reconstruction held it on 26% of days.",
        "Leveraged melt-ups. Through the 2021 melt-up SOXL rose 121.9% and UPRO 107.1%, and the reconstruction held SOXL on 57% of days and UPRO on 11%.",
        "Volatility spikes. UVXY was held on 78 days and compounded +3,905.7% across them. Across the COVID crash UVXY rose 552.3% and the reconstruction held it on 30% of days alongside SOXL on 35%.",
        "Recoveries off a low, where it goes straight back into 3x semiconductors. Across the COVID recovery SOXL rose 185.1% and the reconstruction held it on 59% of days."
      ],
      "struggles_in": [
        "The last twelve months. {trailing_one_year_return} is the {worst_trailing_year} trailing year of the {library_count} strategies here, against the {highest_return} annualized figure in the same list.",
        "Bull markets that leave semiconductors behind. Through 2024 SPY rose 25.6% while SOXL fell 1.8% and TMF fell 34.6%, and those two were the reconstruction's largest holdings in that window at 24% and 25% of days.",
        "Fast drawdowns. Through the 2025 spring drawdown SOXL fell 73.7% and TECL 62.0%, and the reconstruction held those two on 26% and 24% of days.",
        "Its own bearish side. The four inverse funds it actually held all lost money across the days the rules named them, SOXS worst at -71.9% over 147 days, and SOXS is the fourth largest position in the strategy."
      ]
    },
    "assumptions": {
      "market": [
        "**Bond momentum is the master switch.** The root test compares BIL's 7-day RSI against IEF's, and it decided 267 days on its own. When it is true the strategy is in SOXL 89.1% of the time; when false, the other 92 conditions divide the remaining days between 27 funds.",
        "**More leverage is the answer to almost every reading.** Twenty-one of the 33 holdable funds are leveraged or inverse, and there is no meaningful cash position anywhere: BIL was held on 11 days out of {backtest_days}.",
        "**Short lookbacks measure everything.** RSI at 6, 7, 10, 11 and 13 days, cumulative return over 1, 2, 3 and 6 days, moving-average return over 5 and 20. The two slow readings, a 210-day exponential average against a 360-day average, sit deep in the tree rather than at the top.",
        "**Commodity volatility says something about equities.** Two branches compare DBC's 20-day return volatility against SPY's, or test DBC's own volatility against a fixed level, and use the answer to choose between a basket of 3x bull funds and a basket of 3x bear funds."
      ],
      "structural": [
        "**Fifty-one of the 93 conditions decided zero days.** More than half the tree is unreachable in practice, and reading it gives no indication of which half.",
        "**The root test is written into the tree fifteen times, and fourteen of those copies are dead by construction.** BIL's 7-day RSI against IEF's is the first thing the strategy asks. Any day on which it is true is resolved at the top, so every deeper copy of the same test can only ever see days on which it is false. All fourteen followed zero days.",
        "**Ninety-three conditions over twenty-one distinct expressions.** Beyond the root test, an exponential-average comparison, a SPXU against UPRO return comparison and a TQQQ overbought test each appear eight times, and five more expressions appear six times each.",
        "**Five of the 33 holdable funds were never held**: MVV, PUI, QLD, SPXL and SPXU. Two of those, SPXL and SPXU, are the 3x long and 3x short S&P funds.",
        "**The bearish legs lost money.** SOXS compounded -71.9% across 147 days held, and SPXS, TECS and SQQQ each lost a little across their own days. SOXS alone is 8.6% of all capital deployed.",
        "**Turnover is one allocation change every 2.3 trading days**, on 754 of {backtest_days} days, in a universe that is almost entirely 3x leveraged funds. None of the figures on this page carries a commission, a spread or a slippage assumption, and that omission matters more here than on any other page in this library.",
        "**The name advertises a backtest the record does not show.** The top-level group is labelled with an AR of 8,962.9% and a drawdown of 32.3%, dated 1 December 2019. The record on file starts twelve days earlier and reports {annualized_rate_of_return} annualized with a drawdown of {max_drawdown_abs}.",
        "**The record covers {backtest_days} trading days from 20 November 2019**, the sixth shortest here, and it contains one bear market. {max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library and the worst single day in the record was {worst_day}. A {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar both rank 5th, which is what an enormous return divided by an enormous risk produces."
      ]
    },
    "regimes": [
      {
        "regime": "Semiconductor uptrend",
        "expected": "Strong",
        "why": "SOXL is where the root test sends it and where more than a quarter of all capital went. A rising semiconductor sector is the case the whole structure resolves toward.",
        "example": "2023 AI bull: SOXL +237.8%, TECL +211.9%, SPY +26.7%. The reconstruction held SOXL on 26% of days and TMF on 17%."
      },
      {
        "regime": "Leveraged melt-up",
        "expected": "Strong",
        "why": "With bonds leading bills and no overbought reading to interrupt, the strategy is a 3x position for weeks at a time.",
        "example": "2021 melt-up: SOXL +121.9%, UPRO +107.1%, SPY +30.5%. The reconstruction held SOXL on 57% of days and UPRO on 11%."
      },
      {
        "regime": "Volatility spike",
        "expected": "Strong",
        "why": "An overbought SPY reading sits second in the tree and routes straight to a volatility fund, so a spike that follows a strong run is caught before anything else runs.",
        "example": "COVID crash: UVXY +552.3%, SOXL -78.6%, SPY -33.7%. The reconstruction held UVXY on 30% of days and SOXL on 35%."
      },
      {
        "regime": "Rising rates",
        "expected": "Mixed",
        "why": "It can hold TMV, the 3x short Treasury fund, and it did. But it also held TMF, the 3x long, and SOXL through the same stretch, so the rate call was one position among several going the other way.",
        "example": "2022 bear market: TMV +140.7%, TMF -68.8%, SOXL -89.8%. The reconstruction spread its days across SOXL 19%, SOXS 16%, TMV 16% and EWZ 8%."
      },
      {
        "regime": "Bull market where semiconductors lag",
        "expected": "Poor",
        "why": "The structure funnels toward 3x semiconductors and long Treasuries, so a year in which the index rises while both of those fall is one it has no route through.",
        "example": "2024 bull: SPY +25.6%, SOXL -1.8%, TMF -34.6%. Those two were the reconstruction's largest holdings, on 24% and 25% of days."
      },
      {
        "regime": "Fast drawdown",
        "expected": "Poor",
        "why": "Short lookbacks re-enter leveraged funds inside a decline, and the inverse funds it switches to have lost money over the days it has held them.",
        "example": "2025 spring drawdown: SOXL -73.7%, TECL -62.0%, SOXS +171.8%. The reconstruction held TMF on 29% of days, SOXL on 26%, TECL on 24% and SOXS on 18%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which fund the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. **No reconstructed return is quoted here, and on this page the reason is stark.** The modelled path returns 21,195.5% across the 195 trading days of the 2022 bear market and 959.6% across the 23 days of the COVID crash. Those are not results; they are what a costless model produces when it is allowed to switch between 3x leveraged funds every 2.3 trading days with perfect timing and no spread. The regimes above are ranked from holdings shares and price moves alone. Every window in the table sits inside the strategy's own record, which runs {backtest_days} trading days from 20 November 2019 to 27 August 2026."
  },
  {
    "slug": "rains-unified-best-signals",
    "name": "Rain's Unified Best Signals (Original)",
    "symphony_url": "https://app.composer.trade/symphony/sEUgeRfSayPbBh8mJxSy/details",
    "symphony_id": "sEUgeRfSayPbBh8mJxSy",
    "annualized_rate_of_return": 4.323149194540391,
    "max_drawdown": -0.2736747073306436,
    "cumulative_return": 22750.594105,
    "calmar_ratio": 15.796670568162234,
    "sharpe_ratio": 3.060608463058367,
    "standard_deviation": 0.6042286632302958,
    "min": -0.2156777302084929,
    "mean": 0.007338521271051933,
    "median": 0.0029159157430482807,
    "max": 0.5462990796086045,
    "trailing_one_month_return": 0.14912277277887576,
    "trailing_three_month_return": 0.3130413478161862,
    "trailing_one_year_return": 1.3894453229716026,
    "backtest_days": 1511,
    "description": "A grand unified ensemble by Rain that blends the 'best signals' of several well-known Composer strategies, TQQQ For The Long Term, The Holy Grail, KMLM Fund Surfing, Garen Phillips' Buy the Dips, and a Safe Sectors defensive rotation, into a single always-hedged system. An aggressive leveraged-Nasdaq frontrunner sits on top, rotating into volatility hedges when the market overheats and catching oversold dips, before handing off to the unified core. It is built for investors who want broad, leveraged tech exposure diversified across many independent, community-tested signals rather than any single rule.",
    "tags": [
      "rsi",
      "momentum",
      "leveraged-etfs",
      "inverse-etfs",
      "200d-ma",
      "managed-futures",
      "vix-tiers",
      "mean-reversion",
      "original"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Stripped to its essence, Rain's Unified Best Signals is a diversified, permanently-hedged bet on leveraged US tech that refuses to lean on any one signal. It stacks a large number of independent community strategies, TQQQ For The Long Term, The Holy Grail, KMLM Fund Surfing, Garen Phillips' dip-buyer, and a Safe Sectors bond rotation, and equal-weights them so that trend, momentum, mean-reversion, and managed-futures signals all vote at once. A VIX 'frontrunner' layer sits in front, stepping into UVXY or VIXY the moment several indices reach overbought RSI extremes, and a defensive 'Safe Sectors or Bonds' rotation absorbs capital whenever the leveraged sleeves stand down. The idea is that blending many proven signals smooths the ride and keeps the drawdown far shallower than any single leveraged strategy would.",
      "The backtested numbers are extraordinary and unusually well-balanced: {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown that is remarkably shallow for {standard_deviation:0} volatility and heavy 3x exposure. Three cautions matter. First, the backtest is short, roughly 5.7 years, and only went out-of-sample in November 2025, so almost the entire record is an in-sample fit spanning the 2022 bear and the 2023 to 2025 AI bull, a stretch unusually kind to hedged dip-buyers. Second, the sheer complexity, dozens of stacked, individually-tuned thresholds, carries real overfitting risk: an ensemble this large can fit its own window more tightly than it generalizes. Third, it is still a leveraged system, so the shallow historical drawdown should be read as a property of a favourable, mostly in-sample window rather than a guarantee. Best understood as an ambitious attempt to diversify signal risk within leveraged tech, whose spectacular ratios deserve heavier discounting than a long, out-of-sample record would."
    ],
    "how_it_works": [
      "Rain's Unified Best Signals is organized as an 'Aggressive Leveraged VIX/Long Frontrunner' wrapped around a large unified core. The frontrunner runs first as a ladder of overbought checks: if SPY RSI(10) exceeds 80, TECL exceeds 79, XLP exceeds 77.5, QQQ exceeds 79, or QQQE exceeds 79, the strategy steps into a volatility hedge, UVXY at the most extreme readings and VIXY at the milder ones. If nothing is overbought, it checks for a deep oversold dip: when TQQQ RSI(10) is below 31 it buys SOXL if SMH RSI(10) is below 23, TECL if QQQ RSI(10) is below 27, and otherwise routes through a 'Check With Bonds' gate that compares AGG against SH to pick either the defensive 'Safe Sectors or Bonds' basket or TECL. Only when neither the overbought ladder nor the oversold dip fires does the frontrunner hand off to the unified core.",
      "The core, named in the symphony as 'Rain's Unified Signals: TQQQ FTLT, Holy Grail & KMLM,' is an equal-weight blend of two parallel sub-strategies: one gated on SPY's 200-day moving average and one on TQQQ's 200-day moving average. Each runs the same modules. A 'Bull Cross' (price above the 200-day MA while the 3-day average is still below it, a fresh crossover) selects the top 2 by RSI(10) from {TQQQ, TECL, SPXL, TMF}; a 'Bear Cross' selects the top 2 from {SQQQ, TECS, SPXU, TMF, TMV}. In an established uptrend above the 200-day MA, the core stacks several named community modules, 'SPY on Bonds' (20-day AGG RSI vs 60-day SH RSI, plus an HYG-vs-SPY check), 'SPY on Staples' (20-day XLP RSI vs 20-day SH RSI), Garen Phillips' 'Buy the Dips' (QQQ 5-day return below -6%), and 'KMLM Fund Surfing', each of which either commits to TQQQ-led leveraged sleeves or steps aside to the defensive basket.",
      "'KMLM Fund Surfing' is the recurring regime switch: when XLK's 10-day RSI is above KMLM's (tech momentum beating managed futures), the module holds a TQQQ-heavy sleeve blended with TECL and SOXL; when KMLM leads, it rotates to the defensive basket or shorts through SQQQ and a {SQQQ, TECS, SOXS} sleeve. Below the 200-day moving average, each sub-strategy drops into 20-day SMA blocks on QQQ and TQQQ that use 10-day IEF vs 20-day PSQ RSI and a TQQQ 10-day return above 15% blow-off check to choose between TQQQ, SQQQ, and defense, with a deep-bear branch (QQQ 60-day return below -12%) comparing 15-day AGG RSI against TQQQ and QQQ. The defensive leaf throughout is 'Safe Sectors or Bonds,' a filter that buys the single lowest-RSI(10) name from {BSV, TLT, LQD, VBF, XLP, UGE, XLV, XLU}, a mean-reversion rotation across bonds and low-volatility sectors; its most recent selection, utilities (XLU), made up the bulk of the portfolio alongside a TQQQ sleeve."
    ],
    "signals": [
      {
        "name": "KMLM Fund Surfing (XLK vs KMLM RSI)",
        "tag": "managed-futures",
        "type": "Trend",
        "indicator": [
          "RSI(10)"
        ],
        "description": "The core regime switch, reused across the ensemble: XLK RSI(10) > KMLM RSI(10) (tech momentum beating managed futures) commits to a TQQQ-led leveraged sleeve with TECL and SOXL. When KMLM leads, the module rotates to the defensive basket or shorts via SQQQ and a {SQQQ, TECS, SOXS} sleeve."
      },
      {
        "name": "VIX Overbought Frontrunner",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "A ladder of RSI(10) ceilings across SPY (>80), TECL (>79), XLP (>77.5), QQQ (>79) and QQQE (>79). Any breach steps the whole portfolio into UVXY at the most extreme readings or VIXY at milder ones, front-running froth before the core logic runs."
      },
      {
        "name": "Dual 200-Day MA Regime (SPY + TQQQ)",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(200)"
        ],
        "description": "The unified core equal-weights two sub-strategies, one gated on SPY's 200-day MA and one on TQQQ's 200-day MA, each with fresh-crossover Bull Cross and Bear Cross momentum baskets. Running both references diversifies the trend signal across the broad market and leveraged Nasdaq."
      },
      {
        "name": "Safe Sectors or Bonds Rotation",
        "tag": "mean-reversion",
        "type": "Selection",
        "indicator": [
          "RSI(10)"
        ],
        "description": "The recurring defensive leaf: a filter that buys the single lowest-RSI(10) name from {BSV, TLT, LQD, VBF, XLP, UGE, XLV, XLU}. A mean-reversion rotation across bonds and low-volatility sectors that absorbs capital whenever the leveraged sleeves stand down; utilities (XLU) was its most recent pick."
      },
      {
        "name": "Bond and Staples Momentum Gates",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(10)",
          "Return(60)",
          "MA return(15)"
        ],
        "description": "Relative-strength gates decide whether the leveraged sleeves engage: 20-day AGG vs 60-day SH, 10-day IEF vs 20-day PSQ, 20-day XLP vs 20-day SH, 15-day AGG vs TQQQ/QQQ, and HYG vs SPY. Strong bond or staples momentum routes to defense; weak bond momentum clears the way for TQQQ-led sleeves."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "The risk-on sleeves are 3x leveraged funds, TQQQ, TECL, SPXL and SOXL, with SQQQ, TECS, SPXU and SOXS on the short side and TMF/TMV on leveraged Treasuries. Even so, its max drawdown is one of the shallowest among the leveraged strategies here, a consequence of the ensemble's constant hedging rather than of low exposure.",
      "backtest_limits": "The record is short, roughly 5.7 years, and only went out-of-sample on 8 November 2025, so nearly the entire backtest is an in-sample fit. It spans the 2022 bear and the 2023 to 2025 AI bull, a window unusually favourable to hedged, dip-buying leveraged strategies, and does not reach the 2008 or 2020 crashes. The exceptional Calmar and Sharpe should be read against that short, mostly in-sample window.",
      "signal": "This is among the most complex trees in the library: an overbought VIX frontrunner over a two-way 200-day-MA core that itself stacks TQQQ FTLT, Holy Grail, KMLM Fund Surfing, Garen Phillips' dip-buyer and a Safe Sectors rotation. Diversifying across many signals is the whole thesis, but dozens of individually-tuned thresholds also make the strategy hard to audit by hand and raise the odds that some of its edge is fitted to the test window.",
      "hedge": "Defensive states are plentiful: UVXY and VIXY volatility hedges, SQQQ/TECS/SPXU/SOXS inverse sleeves, TMF/TMV on Treasuries, and the 'Safe Sectors or Bonds' rotation across BSV, TLT, LQD, VBF, XLP, UGE, XLV and XLU. The inverse and leveraged-bond legs are directional bets rather than pure ballast, but the safe-sector rotation is genuine defensive breadth.",
      "concentration": "Twenty instruments are reachable, and the equal-weighting spreads capital across many signals. In practice the portfolio still concentrates when the defensive rotation and a leveraged sleeve agree, the most recent holdings were dominated by utilities (XLU) alongside a TQQQ position."
    },
    "author_note": "The source symphony is named Rain's Unified \"Best Signals\". Its internal group names credit the strategies it unifies, TQQQ FTLT, The Holy Grail, KMLM Fund Surfing, and 'A Better Buy the Dips Nasdaq by Garen Phillips | Safe Sectors Mod'. Backtest covers about 5.7 years ({backtest_days} trading days) and went out-of-sample on 2025-11-08; all metrics reflect that mostly in-sample window. Symphony ID: sEUgeRfSayPbBh8mJxSy.",
    "tldr": {
      "thesis": "This is not one strategy, it is a weighted blend of several, and it names them. Inside the tree are groups labelled TQQQ FTLT, Holy Grail, KMLM Fund Surfing, Safe Sectors or Bonds and A Better Buy the Dips Nasdaq, each carrying its own weight, four of which have their own pages in this library. Because the sleeves run side by side, it holds more than one fund on 77.8% of days and frequently holds both TQQQ and SQQQ at once. A {sharpe_ratio} Sharpe is the {highest_sharpe} of the {library_count} strategies here and a {calmar_ratio} Calmar the {highest_calmar}, and that result rests on a {backtest_days} day record beginning in December 2020.",
      "works_well_in": [
        "Nasdaq uptrends. TQQQ is 30.4% of all capital deployed and TECL 16.5%. Through the 2023 AI bull TQQQ rose 204.9% and TECL 211.9%, and the reconstruction held them on 32% and 15% of days.",
        "Bear markets, because a sleeve of it is short. SQQQ was held on 354 days and compounded +892.2% across them. Through the 2022 bear market SQQQ rose 120.7% while TQQQ fell 78.8%, and the reconstruction held SQQQ on 36% of days and TQQQ on 21%.",
        "Bull markets that leave semiconductors behind, which the leveraged single-sector strategies here struggle with. Through 2024 SOXL fell 1.8% while TQQQ rose 66.7% and TECL 47.5%, and the reconstruction held those two on 29% and 20% of days.",
        "Choppy stretches where no single signal is right. Holding several sleeves at once is what produces {max_drawdown_abs}, the {shallowest_drawdown} drawdown in this library, at an annualized return that ranks {rank_return}."
      ],
      "struggles_in": [
        "Anything the record has not seen. It begins 16 December 2020, so the COVID crash, the February 2018 spike and every earlier crisis fall outside it. The {backtest_days} day window is the fifth shortest here.",
        "Fast drawdowns, where the sleeves cancel. Through the 2025 spring drawdown the reconstruction held TECL on 25% of days and SQQQ on 24% at the same time, while those two moved -62.0% and +103.6%.",
        "Its volatility leg, which has not paid. UVXY compounded +30.8% across the 65 days it was held, against VIXY's +296.0% across its own 65, and the record contains no volatility spike on the scale the ladder at the top of the tree is built for.",
        "Trading friction. The allocation changed on 983 of {backtest_days} days, about every 1.5 trading days, and a blend rebalances whenever any one of its sleeves moves."
      ]
    },
    "assumptions": {
      "market": [
        "**No single signal is trustworthy, but several together are.** This is the premise of the whole design. Rather than choosing between a 200-day trend filter, a bond momentum comparison and a managed-futures crossover, it weights all of them and holds the result.",
        "**A 200-day moving average defines the top-level regime, twice over.** SPY against its 200-day average decided 993 days and TQQQ against its own decided 905, and each opens a near-identical half of the tree.",
        "**Bond and credit momentum picks the equity sleeve.** AGG's 20-day RSI against SH's 60-day appears nine times and decided 744 days at its busiest site. Staples against SH, IEF against PSQ and HYG against SPY do similar work elsewhere.",
        "**Managed futures are the conflict check.** A comparison of XLK's 10-day RSI against KMLM's appears ten times, in groups explicitly labelled Conflict Check, and is used to decide whether two sleeves agree before committing.",
        "**An overbought reading anywhere means buy volatility.** The first ladder in the tree tests SPY, TECL, XLP, QQQ, VTV, XLF and XLY for a 10-day RSI above roughly 80 and routes to UVXY or VIXY on any of them."
      ],
      "structural": [
        "**It is a blend, and the components are separately readable.** The named groups include TQQQ FTLT, Holy Grail, KMLM Fund Surfing and Safe Sectors or Bonds. The Holy Grail (Original), TQQQ For The Long Term (Original), Simon's KMLM Switcher (Original) and Safe Sectors or Bonds (Original) all have pages in this library, so the parts can be read against the whole.",
        "**The blend outranks every one of its named components on both risk-adjusted measures, and the comparison is not like for like.** Its {sharpe_ratio} Sharpe is the {highest_sharpe} of the {library_count} here and its {calmar_ratio} Calmar the {highest_calmar}, and each of those four has a lower Sharpe on its own page. But three of the four are measured over much longer records that include the COVID crash and this one is not, so part of the gap is a difference in windows rather than in design.",
        "**Almost none of the tree is dead, which is unusual.** Of 84 conditions only 6 decided zero days, over 36 distinct expressions. All 20 holdable funds were held at least once. Several other strategies in this library carry large unreachable branches; this one does not.",
        "**It holds one fund on only 22.2% of days.** The sleeves run in parallel, so on most days it holds several positions, and on some of those days the positions oppose each other. TQQQ and SQQQ were both held through parts of 2022 and 2025.",
        "**Turnover is one allocation change every 1.5 trading days**, the effect of a weighted blend where any sleeve moving changes the whole allocation. None of the figures on this page carries a commission, a spread or a slippage assumption.",
        "**The record is short and it starts after the crash.** {backtest_days} trading days from 16 December 2020, the fifth shortest here. It contains the 2022 bear market and the 2025 spring drawdown, and it excludes the COVID crash, the 2018 spike and everything before them. The worst single day in the record was {worst_day}.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies here**, on {standard_deviation} annualized volatility and {annualized_rate_of_return} annualized, which ranks {rank_return}. The trailing year returned {trailing_one_year_return}.",
        "**Duplication is heavy but purposeful.** The Conflict Check groups are copies of other sleeves, placed inside a sleeve so it can test whether its neighbour agrees. That is why the same comparison appears ten times, and it is a different thing from the copy-paste duplication seen elsewhere in this library."
      ]
    },
    "regimes": [
      {
        "regime": "Nasdaq uptrend",
        "expected": "Strong",
        "why": "The long sleeves dominate the weighting and the 200-day filters keep them switched on, so a rising Nasdaq is where most of the capital sits.",
        "example": "2023 AI bull: TQQQ +204.9%, TECL +211.9%, SPY +26.7%. The reconstruction held TQQQ on 32% of days and TECL on 15%."
      },
      {
        "regime": "Sustained bear market",
        "expected": "Strong",
        "why": "One sleeve goes short while the others go defensive, so the blend does not depend on any single filter turning off in time.",
        "example": "2022 bear market: SQQQ +120.7%, TQQQ -78.8%, SPY -24.5%. The reconstruction held SQQQ on 36% of days, TQQQ on 21% and TECL on 17%."
      },
      {
        "regime": "Bull market where semiconductors lag",
        "expected": "Strong",
        "why": "The leveraged exposure runs through TQQQ and TECL rather than a single sector fund, so a year that leaves semiconductors flat is one the blend still participates in.",
        "example": "2024 bull: TQQQ +66.7%, TECL +47.5%, SOXL -1.8%. The reconstruction held TQQQ on 29% of days, TECL on 20% and TLT on 10%."
      },
      {
        "regime": "Melt-up",
        "expected": "Strong",
        "why": "The overbought ladder at the top only diverts to volatility at extremes, so an ordinary strong run leaves the long sleeves intact.",
        "example": "2021 melt-up: TQQQ +91.3%, TECL +124.1%, SPY +30.5%. The reconstruction held TQQQ on 32% of days and TECL on 20%."
      },
      {
        "regime": "Fast drawdown",
        "expected": "Mixed",
        "why": "The sleeves disagree and end up on both sides at once. That caps the damage, which is the point of a blend, but it also cancels most of the gain.",
        "example": "2025 spring drawdown: TECL -62.0%, SQQQ +103.6%, SPY -18.8%. The reconstruction held TECL on 25% of days and SQQQ on 24% at the same time."
      },
      {
        "regime": "Severe crash",
        "expected": "Unknown",
        "why": "The record begins 16 December 2020, so nothing on the scale of the COVID crash or the February 2018 spike is inside it. The volatility ladder at the top of the tree is built for exactly that case and has never been tested by one.",
        "example": "UVXY was held on 65 days and compounded +30.8% across them, on 4.5% of all capital deployed."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not what the strategy returned.** Each ticker figure is the move in that fund between the first and last trading day of the window, computed from daily closes, and each holdings share comes from evaluating this strategy's own symphony tree over those same closes. That evaluation is a reading of the rules rather than a backtest: it answers only which funds the rules would name on a given day, and it carries no fees, no slippage and no rebalance timing. No reconstructed return is quoted on this page. The allocation changes about every 1.5 trading days, and a costless model of that path returns 1,478.1% across the 195 trading days of the 2022 bear market, which is a measure of the missing costs rather than of the strategy. The regimes above are ranked from holdings shares and price moves alone. Holdings shares here do not sum the way they do on a single-position strategy, because this one holds several funds on 77.8% of days. Every window in the table sits inside the strategy's own record, which runs {backtest_days} trading days from 16 December 2020 to 27 August 2026; earlier windows were left out because they fall outside it."
  },
  {
    "slug": "zoops-frontrunner",
    "name": "zoop's Frontrunner",
    "symphony_url": "https://app.composer.trade/symphony/zPBn8HkmTIQ5BEJdff0v/details",
    "symphony_id": "zPBn8HkmTIQ5BEJdff0v",
    "annualized_rate_of_return": 0.8219175210439293,
    "max_drawdown": -0.28789803508051803,
    "cumulative_return": 208.90067799999997,
    "calmar_ratio": 2.8548910408994597,
    "sharpe_ratio": 1.6846648615967093,
    "standard_deviation": 0.3984455802255148,
    "min": -0.13417703200033648,
    "mean": 0.0026636796359699897,
    "median": 0.0011659270718360482,
    "max": 0.5462811442011404,
    "trailing_one_month_return": 0.03884492418545116,
    "trailing_three_month_return": 0.5252477129805535,
    "trailing_one_year_return": 0.9330527870990148,
    "backtest_days": 2245,
    "description": "zoop's Frontrunner is a compact daily rotator that holds plain SPY most of the time and only leaves it when a 10-day RSI reaches an extreme. A deeply oversold reading routes it into a 3x leveraged long matched to whichever index is most beaten down, while a single overbought reading anywhere across a twelve-name watchlist of indices and sectors routes it into long volatility instead. With five holdable instruments and five ordered rules it is among the simplest strategies in the library, built for investors who want leveraged exposure only at the moments the tape looks stretched. Despite the shared name it is a separate and far simpler symphony than zoop's 2026 Frontrunner.",
    "tags": [
      "rsi",
      "mean-reversion",
      "leveraged-etfs",
      "vix-tiers",
      "zoop"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Stripped to its essence, zoop's Frontrunner is a bet that short-term RSI extremes are reliable turning points, and it takes that bet in both directions with leverage. Most of the time it is simply long SPY, so its baseline is the market itself. The strategy only earns or loses its edge in the tails: at the bottom it swaps into a 3x fund to catch the sharpest available bounce, and at the top it swaps into long volatility to front-run the pullback its name refers to. What makes it unusual among the leveraged strategies here is how rarely it is actually leveraged. Every branch is all-or-nothing and the default state is unlevered, which is why its volatility sits far below what a permanent 3x holding would produce. It is best understood as an SPY position with two rented options attached, one on a violent bounce and one on a violent top, rather than as a leveraged strategy that occasionally steps aside.",
      "The backtested numbers are strong: {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility, over roughly 8.6 years. Four cautions matter, and the first outweighs the rest. The symphony's logic was last edited on 1 September 2026, so it has no out-of-sample record whatsoever; every figure here describes the same window the rules were selected against. Second, the backtest cannot begin before January 2018 because VXX is the youngest instrument in its universe, so the record misses 2008 and the 2015 to 2016 selloff outright. Third, the thresholds are precise in a way that invites overfitting: 23, 28, 28 and 79 are tuned numbers, and a twelve-name overbought basket carries a great many degrees of freedom for its size. Fourth, the compounded return leans on a small number of days, so it depends on a handful of switches having been timed correctly. The simplicity is a genuine virtue, the whole tree can be audited in a minute, but simplicity is not the same as robustness, and a freshly-edited strategy has earned no evidence yet."
    ],
    "how_it_works": [
      "The entire strategy is one ordered if-else ladder, evaluated top to bottom every day, that resolves to exactly one position. The first three rungs look for oversold conditions and buy the matching leveraged fund. If SMH's 10-day RSI is below 23 it buys SOXL, the 3x semiconductor fund. Otherwise, if QQQ's 10-day RSI is below 28 it buys TQQQ, the 3x Nasdaq-100 fund. Otherwise, if SPY's 10-day RSI is below 28 it buys SPXL, the 3x S&P 500 fund. The ordering is doing real work: semiconductors are checked first and given the tightest threshold of the three, so the deepest dip in the most volatile index takes priority over the broader ones, and SPY is only ever the dip-buy of last resort.",
      "If nothing is oversold, a single overbought check runs. It compares the 10-day RSI of twelve names against one ceiling of 79: SMH, QQQ, SPY, TQQQ, TECL, QQQE, VOOG, VOOV, VTV, FAS, XLP and XLY. The test is an 'any' condition, so one breach anywhere in that list is enough to fire it. When it does, the strategy buys VXX, a long-volatility ETN, front-running an expected pullback rather than merely stepping aside into cash or bonds. The breadth of the watchlist is the point: it spans the Nasdaq and the S&P, growth and value (VOOG, VOOV, VTV), semiconductors and 3x tech (SMH, TECL, TQQQ), financials (FAS) and both consumer sectors (XLP, XLY), so almost any broad rally that pushes one corner of the market to an RSI of 79 will put the portfolio into volatility.",
      "If neither the oversold ladder nor the overbought check fires, the strategy holds SPY, and this is the default state rather than an edge case. Rebalancing is daily and every branch terminates in a single asset, so the portfolio is always 100 percent in one instrument and can switch completely from one day to the next. Exactly five instruments are ever held: SOXL, TQQQ, SPXL, VXX and SPY. As of the most recent market day the ladder was in its default state, with the portfolio entirely in SPY."
    ],
    "signals": [
      {
        "name": "Oversold Leveraged Ladder",
        "tag": "mean-reversion",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "Three ordered dip-buys on 10-day RSI, each with its own threshold and its own 3x fund: SMH below 23 buys SOXL, then QQQ below 28 buys TQQQ, then SPY below 28 buys SPXL. Order and threshold together mean the narrowest, most volatile index is checked first and has to be the most beaten down to qualify."
      },
      {
        "name": "Twelve-Name Overbought Frontrunner",
        "tag": "vix-tiers",
        "type": "Threshold",
        "indicator": [
          "RSI(10)"
        ],
        "description": "A single RSI(10) ceiling of 79 tested against SMH, QQQ, SPY, TQQQ, TECL, QQQE, VOOG, VOOV, VTV, FAS, XLP and XLY as an 'any' condition. One breach anywhere buys VXX. This is the strategy's namesake move: it goes long volatility on froth rather than waiting for the decline to confirm."
      },
      {
        "name": "SPY as the Default Holding",
        "tag": "rsi",
        "type": "Composition",
        "indicator": [],
        "description": "With no RSI extreme in either direction the strategy holds SPY unlevered. This is where it spends most of its time, so the baseline return is the market's and the leveraged and volatility legs act as occasional overlays rather than as the core position."
      },
      {
        "name": "Single-Instrument Daily Rotation",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Every branch of the tree ends in one asset and the symphony rebalances daily, so the portfolio is always fully concentrated in a single instrument and can move from SPY to a 3x fund to VXX on consecutive days. There is no partial sizing and no blending anywhere in the tree."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "The three dip-buy legs are 3x daily-reset funds, SOXL on semiconductors, TQQQ on the Nasdaq-100 and SPXL on the S&P 500, all of which decay in choppy markets and can lose badly if a dip keeps going. VXX is not leveraged but is arguably the harsher instrument to hold: a long-volatility ETN in structural decay that bleeds steadily whenever the pullback it anticipates does not arrive. The mitigating fact is exposure time rather than exposure size, since the default state is unlevered SPY and the leveraged legs are visited only at RSI extremes.",
      "backtest_limits": "The record runs from 18 January 2018 to 1 September 2026, about 8.6 years. It cannot start earlier because VXX is the youngest instrument in the universe, so 2008 and the 2015 to 2016 selloff are missing entirely. What it does cover is useful: the February 2018 volatility spike, the Q4 2018 drawdown, the 2020 crash and the 2022 bear market are all inside the window. The decisive limitation is not length but freshness: the logic was last edited on 1 September 2026, so the strategy has no out-of-sample record at all and every metric describes the window its own rules were chosen against.",
      "signal": "One indicator carries the whole strategy. Every branch is a 10-day RSI reading, so there is no trend filter, no moving-average regime gate and no confirmation of any kind, and a single indicator misbehaving misroutes the entire portfolio. The thresholds are also finely tuned (23, 28, 28 and 79) and a twelve-name overbought basket offers many degrees of freedom, which is where the overfitting risk sits. The offsetting virtue is auditability: the tree is five rules deep and can be checked by hand in a minute, which is not true of most strategies in this library.",
      "hedge": "VXX is the only defensive state, and it is a directional long-volatility bet rather than ballast. It pays off sharply when a top is called correctly and bleeds when it is not, so it does not behave like the bond and staples rotations that other strategies here fall back on. There is no cash leg, no bond leg and no inverse equity leg anywhere in the tree.",
      "concentration": "Concentration is total by construction. Every branch resolves to one asset, so the portfolio is always 100 percent in a single instrument, and the reachable universe is only five names: SOXL, TQQQ, SPXL, VXX and SPY. Turnover is correspondingly high, since the ladder is re-evaluated daily and any switch is a complete one.",
      "suitability": "Reasonable for someone who wants market exposure as the default and is willing to accept short, violent excursions into 3x funds and long volatility at the edges. It is not a strategy to size on its backtest, because that backtest contains no out-of-sample evidence yet."
    },
    "author_note": "The source symphony is named zoop's Frontrunner (symphony ID zPBn8HkmTIQ5BEJdff0v). It is a distinct symphony from zoop's 2026 Frontrunner (4aI4kVT5cEc0XJpTLei3), which is already in this library under a similar name and a considerably more complex tree. The backtest covers {backtest_days} trading days from 2018-01-18, and the symphony's logic was last edited on 2026-09-01, so none of the record is out-of-sample.",
    "tldr": {
      "thesis": "Twenty-one nodes, four conditions, five funds. Strip the escapes away and this is a buy-and-hold S&P 500 position: SPY is 93.3% of all capital deployed, across 2,020 of {backtest_days} days. The four rungs fire on 145 days between them, 6.7% of the record, and they are what the strategy is. Three of them buy a 3x fund when something is deeply oversold and the fourth buys VXX when consumer discretionary is overbought. The margin over simply holding the index rests on a very small number of days.",
      "works_well_in": [
        "Sharp oversold rebounds, which is what three of the four rungs are for. Across the COVID crash the reconstruction returned -12.8% against SPY's -33.7%, holding TQQQ on 17% of days and SPXL on 9%.",
        "Volatility spikes that follow a strong run, which is what the fourth rung is for. Across the February 2018 spike it returned +6.7% against SPY's -10.1%, holding VXX on 22% of days.",
        "Fast drawdowns that reverse. Through the 2025 spring drawdown it returned -9.5% against SPY's -18.8%, holding TQQQ on 15% of days.",
        "Ordinary bull markets, because it is simply long the index. Through the 2023 AI bull it returned +38.5% against SPY's +26.7% and through 2024 +67.1% against +25.6%."
      ],
      "struggles_in": [
        "Grinding declines with no oversold extreme, where the rungs buy leveraged funds into more downside. Through the Q4 2018 selloff it returned -21.2% against SPY's -19.2%, the one window in the record where it did worse than the index.",
        "Sustained bear markets, because there is nowhere to hide. There is no cash position, no bond and no inverse fund. Through the 2022 bear market it returned -20.7% against SPY's -24.5% while holding SPY on 92% of days.",
        "Any accounting for the fragility of its own edge. Removing the five best days from the modelled path takes it from +3,090.2% to +920.1% across the record.",
        "Its own rarest signal. The semiconductor rung, an SMH 10-day RSI below 23, was true on 5 of {backtest_days} days in more than eight years. Whatever it is worth, the record cannot say."
      ]
    },
    "assumptions": {
      "market": [
        "**Holding the S&P 500 is the right default.** Unusually for this library, the fallback at the bottom of the tree is SPY rather than cash, bonds or a leveraged fund. That default is where 93.3% of the capital went.",
        "**A deeply oversold reading is a buy, and the right size for it is 3x.** Three rungs test SMH below 23, QQQ below 28 and SPY below 28 on a 10-day RSI, and each answers with SOXL, TQQQ or SPXL respectively.",
        "**An overbought consumer discretionary sector precedes a volatility spike.** The fourth rung tests XLY's 10-day RSI above 79 and buys VXX. This is the frontrunning the name refers to, and it is the only defensive move in the strategy.",
        "**One indicator at one lookback is enough.** Every test in the tree is a 10-day RSI. There is no trend filter, no confirmation and no second timeframe anywhere."
      ],
      "structural": [
        "**The edge lives in a handful of days.** The modelled path returns +3,090.2% across the record and +920.1% with only its five best days removed. Those five are SOXL on 9 April 2025, TQQQ on 13 March 2020, TQQQ on 26 December 2018, VXX on 18 December 2024 and SPXL on 10 March 2020. Each is a leveraged fund held into a single violent reversal.",
        "**The rungs fire on 6.7% of days and carry the whole result.** The SPY default returned +88.7% compounded across the 2,020 days it was held, which is roughly the index. Everything above that came from 145 days in leveraged funds and VXX.",
        "**Every leg made money over the days the rules named it**: VXX +147.1% across 73 days, TQQQ +232.2% across 38, SOXL +77.1% across 5, SPXL +16.3% across 22. That is a clean result and a thin one, since three of those four samples are under 40 days.",
        "**There is no defensive asset.** No cash, no bond fund, no inverse fund. When nothing is oversold and nothing is overbought, the strategy is fully long the S&P 500, including through the whole of the 2022 bear market.",
        "**Turnover is low**, at one allocation change every 17.3 trading days on 125 of {backtest_days} days, and it holds exactly one fund on 100% of days. That is what makes the modelled path worth quoting on this page at all.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library** and {standard_deviation} annualized volatility the {lowest_volatility}, which follows from being an index position most of the time. A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} and a {calmar_ratio} Calmar ranks {rank_calmar}, and {annualized_rate_of_return} annualized ranks {rank_return}. The worst single day in the record was {worst_day}.",
        "**The record covers {backtest_days} trading days from 16 January 2018.** That window does contain the February 2018 spike, the Q4 2018 selloff, the COVID crash, the 2022 bear market and the 2025 drawdown, which is a better crisis set than most short records here. It contains no live period: the whole of it predates the strategy's addition to this library.",
        "**Do not confuse this with the 2026 edition.** A separate symphony with a nearly identical name exists in this library under a different id. This page describes the one whose tree is above."
      ]
    },
    "regimes": [
      {
        "regime": "Sharp oversold rebound",
        "expected": "Strong",
        "why": "Three of the four rungs exist for this case, and they answer an extreme reading with a 3x fund, so a violent reversal is caught at full leverage.",
        "example": "COVID crash: SPY -33.7%. The reconstruction returned -12.8%, holding TQQQ on 17% of days and SPXL on 9%."
      },
      {
        "regime": "Volatility spike after a strong run",
        "expected": "Strong",
        "why": "The overbought consumer discretionary rung buys VXX ahead of the spike rather than during it, which is the only way this strategy is ever defensive.",
        "example": "February 2018 spike: SPY -10.1%. The reconstruction returned +6.7%, holding VXX on 22% of days and TQQQ on 11%."
      },
      {
        "regime": "Fast drawdown that reverses",
        "expected": "Strong",
        "why": "A quick decline reaches the oversold thresholds and the rebound is taken at 3x, which is where the largest single days in the record come from.",
        "example": "2025 spring drawdown: SPY -18.8%. The reconstruction returned -9.5%, holding TQQQ on 15% of days and SOXL on 3%."
      },
      {
        "regime": "Ordinary bull market",
        "expected": "Strong",
        "why": "It is long the index by default, so it participates fully, and the occasional leveraged or VXX day adds to that rather than interrupting it.",
        "example": "2024 bull: SPY +25.6%. The reconstruction returned +67.1%, holding SPY on 95% of days and VXX on 4%."
      },
      {
        "regime": "Sustained bear market",
        "expected": "Mixed",
        "why": "There is no defensive holding, so a long decline is spent almost entirely long the falling index. The rungs trim the loss without changing the position.",
        "example": "2022 bear market: SPY -24.5%. The reconstruction returned -20.7% while holding SPY on 92% of days."
      },
      {
        "regime": "Grinding selloff with no oversold extreme",
        "expected": "Poor",
        "why": "The oversold rungs fire partway down and buy leveraged funds into further decline, which is worse than simply holding the index.",
        "example": "Q4 2018 selloff: SPY -19.2%. The reconstruction returned -21.2%, holding SPXL on 12% of days and SOXL on 5%."
      }
    ],
    "regime_note": "**The example column compares a modelled path against SPY over the same window.** Each SPY figure is the move in the index between the first and last trading day of the window, computed from daily closes. Each reconstruction figure is the modelled result of evaluating this strategy's own symphony tree over those same closes: a reading of the rules rather than a backtest, with no fees, no slippage and no rebalance timing, quoted here to rank the regimes rather than as a return you could have earned. Turnover of one change every 17.3 trading days is low enough that the modelled path tracks something real, which is why it is quoted on this page and not on several others in this library. **Read it alongside one caveat.** The margin over the index is concentrated in very few days: removing the five best takes the full-record path from +3,090.2% to +920.1%, and the three leveraged legs were held for 5, 22 and 38 days respectively. A result that depends on being in a 3x fund on the right handful of days is more fragile than the summary figures suggest. Windows before 16 January 2018 were left out because they fall outside the record, which runs {backtest_days} trading days to 27 August 2026."
  },
  {
    "slug": "believe-in-big-tech",
    "name": "Believe in Big Tech",
    "symphony_url": "https://app.composer.trade/symphony/HAx2CLC7knePDxP4PlXQ/details",
    "symphony_id": "HAx2CLC7knePDxP4PlXQ",
    "annualized_rate_of_return": 0.30125588741190623,
    "max_drawdown": -0.5621909275180375,
    "cumulative_return": 18.982457,
    "calmar_ratio": 0.5358604571260013,
    "sharpe_ratio": 0.9721111783059825,
    "standard_deviation": 0.32560807425347255,
    "min": -0.16536948427752063,
    "mean": 0.0012560605108273217,
    "median": 0.0018665273490332535,
    "max": 0.14547085911179547,
    "trailing_one_month_return": 0.12560969365381225,
    "trailing_three_month_return": -0.07127557582200128,
    "trailing_one_year_return": -0.31919593911811617,
    "backtest_days": 2865,
    "description": "Believe in Big Tech is published on Composer without a named creator, and its own description says it was developed by Composer. On 2 December 2026 it had more watchers than any other symphony in this site's database. The idea fits in a line: every month, own the two of eight big technology stocks that rose the most over the past month. It suits someone who wants concentrated big-tech exposure under a simple, fully mechanical rotation and can live with drawdowns deeper than the Nasdaq's.",
    "tags": [
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Strip away the monthly rotation and Believe in Big Tech is a bet on a list. Its eight names are Meta, Amazon, Apple, Microsoft, Alphabet, PayPal, Adobe and NVIDIA, and simply holding all eight in equal weight, rebalanced monthly, would have compounded about 26.9% a year across the same record in our reconstruction, against about 30.7% for the rotation itself. The momentum rule adds a few points on top of that and changes the character of the ride: by holding only the two hottest names it doubles down on whichever stocks led last month, which is spectacular when leadership persists and painful when it flips. It is best understood as a concentrated big-tech position with a momentum tilt, not as a timing strategy, because it never steps aside: there is no trend filter, no bond leg and no cash branch.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Four cautions matter. First, the list is the strategy: the logic was last changed in February 2022, so the years before that are a backtest of names chosen later, and dropping NVIDIA alone cuts the reconstruction to about 23.8% a year. Second, two single stocks at a time is real concentration, and the deepest losses came when last month's leaders reversed, as in late 2018 and through 2022. Third, the trailing year shows the failure mode plainly: {trailing_one_year_return} while SPY rose. Fourth, the parameters are not the fragile part, since every lookback and pick count we tried landed between about 29% and 43% a year; the fragile part is the assumption that these eight companies keep leading."
    ],
    "how_it_works": [
      "The whole symphony is one selection step. At each monthly rebalance it ranks eight stocks by their cumulative return over the past 20 trading days, roughly one month, and puts the money into the top two, half in each. The eight are Meta Platforms (META), Amazon (AMZN), Apple (AAPL), Microsoft (MSFT), Alphabet Class C (GOOG), PayPal (PYPL), Adobe (ADBE) and NVIDIA (NVDA). Composer counts the tree at 11 nodes.",
      "Between rebalances nothing happens. The symphony's rebalance setting is monthly, so the two positions drift with their prices during the month and are reset to an even split at the next ranking. There are no conditions anywhere in the tree: no moving average, no volatility check, no bond or cash branch. The strategy is always fully invested in exactly two of the eight stocks.",
      "Because the ranking only asks which names rose most, the strategy rotates often. In our reconstruction of the record, both holdings were replaced at 66 of 136 monthly rebalances, one was kept at 59, and the same pair was held over at only 11. NVIDIA was selected in 63 of 137 months, far more than any other name, and Microsoft in the fewest, 21."
    ],
    "signals": [
      {
        "name": "20-Day Return Ranking",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "Return(20)"
        ],
        "description": "Each month the eight stocks are sorted by cumulative return over the past 20 trading days and the top two are selected. Pure relative momentum: the rule never compares a stock to a threshold or to the market, only to the other seven, so it is fully invested even when all eight are falling."
      },
      {
        "name": "Equal-Weight Top Two, Monthly",
        "tag": "momentum",
        "type": "Composition",
        "indicator": [],
        "description": "The two selected stocks get half the money each, and the split is reset only at the next monthly rebalance. Two positions is the whole portfolio, so each name carries half of the strategy's single-stock risk."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "No leveraged or inverse funds at all, yet the max drawdown is deeper than most index strategies because the portfolio is two individual technology stocks at any moment. Single-company events, earnings gaps included, land at half weight.",
      "hedge": "None. There is no trend filter, no bond leg and no cash branch, so the strategy is fully exposed to big tech in every market. Its only defence is rotating out of last month's losers, which does not help when all eight fall together.",
      "concentration": "Extreme by design: two stocks at a time from a fixed list of eight, all in technology or adjacent businesses. NVIDIA was held in 63 of 137 reconstructed months.",
      "signal": "One relative-momentum ranking, re-run monthly. It cannot express a view that the whole group is in trouble, only which members look strongest.",
      "backtest_limits": "The record begins in mid-2015, shortly after PayPal, the youngest of the eight, began trading. The logic was last changed on 13 February 2022, so everything before that date is a backtest of a list chosen afterwards, which flatters a list of companies that went on to dominate the market."
    },
    "author_note": "The symphony's own description reads: 'Big. And tech, broadly defined. But not all big tech at the same time. Every month, this strategy invests in the two big tech stocks with the best performance over the past month. This symphony was developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Each month, own the two of eight big tech stocks with the best past month, half in each. No filters, no hedges, always fully invested. Its {annualized_rate_of_return} annualized return comes mostly from the list itself, since holding all eight in equal weight would have done about 26.9% a year in our reconstruction, and its {max_drawdown_abs} drawdown is the price of holding just two at a time. NVIDIA was its most frequent pick, in 63 of 137 months.",
      "works_well_in": [
        "Tech-led bull markets where leadership persists. Through 2023 the reconstruction gained 124.1% against QQQ's 55.9%, holding Meta on 59% of days and NVIDIA on 49%.",
        "Sharp rebounds after a crash. Through the COVID recovery the reconstruction gained 121.0% against SPY's 57.4%, with PayPal and NVIDIA its main holdings.",
        "Long runs by one name. NVIDIA compounded +482.8% across the months the strategy held it, the largest contribution of any of the eight.",
        "Momentum that carries over a month. Its best month, February 2024 in NVIDIA and Meta, returned 29.0% in the reconstruction."
      ],
      "struggles_in": [
        "Sustained tech bear markets. Across the 2022 decline the reconstruction lost 51.0% against QQQ's 34.3%, because it is always fully invested in two of the eight.",
        "Leadership reversals. In the late 2018 selloff it lost 40.0% while SPY fell 19.2%, holding Adobe on 64% of days as last month's winners turned.",
        "Markets that leave big tech behind. In 2026 through 27 November the reconstruction lost 35.0% while SPY gained 7.4%, and the record's trailing year is {trailing_one_year_return}.",
        "Picking a laggard at the wrong time. Adobe compounded -50.9% across the months it was held, the only one of the eight to lose money while in the portfolio."
      ]
    },
    "assumptions": {
      "market": [
        "**Big tech keeps leading the market.** The eight names are fixed, so the strategy only works if this group as a whole keeps outperforming. Over the record, holding all eight equally would have beaten SPY by a wide margin in our reconstruction, about 26.9% a year against 13.5%.",
        "**Last month's winners keep winning next month.** The ranking is pure relative momentum over 20 trading days, so the strategy assumes short-term leadership persists long enough to be worth chasing.",
        "**Rotating among large, liquid companies is cheap.** Every holding is a mega-cap stock, so spreads are tiny and monthly trading is a reasonable cost assumption.",
        "**Being always invested is acceptable.** There is no defensive branch, so the strategy assumes a holder will sit through group-wide declines rather than expecting the rule to sidestep them."
      ],
      "structural": [
        "**The list, not the rule, drives the result.** Equal weight across all eight returned about 26.9% a year in our reconstruction, the rotation about 30.7%, and removing NVIDIA from the list cuts the rotation to about 23.8% with a shallower drawdown.",
        "**The parameters are not fragile.** Picking the top one, three or four instead of two, or ranking over 10, 60 or 120 days instead of 20, gave between about 29% and 43% a year in our reconstruction. Top one alone reached about 39.7% a year with a drawdown near 68%.",
        "**The list was set after much of the record.** The logic was last changed on 13 February 2022 and the record begins in July 2015, so more than six years of the backtest describe a list chosen with those years already known.",
        "**The years since the logic was set are the honest test.** Since the February 2022 logic change our reconstruction rose 88.6% to 27 November 2026, against 76.8% for SPY and 92.8% for QQQ: ahead of the index, behind the Nasdaq-100.",
        "**Rotation is frequent.** Both names were replaced at 66 of 136 monthly rebalances and the same pair was kept at only 11, so the portfolio is rarely the same two months running.",
        "**Two stocks is the entire portfolio.** Each holding is half the money, so one company's bad earnings report moves the whole strategy. The worst reconstructed month, April 2022 in PayPal and NVIDIA, lost 24.2%.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.** No leverage is involved, so the risk comes entirely from concentration in two stocks."
      ]
    },
    "regimes": [
      {
        "regime": "Tech-led bull market",
        "expected": "Strong",
        "why": "When the same mega-caps keep leading, a month of momentum points straight at them and the strategy holds them at half weight each.",
        "example": "2023: QQQ +55.9%, SPY +26.7%. The reconstruction gained 124.1%, holding Meta on 59% of days and NVIDIA on 49%."
      },
      {
        "regime": "Rebound after a crash",
        "expected": "Strong",
        "why": "The fastest-recovering names top the 20-day ranking within a month, and the strategy rotates into them.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: SPY +57.4%, QQQ +73.3%. The reconstruction gained 121.0%, holding PayPal on 57% of days and NVIDIA on 44%."
      },
      {
        "regime": "Fast crash",
        "expected": "Mixed",
        "why": "Nothing in the tree reacts within a month, so the outcome depends on which two names happened to be held when the crash began.",
        "example": "COVID crash: SPY -33.7%, while the reconstruction lost 25.7%, holding NVIDIA and Adobe on 65% of days. The 2025 spring drawdown went the other way: SPY -18.8%, reconstruction -25.5%, holding Apple and Adobe on 62% of days."
      },
      {
        "regime": "Sustained tech bear market",
        "expected": "Poor",
        "why": "There is no exit. The rule keeps picking the two least-bad names from a falling group, and the group falls together.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, QQQ -34.3%. The reconstruction lost 51.0%."
      },
      {
        "regime": "Leadership reversal",
        "expected": "Poor",
        "why": "Buying last month's two biggest winners is exactly wrong when they are the ones that reverse hardest.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, QQQ -22.7%. The reconstruction lost 40.0%, holding Adobe on 64% of days and NVIDIA on 40%."
      },
      {
        "regime": "Rally that leaves big tech behind",
        "expected": "Poor",
        "why": "The strategy can only choose among its eight names, so a market led by other sectors is invisible to it.",
        "example": "2026 through 27 November: SPY +7.4%, QQQ +6.5%. The reconstruction lost 35.0%, rotating through all eight names without finding a leader that held."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes, rebalancing on the first trading day of each month. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and no rebalance timing. It is quoted because it tracks the record closely: about 30.7% a year and a 55.8% max drawdown across the full record, against a recorded {annualized_rate_of_return} and {max_drawdown_abs}, and at one allocation change every 22.8 trading days in mega-cap stocks the costs it leaves out are small. The reconstruction begins on 6 July 2015, PayPal's first trading day, so it covers the whole record."
  },
  {
    "slug": "copy-warren-buffett",
    "name": "Copy Warren Buffett",
    "symphony_url": "https://app.composer.trade/symphony/aaHtRCvsjPXEsM60s3XT/details",
    "symphony_id": "aaHtRCvsjPXEsM60s3XT",
    "annualized_rate_of_return": 0.13182051638365233,
    "max_drawdown": -0.3049513839914977,
    "cumulative_return": 6.490755,
    "calmar_ratio": 0.4322673163776414,
    "sharpe_ratio": 0.8892751932758177,
    "standard_deviation": 0.15240516620820385,
    "min": -0.10299164266110317,
    "mean": 0.000537817990619181,
    "median": 0.0006868034559071035,
    "max": 0.08164417554530967,
    "trailing_one_month_return": 0.018498224130237162,
    "trailing_three_month_return": -0.03545783772473399,
    "trailing_one_year_return": 0.07376510107712586,
    "backtest_days": 4097,
    "description": "Copy Warren Buffett is published on Composer without a named creator. Its own description says the mix comes from the instructions in Warren Buffett's will, 90% in the S&P 500 and 10% in short-term US government bonds, and that Composer adapted it into a symphony. On 2 December 2026 it was the second most-watched symphony in this site's database. It suits a long-term holder who wants the index with a small cash-like cushion and nothing to manage.",
    "tags": [
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Copy Warren Buffett is the S&P 500 with a seatbelt that barely tightens. Ninety percent sits in VOO, an S&P 500 index fund, and ten percent in VGSH, a short-term Treasury fund, reset to that split once a year. There are no signals, so the strategy makes no attempt to dodge a crash; its whole proposition is that the index is hard to beat after costs and that a long-term holder is better served by owning it cheaply than by trying to time it. The short Treasury sleeve is there to soften the ride a little, not to change its shape. It is best understood as a benchmark you can actually hold: whatever any other strategy in this library claims, this is roughly what the market itself delivered.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction matches that almost exactly and puts the trade-off in plain numbers: holding VOO alone over the same span returned about 1.2 points a year more and fell about 3.5 points further at its worst, which is the whole price and the whole benefit of the bond sleeve. Three cautions apply. The record begins in September 2010, when VOO launched, so it covers one long bull market and contains no 2008-style collapse. The 10% sleeve is short-term Treasuries, which protect against stock crashes only mildly and fell in 2022 when rates rose. And the attribution is the symphony's own description; the strategy's merit does not depend on it, since a 90/10 index mix needs no famous name to make sense."
    ],
    "how_it_works": [
      "The symphony is a single specified-weight block: 90% in VOO (Vanguard S&P 500 ETF) and 10% in VGSH (Vanguard Short-Term Treasury ETF, government bonds maturing in one to three years). Composer counts the tree at 4 nodes. There are no conditions, filters or indicators anywhere in it.",
      "The rebalance setting is yearly. Between rebalances the two holdings drift with their prices, so after a strong year for stocks the mix leans further toward VOO and after a bad one it leans toward VGSH. Once a year the strategy sells whichever has grown past its target and buys the other, restoring 90/10. In our reconstruction the VOO weight ranged between 85.8% and 92.2% across the record because of that drift.",
      "That is the whole strategy. It never changes what it owns, so its trading is limited to the annual reset, and every outcome on this page comes from the behaviour of the S&P 500 and short-term Treasuries themselves."
    ],
    "signals": [
      {
        "name": "90/10 Fixed Allocation",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "Ninety percent VOO and ten percent VGSH at all times, give or take a year of drift. No signal can change these weights; they are the strategy."
      },
      {
        "name": "Yearly Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "Once a year the weights are reset to 90/10. This is the only trading the strategy does, and it is quietly contrarian: it trims stocks after a strong year and adds to them after a weak one."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Two plain Vanguard index funds, no leveraged, inverse or volatility products.",
      "hedge": "Only the 10% short-term Treasury sleeve, which softens drawdowns slightly. It is not a hedge in the sense of rising when stocks fall: VGSH gained 2.2% during the COVID crash and lost 4.4% during the 2022 bear market.",
      "concentration": "Broad: the S&P 500 holds roughly five hundred large US companies. The only concentration is the index's own, which in recent years has leaned heavily toward a handful of technology giants.",
      "signal": "There is no signal. The strategy is fully exposed to the market at all times by design.",
      "backtest_limits": "The record begins in September 2010, when VOO launched, and covers a long, strong period for US stocks. It contains the 2020 COVID crash and the 2022 bear market but nothing like 2008, so its max drawdown understates what a 90% stock portfolio can lose."
    },
    "author_note": "The symphony's own description reads: 'A strategy for the ages, as laid out in Warren Buffett's will. The will's trustees are instructed to deploy 90% of the funds into the S&P 500 and 10% into short-term US government bonds. This strategy was developed by a future-gazing Warren Buffett and adapted into a symphony by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Ninety percent S&P 500, ten percent short-term Treasuries, reset once a year. Nothing else. Its {annualized_rate_of_return} annualized return and {max_drawdown_abs} max drawdown are, to within a rounding error, what the index delivered since 2010 with a small bond cushion. In our reconstruction the cushion cost about 1.2 points a year against holding VOO alone and saved about 3.5 points of drawdown.",
      "works_well_in": [
        "Long bull markets, where it keeps almost all of the index's gain. Through 2024 the reconstruction gained 23.6% against VOO's 25.8%.",
        "Recoveries, which it never misses because it never leaves. Through the COVID recovery it gained 49.8% against VOO's 58.0%.",
        "Holding through bad years. With no signals there is nothing to second-guess, which is the main practical reason to own a mix this simple.",
        "Sharp selloffs, by a small margin. In the late 2018 selloff it lost 17.4% against VOO's 19.3%."
      ],
      "struggles_in": [
        "Crashes, where it takes nearly the whole hit. Its record max drawdown, {max_drawdown_abs}, came in the COVID crash, about nine tenths of VOO's fall over the same weeks.",
        "Rising-rate bear markets, where the bond sleeve falls too. Across the 2022 decline it lost 22.5% against VOO's 24.5%, and VGSH itself lost 4.4%.",
        "Strong markets relative to the index, which it trails by design. Every up year costs roughly a tenth of the stock market's gain.",
        "Any comparison with the signal-driven strategies here on return alone. {annualized_rate_of_return} annualized is the {lowest_return} of the {library_count} strategies in this library."
      ]
    },
    "assumptions": {
      "market": [
        "**The S&P 500 is hard to beat over the long run.** The strategy owns the index rather than trying to improve on it, on the view that low cost and full participation are worth more than timing.",
        "**Short-term Treasuries are a safe place for the remainder.** VGSH holds government bonds maturing in one to three years, so it moves little in either direction. Across the record it compounded about 1.4% a year in our reconstruction.",
        "**A yearly rebalance is often enough.** Letting the mix drift between resets is assumed to cost little, and in practice the VOO weight stayed between 85.8% and 92.2%.",
        "**Riding out crashes is acceptable.** With no exit signal, the strategy assumes a holder will sit through declines of 20% to 30% without selling."
      ],
      "structural": [
        "**The reconstruction is exact.** Evaluating the tree over daily closes matches the record's annualized return and max drawdown to within a hundredth of a point, because a fixed mix leaves no room for interpretation.",
        "**The bond sleeve's price is about 1.2 points a year.** VOO alone returned about 14.4% a year across the same record in our reconstruction, and its worst fall from a peak was about 3.5 points deeper than the 90/10 mix's.",
        "**There is no signal, so there is nothing to overfit.** The only parameters are two weights and a rebalance schedule, and both come from the strategy's stated source rather than from tuning to the backtest.",
        "**The record starts in September 2010.** That is when VOO began trading, and it means the backtest sits almost entirely inside one long bull market for US large caps.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}. The worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.** Those ranks reflect that the rest of the library is built to beat the market, while this strategy is built to be it.",
        "**Trading is minimal.** Sixteen yearly resets across the reconstruction and no other trades, in two of the most liquid funds in the market, so the absence of a cost model matters less here than anywhere else in this library."
      ]
    },
    "regimes": [
      {
        "regime": "Long bull market",
        "expected": "Good",
        "why": "Ninety percent of the money is in the index, so it captures almost all of a sustained rise, minus the drag of the bond sleeve.",
        "example": "2024: VOO +25.8%, VGSH +4.1%. The reconstruction gained 23.6%."
      },
      {
        "regime": "Recovery off a low",
        "expected": "Good",
        "why": "It never leaves the market, so it is fully invested on the first day of a rebound.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: VOO +58.0%. The reconstruction gained 49.8%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "Nothing in the tree reacts, so it takes about nine tenths of the index's fall.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: VOO -34.0%, VGSH +2.2%. The reconstruction's fall across those weeks is the record's max drawdown, {max_drawdown_abs}."
      },
      {
        "regime": "Rising-rate bear market",
        "expected": "Poor",
        "why": "When stocks fall because rates are rising, short-term bonds fall too, so the cushion does not cushion.",
        "example": "2022 bear market, 3 Jan to 12 Oct: VOO -24.5%, VGSH -4.4%. The reconstruction lost 22.5%."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "The bond sleeve trims a few points off an ordinary pullback, which is all it is designed to do.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: VOO -19.3%. The reconstruction lost 17.4%. 2025 spring drawdown: VOO -18.7%, reconstruction -16.7%."
      },
      {
        "regime": "Flat or choppy market",
        "expected": "Mixed",
        "why": "It earns whatever the index earns, plus a little from the bond sleeve, with no attempt to trade the swings.",
        "example": "2026 through 27 November: VOO +7.5%. The reconstruction gained 6.9%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and the reconstruction is this symphony's fixed 90/10 mix evaluated over those closes with a yearly reset. It has no fees and no slippage, but for two index funds traded once a year those are negligible, and across the whole record it matches the recorded {annualized_rate_of_return} annualized return and {max_drawdown_abs} max drawdown to within a hundredth of a point. The reconstruction covers the whole record, from VOO's first trading day on 9 September 2010."
  },
  {
    "slug": "hedgefundies-refined-leveraged-stocks-and-bonds-with-a-hedge",
    "name": "Hedgefundies Refined: Leveraged Stocks and Bonds with a Hedge",
    "symphony_url": "https://app.composer.trade/symphony/GRJDa5zW93bZJwPDijdu/details",
    "symphony_id": "GRJDa5zW93bZJwPDijdu",
    "annualized_rate_of_return": 0.1839043050546494,
    "max_drawdown": -0.5873067087706554,
    "cumulative_return": 18.085915,
    "calmar_ratio": 0.31313162664120775,
    "sharpe_ratio": 0.810684455114274,
    "standard_deviation": 0.24564228653801504,
    "min": -0.07240008974037482,
    "mean": 0.0007902316794249805,
    "median": 0.0012450710127507314,
    "max": 0.1408213130788547,
    "trailing_one_month_return": -0.051071248678163705,
    "trailing_three_month_return": -0.2064367554386517,
    "trailing_one_year_return": -0.2103477997769717,
    "backtest_days": 4401,
    "description": "Hedgefundies Refined is published on Composer without a named creator, and its own description says it was developed by Composer as a responsive adaptation of #HFEA, the leveraged stock-and-bond mix popularised on the Bogleheads forum by a member known as Hedgefundie. Most of the time it holds that mix of 3x S&P 500 and 3x long Treasury funds; when the S&P 500 has just dropped sharply it steps into gold and short and intermediate Treasuries instead. On 2 December 2026 it was the third most-watched symphony in this site's database. It suits an investor who wants the leveraged risk-parity idea with an emergency exit, and who understands that the exit does not cover every kind of decline.",
    "tags": [
      "leveraged-etfs",
      "max-drawdown"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Hedgefundies Refined is a bet that leveraged stocks and leveraged long bonds will keep offsetting each other, with one tripwire for the moments they do not. It holds 55% UPRO and 45% TMF, both 3x funds, on about nine days in ten, and only when the S&P 500 has fallen more than 5% within the last ten trading days does it move into a four-way basket of intermediate Treasuries, gold, inflation-protected Treasuries and short-term bonds. That tripwire is built for fast shocks, and in a fast shock it works beautifully. What it cannot do is protect against a slow decline in which stocks and bonds fall together, because a market can lose a great deal without ever dropping 5% in ten days. It is best understood as the original leveraged mix with a crash detector bolted on, not as a different strategy.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Four cautions matter. First, the entire result depends on stocks and long bonds moving in opposite directions, which held for most of the record and broke in 2022, when the reconstruction lost 53.0% as both legs fell more than 60%. Second, the years since the logic was last changed, in February 2022, are its honest test, and across them the reconstruction lost 6.4% while SPY gained 76.8%. Third, the 5% threshold sets the trade-off between return and drawdown almost mechanically: tighter thresholds cut both, looser ones raise both, so the chosen value is a point on a curve rather than a discovery. Fourth, everything here is 3x leveraged and the record begins in 2009, so it has never seen a long period of rising rates before 2022."
    ],
    "how_it_works": [
      "The tree has one test. Each day it computes SPY's maximum drawdown over the last 10 trading days, the largest fall from a high to a later low inside that window. If it is under 5%, the strategy is in its Risk ON group: 55% UPRO (3x S&P 500) and 45% TMF (3x 20+ year Treasuries), the #HFEA mix. Otherwise it is in its Risk OFF group: equal quarters of IEI (3 to 7 year Treasuries), GLD (gold), TIP (inflation-protected Treasuries) and BSV (short-term bonds). Composer counts the tree at 14 nodes.",
      "The rebalance setting is none with a 5% corridor. The strategy trades when the test flips between the two groups, and otherwise lets the weights drift until one strays more than five percentage points from its target, at which point the whole mix is reset. In our reconstruction that produced one change of holdings every 42.8 trading days.",
      "The exit is quick and the return to risk is slow by construction. The test looks back only ten days, so it trips on the first sharp drop, and it releases as soon as the last ten days no longer contain a 5% fall. In our reconstruction the strategy spent 91.5% of days in Risk ON. Its 50 stretches in Risk OFF had a median length of 7 trading days, 19 of them lasted five days or fewer, and the longest lasted 34."
    ],
    "signals": [
      {
        "name": "SPY 10-Day Max Drawdown Under 5%",
        "tag": "max-drawdown",
        "type": "Threshold",
        "indicator": [
          "Drawdown(10)"
        ],
        "description": "The only test in the tree. A drop of 5% or more inside the last ten trading days switches the whole portfolio from the leveraged mix to the defensive basket; when the window no longer contains such a drop it switches back. It responds to speed, not to the size of a decline, so a slow bear market can pass underneath it."
      },
      {
        "name": "Risk ON: 55/45 UPRO and TMF",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "The #HFEA mix: 3x S&P 500 and 3x long Treasuries, relying on stocks and long bonds offsetting each other. Held on 91.5% of reconstructed days."
      },
      {
        "name": "Risk OFF: IEI, GLD, TIP, BSV",
        "tag": "max-drawdown",
        "type": "Composition",
        "indicator": [],
        "description": "Equal quarters of intermediate Treasuries, gold, inflation-protected Treasuries and short-term bonds, none leveraged. It is a parking place, not a source of return: across all its days in the reconstruction it compounded +5.1% in total."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Both Risk ON holdings are 3x funds and they make up 91.5% of the capital deployed in our reconstruction. Leverage on both legs is what produces the return, and the {max_drawdown_abs} max drawdown when the legs fall together.",
      "hedge": "Two layers. The intended one is TMF offsetting UPRO, which works when bonds rally as stocks fall. The second is the 10-day drawdown test, which moves the portfolio into unleveraged defensive assets after a sharp drop. Neither protects against a slow decline with rising rates, which is what 2022 was.",
      "concentration": "Two funds most of the time, both leveraged, covering US large caps and long Treasuries. The defensive basket is more diversified but rarely held.",
      "signal": "A single speed-of-decline test with a fixed 5% threshold and a 10-day window. Changing either moves the result a lot: in our reconstruction a 3% threshold gave about 12.0% a year with a 45.3% drawdown and a 10% threshold about 20.2% with a 70.2% drawdown.",
      "backtest_limits": "The record begins in 2009, after TMF and UPRO launched, and covers a period in which long bonds mostly rallied whenever stocks fell. The logic was last changed on 13 February 2022, so the years before that are a backtest of a design chosen afterwards. Our reconstruction starts in February 2010 because of the price history available, covering 4,233 of the record's {backtest_days} days."
    },
    "author_note": "The symphony's own description reads: 'A responsive adaptation of #HFEA to weather the inevitable storms. This strategy uses drops in the S&P 500 to decide what to do. When the market is steady, it takes on risk by following #HFEA to invest in leveraged equity and bond funds. When the market is shaky, the strategy instead invests in safer assets like gold and short-term bonds. This symphony was developed by Composer.' Composer's public record lists no creator for it. The plain 55/45 mix it adapts is published separately on Composer as Hedgefundies: Leveraged Stocks and Bonds.",
    "tldr": {
      "thesis": "The #HFEA mix of 55% UPRO and 45% TMF, both 3x funds, with a crash detector: when SPY drops 5% inside ten trading days it moves into gold and unleveraged Treasuries until the drop clears. It sat in the leveraged mix on 91.5% of days in our reconstruction. Against the plain 55/45 mix the detector cost about 3.7 points a year and cut the max drawdown by about 13 points. It did nothing for 2022, when stocks and bonds fell together.",
      "works_well_in": [
        "Fast crashes, which the 10-day test catches within days. Across the COVID crash the reconstruction lost 8.6% while SPY fell 33.7% and UPRO 76.8%, holding the defensive basket on 83% of days.",
        "Steady bull markets with stable or falling rates. Through 2021 the reconstruction gained 40.4% against SPY's 30.5%, in the leveraged mix on every day.",
        "Selloffs where Treasuries rally. In the late 2018 selloff TMF gained 14.4% while UPRO fell 49.9%, and the reconstruction lost 16.5% against SPY's 19.2%.",
        "Long uninterrupted uptrends, where UPRO carries the portfolio. Its longest stretch in the leveraged mix lasted 397 trading days."
      ],
      "struggles_in": [
        "Slow bear markets with rising rates. Across the 2022 decline the reconstruction lost 53.0% while SPY fell 24.5%, because UPRO fell 63.9% and TMF 68.8% and the test was tripped on only about a third of days.",
        "Years when stocks rise and long bonds fall. Through 2024 UPRO gained 66.6% and TMF lost 34.6%, and the reconstruction gained only 6.0% against SPY's 25.6%.",
        "The period since its logic was set. From 14 February 2022 to 27 November 2026 the reconstruction lost 6.4% while SPY gained 76.8%, and TMF lost 84.6%.",
        "Choppy markets. Of its 50 stretches in the defensive basket, 19 lasted five trading days or fewer, each one a round trip out of and back into both leveraged funds."
      ]
    },
    "assumptions": {
      "market": [
        "**Leveraged stocks and leveraged long bonds offset each other.** The Risk ON mix only makes sense if long Treasuries rally when stocks fall. That held through most of the record and failed in 2022.",
        "**A sharp short-term drop warns of a larger one.** The exit fires on a 5% fall inside ten trading days, on the view that speed signals danger.",
        "**Gold and unleveraged Treasuries are safe to wait in.** The defensive basket is assumed to hold its value through the stretches it is used. Across all its days in our reconstruction it compounded +5.1%.",
        "**Daily-reset leverage is survivable at this mix.** Both legs are 3x funds that lose ground in volatile, directionless markets, and the strategy assumes the offsetting between them keeps that decay manageable."
      ],
      "structural": [
        "**The leveraged mix is the strategy.** Risk ON was held on 91.5% of reconstructed days, and UPRO and TMF are 91.5% of all capital deployed. The four defensive funds share the remaining 8.5%.",
        "**The detector trades return for drawdown.** The plain 55/45 mix rebalanced quarterly returned about 22.3% a year in our reconstruction, about 3.7 points more than with the detector, and its worst fall from a peak was about 13 points deeper.",
        "**The threshold is a dial, not a discovery.** In our reconstruction a 3% threshold gave about 12.0% a year and a 45.3% drawdown, 4% about 15.0% and 52.8%, 6% about 20.1% and 67.4%, and 10% about 20.2% and 70.2%. A 20-day window instead of 10 gave about 12.3% and 45.1%.",
        "**The logic was last changed on 13 February 2022.** Everything before that date is a backtest of a design chosen afterwards, and from that date to 27 November 2026 the reconstruction lost 6.4% while SPY gained 76.8%.",
        "**The record covers an unusually bond-friendly era.** It begins in 2009, after both leveraged funds launched, and until 2022 long Treasuries mostly rose when stocks fell.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is moderate**, at one change of holdings every 42.8 trading days in our reconstruction, though each switch moves the whole portfolio and none of the figures here carries a commission, a spread or a slippage assumption."
      ]
    },
    "regimes": [
      {
        "regime": "Fast crash",
        "expected": "Strong",
        "why": "A 5% drop inside ten days trips the test almost immediately and moves the whole portfolio out of both leveraged funds.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, UPRO -76.8%, TMF +35.7%. The reconstruction lost 8.6%, in the defensive basket on 83% of days."
      },
      {
        "regime": "Steady bull market",
        "expected": "Strong",
        "why": "With no sharp drops the strategy stays in 3x stocks and bonds throughout, and leveraged equity carries it.",
        "example": "2021: SPY +30.5%, UPRO +107.1%, TMF -19.5%. The reconstruction gained 40.4%, in the leveraged mix on every day."
      },
      {
        "regime": "Recovery off a low",
        "expected": "Mixed",
        "why": "The test releases only once the last ten days are free of a 5% drop, so the strategy misses part of the first rebound.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: SPY +57.4%, UPRO +242.8%. The reconstruction gained 46.1%, still in the defensive basket on 21% of days."
      },
      {
        "regime": "Slow bear market with rising rates",
        "expected": "Poor",
        "why": "A grinding decline rarely drops 5% in ten days, so the strategy stays leveraged while both of its legs fall.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, UPRO -63.9%, TMF -68.8%. The reconstruction lost 53.0%, in the leveraged mix on 66% of days."
      },
      {
        "regime": "Stocks up, long bonds down",
        "expected": "Poor",
        "why": "TMF's losses eat UPRO's gains, and the test never fires because stocks are not falling.",
        "example": "2024: SPY +25.6%, UPRO +66.6%, TMF -34.6%. The reconstruction gained 6.0%."
      },
      {
        "regime": "Choppy market with short, sharp dips",
        "expected": "Poor",
        "why": "Each 5% dip pulls the whole portfolio out of the leveraged funds and the next calm week puts it back, often at a worse price.",
        "example": "Across the reconstruction, 19 of the 50 stretches in the defensive basket lasted five trading days or fewer."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes, trading when the test flips or a weight drifts past the 5% corridor. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and no rebalance timing. Across its span it gives about 18.7% a year and a 57.8% max drawdown against a recorded {annualized_rate_of_return} and {max_drawdown_abs}, and at one change every 42.8 trading days the costs it leaves out are modest. **It begins in February 2010**, so it covers 4,233 of the record's {backtest_days} trading days and misses the first months after the leveraged funds launched."
  },
  {
    "slug": "buy-the-dips-nasdaq-100",
    "name": "Buy the Dips: Nasdaq 100",
    "symphony_url": "https://app.composer.trade/symphony/ltYJfAbjNyUjIrA2TQyS/details",
    "symphony_id": "ltYJfAbjNyUjIrA2TQyS",
    "annualized_rate_of_return": 0.16205464714971107,
    "max_drawdown": -0.2773895344048918,
    "cumulative_return": 11.530842999999999,
    "calmar_ratio": 0.5842132706894699,
    "sharpe_ratio": 0.7322510258167937,
    "standard_deviation": 0.2452043024791226,
    "min": -0.27408376468299855,
    "mean": 0.000712504373115194,
    "median": 0.00012157447014704559,
    "max": 0.35105177656652353,
    "trailing_one_month_return": 0.03244067964466324,
    "trailing_three_month_return": 0.1159198907131076,
    "trailing_one_year_return": 0.45352343785161175,
    "backtest_days": 4241,
    "description": "Buy the Dips: Nasdaq 100 is published on Composer without a named creator, and its own description says it was developed by Composer. It sits in short-term government bonds almost all the time and buys TQQQ, the 3x Nasdaq-100 fund, only for a day or two after the index has fallen sharply. On 2 December 2026 it was the fourth most-watched symphony in this site's database. It suits someone who wants a low-exposure strategy that tries to profit from panics, and who accepts lagging far behind the market in calm bull years.",
    "tags": [
      "leveraged-etfs",
      "mean-reversion"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Buy the Dips: Nasdaq 100 is a bond fund that occasionally buys a lottery ticket on a rebound. It holds BSV, short-term bonds, on about 97% of days, and switches into TQQQ only when QQQ has fallen more than 5% over the last five trading days, usually for a single day before the condition clears. The whole bet is that sharp Nasdaq selloffs tend to snap back at least partially within days, and that three times leverage on those few days is worth more than being invested the rest of the time. Its character follows from that: it does best in violent, volatile markets, including crashes, and worst in smooth rallies, where it never triggers and simply earns bond yields.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Three cautions matter. First, nearly all the return comes from about 140 days of TQQQ in seventeen years, so a handful of rebounds that did not happen would change the record a great deal. Second, the threshold is fragile: moving it from 5% to 4% raised our reconstruction from about 17.7% a year to 22.6%, and moving it to 6% cut it to 13.0%, which is the sensitivity of a parameter fitted to a small number of events. Third, the strategy holds a 3x fund on exactly the days the market is most volatile, so its best and worst single days are extreme for something that is mostly in bonds. In its favour, the years since its logic was last changed, in February 2022, were strong: our reconstruction gained 217.6% in total, about 27.3% a year, against 92.8% for QQQ."
    ],
    "how_it_works": [
      "Each day the tree asks whether QQQ's cumulative return over the last 5 trading days is below -5%. If not, the strategy holds BSV (Vanguard Short-Term Bond ETF). If it is, the strategy asks a second question: did TQQQ rise more than 5% today? If so, it stays in BSV; otherwise it holds TQQQ (ProShares UltraPro QQQ, 3x the Nasdaq-100). Composer counts the tree at 11 nodes.",
      "The rebalance setting is daily, so the test is re-run every day and the strategy moves back to BSV as soon as QQQ's five-day return recovers above -5%. In our reconstruction TQQQ was held on 137 of 4,224 days, in 76 separate episodes. The median episode lasted one day, 43 lasted exactly one day, and the longest lasted seven.",
      "The second question is a guard against buying after the bounce has already happened. A 5% one-day jump in TQQQ means the rebound may be under way, and the strategy declines to chase it. It fired on 7 of the 144 days the main test was true, and in our reconstruction removing it cut the annual return to about 13.1% and let the worst fall from a peak deepen to about 39.8%, so those seven days mattered."
    ],
    "signals": [
      {
        "name": "QQQ 5-Day Return Below -5%",
        "tag": "mean-reversion",
        "type": "Threshold",
        "indicator": [
          "Return(5)"
        ],
        "description": "The dip test. A fall of more than 5% in the Nasdaq-100 over five trading days moves the portfolio from short-term bonds into TQQQ. It was true on 144 reconstructed days out of 4,224."
      },
      {
        "name": "TQQQ 1-Day Return Above 5% Guard",
        "tag": "mean-reversion",
        "type": "Threshold",
        "indicator": [
          "Return(1)"
        ],
        "description": "Inside the dip branch, a one-day TQQQ gain above 5% keeps the strategy in BSV, so it does not buy a rebound that has already started. It blocked the trade on 7 days."
      },
      {
        "name": "BSV Default",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Short-term bonds whenever there is no dip. Held on about 97% of days, compounding +40.9% across them in our reconstruction."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Only during dips, but then fully: the strategy moves all of its money into a 3x fund on the most volatile days in the market. That is why a strategy that is in bonds 97% of the time has {standard_deviation} annualized volatility and single days as large as {worst_day} and {best_day}.",
      "hedge": "None in the usual sense. The bond default is a waiting position, not a hedge, and once in TQQQ there is no stop: a dip that keeps falling for a week is held throughout. Its worst episode, seven days in January 2022, lost 12.4% in our reconstruction.",
      "concentration": "One holding at a time, either a short-term bond fund or a 3x Nasdaq-100 fund.",
      "signal": "Two short-window tests, a 5-day return and a 1-day return. Both thresholds were fixed by hand, and the result is sensitive to the first: in our reconstruction 4% gave about 22.6% a year and 6% about 13.0%.",
      "backtest_limits": "The record begins in February 2010, when TQQQ launched, and contains only about 140 days in TQQQ. A record built on so few events is easy to fit by accident. The logic was last changed on 13 February 2022; the years since have been unusually volatile for the Nasdaq, which suits this design."
    },
    "author_note": "The symphony's own description reads: 'When I dip, you zip, we zip. This symphony capitalizes on performance dips in QQQ, a fund that tracks the Nasdaq-100 index, by buying a leveraged version of the fund. If the fund isn't dipping or is coming out of a dip, the strategy invests in short-term US government bonds to minimize risk. This symphony was developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Short-term bonds almost all the time, TQQQ for a day or two after the Nasdaq-100 falls more than 5% in a week. In our reconstruction TQQQ was held on just 137 of 4,224 days, and those days compounded +996.6% while the bond days added +40.9%. That makes it a crash-and-volatility strategy: it gained in the late 2018 selloff, the COVID crash and the 2022 bear market, and earned little more than bond yields in calm bull years.",
      "works_well_in": [
        "Crashes with sharp rebounds. Across the COVID crash the reconstruction gained 17.8% while QQQ fell 27.9%, holding TQQQ on 48% of days.",
        "Bear markets full of relief rallies. Across the 2022 decline it gained 17.9% while QQQ fell 34.3% and TQQQ 78.8%, holding TQQQ on 16% of days.",
        "Sharp selloffs that reverse. In the late 2018 selloff it gained 11.8% while QQQ fell 22.7%.",
        "Volatile years generally. In 2026 through 27 November it gained 42.6% while QQQ gained 6.5%."
      ],
      "struggles_in": [
        "Smooth bull markets, where it never triggers. Through 2023 it gained 4.7% while QQQ gained 55.9%, in bonds on 99.6% of days.",
        "Recoveries after the dip has passed. Through the COVID recovery it gained 3.5% while QQQ gained 73.3%, in bonds on every day.",
        "Dips that keep falling. Its worst episode, seven days from 19 January 2022, lost 12.4% in our reconstruction, and the 2025 spring drawdown cost 17.8% against QQQ's 22.8%.",
        "Any measure of time invested. It is in the stock market on about 3% of days, so most of the market's long-run return is simply not available to it."
      ]
    },
    "assumptions": {
      "market": [
        "**Sharp Nasdaq selloffs rebound quickly.** The strategy buys after a 5% five-day fall and expects a bounce within a day or two. Of 76 reconstructed episodes, 61 made money and the median gained 3.6%.",
        "**Three times leverage is worth it on rebound days.** The dip is bought through TQQQ rather than QQQ, so a bounce is amplified and so is a continued fall.",
        "**A bounce that has already started should not be chased.** The one-day guard skips the trade when TQQQ has just jumped more than 5%.",
        "**Short-term bonds are a safe default.** BSV moves little, compounding about 1.9% a year in our reconstruction, though it fell 6.6% during the 2022 rate rise."
      ],
      "structural": [
        "**About 140 days carry the record.** TQQQ was held on 137 reconstructed days and they compounded +996.6%; the other 4,087 days in BSV compounded +40.9%.",
        "**The threshold is fragile.** In our reconstruction a 4% trigger gave about 22.6% a year and a 6% trigger about 13.0%, against about 17.7% at the chosen 5%. A 10% trigger gave about 10.3%. A rule this sensitive to one parameter has been fitted to a small number of events.",
        "**The guard matters more than its seven trades suggest.** Removing it cut the reconstruction to about 13.1% a year, with a worst fall from a peak near 39.8%.",
        "**Episodes are very short.** The median lasted one trading day and the longest seven, so the strategy is in and out of TQQQ before a trend can form in either direction.",
        "**The years since the logic was set were strong.** From 14 February 2022 to 27 November 2026 the reconstruction gained 217.6%, against 92.8% for QQQ and 76.8% for SPY, helped by an unusually volatile Nasdaq.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is low on paper and concentrated in practice**: one change every 27.8 trading days on average, but every change is a full switch between bonds and a 3x fund, on the most volatile days in the market, where spreads and slippage are widest."
      ]
    },
    "regimes": [
      {
        "regime": "Crash with sharp rebounds",
        "expected": "Strong",
        "why": "Large five-day falls trip the test repeatedly, and the violent up days inside a crash land while the strategy is in TQQQ.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: QQQ -27.9%, TQQQ -69.8%. The reconstruction gained 17.8%, in TQQQ on 48% of days."
      },
      {
        "regime": "Bear market with relief rallies",
        "expected": "Strong",
        "why": "A grinding decline produces many sharp dips and short bounces, and the strategy spends the rest of the time in bonds rather than stocks.",
        "example": "2022 bear market, 3 Jan to 12 Oct: QQQ -34.3%, TQQQ -78.8%, BSV -6.6%. The reconstruction gained 17.9%."
      },
      {
        "regime": "Sharp correction",
        "expected": "Strong",
        "why": "A fast selloff that reverses is the exact shape the rule is built for.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: QQQ -22.7%. The reconstruction gained 11.8%, in TQQQ on 17% of days."
      },
      {
        "regime": "Smooth bull market",
        "expected": "Poor",
        "why": "Without a 5% weekly drop the strategy never buys, so it earns short-term bond yields while the index climbs.",
        "example": "2023: QQQ +55.9%, TQQQ +204.9%. The reconstruction gained 4.7%, in BSV on 99.6% of days."
      },
      {
        "regime": "Recovery off a low",
        "expected": "Poor",
        "why": "Once the five-day return is back above -5% the strategy is in bonds, so it misses the climb after the bottom.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: QQQ +73.3%. The reconstruction gained 3.5%, in BSV on every day."
      },
      {
        "regime": "Dip that keeps falling",
        "expected": "Poor",
        "why": "There is no stop inside the dip branch, so a selloff that deepens after the trigger is held in a 3x fund.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: QQQ -22.8%, TQQQ -56.8%. The reconstruction lost 17.8%, in TQQQ on 12% of days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes each day. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and trades at the close. Across the record it runs about 1.6 points a year above the recorded {annualized_rate_of_return}, which is what costs on full switches into a 3x fund on volatile days would plausibly take away, and it reproduces the recorded {max_drawdown_abs} max drawdown. Its figures are best read as ranking the regimes, not as returns. The reconstruction covers the whole record, from TQQQ's launch in February 2010."
  },
  {
    "slug": "lever-up-sp-with-a-bond-hedge",
    "name": "Lever Up S&P with a Bond Hedge",
    "symphony_url": "https://app.composer.trade/symphony/4En6mV5Km5pfgUDouCIF/details",
    "symphony_id": "4En6mV5Km5pfgUDouCIF",
    "annualized_rate_of_return": 0.21094722078109918,
    "max_drawdown": -0.6333230822893329,
    "cumulative_return": 27.317334000000002,
    "calmar_ratio": 0.3330799503131455,
    "sharpe_ratio": 0.7244044227300914,
    "standard_deviation": 0.34982442572938405,
    "min": -0.17469635093263336,
    "mean": 0.0010056125443546834,
    "median": 0.0011311886030160867,
    "max": 0.1296765354271363,
    "trailing_one_month_return": -0.0027435937411901534,
    "trailing_three_month_return": -0.15547705604032702,
    "trailing_one_year_return": 0.0025616232491005864,
    "backtest_days": 4401,
    "description": "Lever Up S&P with a Bond Hedge is published on Composer without a named creator, and its own description calls it an adaptation of #ROROMO. It holds UPRO, the 3x S&P 500 fund, while the market is trending up, and moves into intermediate Treasuries when the trend breaks. On 2 December 2026 it was the fifth most-watched symphony in this site's database. It suits someone who wants leveraged index exposure with a simple trend exit, and who can live with whipsaws and deep losses when the exit is late.",
    "tags": [
      "leveraged-etfs",
      "200d-ma"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Lever Up S&P with a Bond Hedge is a one-switch trend follower on the S&P 500. When SPY's 5-day average price is above its 100-day average, it holds UPRO, which aims for three times the index's daily move; when the short average falls below the long one, it holds IEF, a 7 to 10 year Treasury fund, and waits. The bet is the classic trend-following one: sustained uptrends are where leverage pays, and stepping aside when the trend turns avoids the worst of the leveraged fund's collapses. It is in UPRO about 80% of the time, so in practice it is a leveraged index fund with an exit door.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Three cautions matter. First, the exit door is slow: in our reconstruction the strategy still lost 31.6% across the COVID crash and 53.0% across the 2022 bear market, when it was whipsawed in and out of UPRO on bear-market rallies while IEF fell too. Second, the filter costs return as well as saving it: holding UPRO the whole time did about 29.6% a year over the same span, against about 20.1% for the strategy, and the same rule applied to unleveraged SPY lagged simply holding SPY. Third, the years since its logic was last changed, in February 2022, were weak: our reconstruction gained 55.8% in total, about 9.7% a year, against 76.8% for SPY. The 5 and 100 day windows are not a fragile peak; nearby choices land on both sides of it."
    ],
    "how_it_works": [
      "Each day the tree asks one question: is SPY's 5-day moving average of price above its 100-day moving average? If yes, the strategy holds the group Risk ON, which is UPRO (ProShares UltraPro S&P500, 3x the S&P 500). If no, it holds the group Risk OFF, which is IEF (iShares 7-10 Year Treasury Bond ETF). Composer counts the tree at 10 nodes.",
      "The rebalance setting is none with a 10% corridor. With a single holding on each side, that means the strategy trades only when the answer to the question changes. In our reconstruction that happened 72 times from June 2010 to November 2026, about once every 57 trading days, and UPRO was held on 79.7% of days.",
      "The two sides of the switch behave very differently. UPRO stretches were long, with a median of about 62 trading days and a longest of 343. IEF stretches were short, with a median of 13 trading days, and 12 of the 37 lasted five days or fewer, which is the signature of a filter that steps out and is pulled back in before a decline develops."
    ],
    "signals": [
      {
        "name": "SPY 5-Day vs 100-Day Moving Average",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(5)",
          "MA(100)"
        ],
        "description": "The only signal. While the 5-day average price of SPY is above its 100-day average the strategy holds UPRO; otherwise it holds IEF. The 5-day average smooths out single-day noise, so the switch needs a few days below the long average to trigger."
      },
      {
        "name": "UPRO Risk On",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Three times the daily move of the S&P 500, held on about 80% of reconstructed days. Those days compounded +1,773.9% in our reconstruction."
      },
      {
        "name": "IEF Risk Off",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Intermediate Treasuries while the trend is down. Across all the days it was held, IEF compounded +8.7% in our reconstruction, so the risk-off side is a waiting room, not a source of return."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "Three times the S&P 500 on about 80% of days, through a daily-reset fund whose value decays in choppy markets. The worst single day in the record was {worst_day}.",
      "hedge": "IEF, intermediate Treasuries, once the trend has broken. It is a hedge only when bonds rise as stocks fall. In 2022 they did not: IEF fell 15.4% from 3 January to 12 October, and the strategy lost 53.0% in our reconstruction across that window.",
      "concentration": "One holding at a time, either a 3x S&P 500 fund or an intermediate Treasury fund.",
      "signal": "A single moving-average crossover on SPY. It reacts in days to weeks, so a crash faster than that is taken in full, and choppy markets produce repeated false exits and re-entries. In our reconstruction 20 of the 36 UPRO stretches lost money; a handful of long uptrends carried the rest.",
      "backtest_limits": "The record begins in 2009, shortly after UPRO launched, and spans one of the strongest periods for US stocks on record. The logic was last changed on 13 February 2022, and the years since have been weak for it relative to the index."
    },
    "author_note": "The symphony's own description reads: 'Know when to hold 'em, know when to fold 'em. This strategy uses 100-day moving average to decide what to do. When the market is doing well, the strategy takes on more risk by holding a leveraged S&P 500 ETF. When the market is shaky, it folds into treasury bonds. This strategy is an adaptation of #ROROMO.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold UPRO while SPY's 5-day average is above its 100-day average, hold IEF otherwise. In our reconstruction it was in UPRO on about 80% of days, and those days compounded +1,773.9% while the IEF days added +8.7%. It does best in long, steady uptrends and worst in fast crashes and choppy declines, where the crossover is late out and early back in.",
      "works_well_in": [
        "Long steady bull markets. Through 2021 the reconstruction gained 92.2% while SPY gained 30.5%, in UPRO on 99% of days.",
        "Strong trending years. Through 2024 it gained 47.8% while SPY gained 25.6%.",
        "Recoveries once the trend is re-established. From 8 April to 31 December 2025 it gained 44.4% while SPY gained 38.5%.",
        "Slow selloffs that give the crossover time. In the late 2018 selloff it lost 12.8% while SPY fell 19.2% and UPRO 49.9%."
      ],
      "struggles_in": [
        "Bear markets with sharp rallies and falling bonds. Across the 2022 decline it lost 53.0% while SPY fell 24.5%, whipsawed back into UPRO three times and holding a falling IEF in between.",
        "Fast crashes. Across the COVID crash it lost 31.6%, nearly as much as SPY's 33.7%, because UPRO fell hard in the days before the crossover triggered.",
        "V-shaped recoveries. Through the COVID recovery it gained 57.5%, level with SPY's 57.4% but far below UPRO's 242.8%, because it stayed in IEF until 26 May 2020.",
        "Sideways years. In 2026 through 27 November it gained 3.3% while SPY gained 7.4%, after three switches."
      ]
    },
    "assumptions": {
      "market": [
        "**Uptrends persist.** The strategy holds three times the index on the view that once the short average is above the long one, the rise tends to continue long enough for leverage to pay.",
        "**Downtrends are where leveraged funds are destroyed.** Stepping out when the trend breaks is assumed to avoid most of a 3x fund's collapse. Holding UPRO throughout had a worst fall from a peak of about 76.8% in our reconstruction, against about 62.9% for the strategy.",
        "**Intermediate Treasuries are a safe place to wait.** IEF is assumed to hold its value or rise when stocks fall. That held in 2018 and 2020 and failed in 2022.",
        "**Trends turn slowly enough to catch.** A 5-day against 100-day crossover needs days to weeks to react, so the strategy assumes declines unfold over that kind of horizon."
      ],
      "structural": [
        "**The return comes from a few long uptrends.** Of 36 reconstructed UPRO stretches, 20 lost money; the four best, starting in September 2010, November 2012, November 2016 and May 2020, gained between 54.9% and 176.9% each.",
        "**The filter trades return for drawdown.** Holding UPRO throughout gave about 29.6% a year in our reconstruction, against about 20.1% for the strategy. The same rule on unleveraged SPY gave about 9.5% a year against 14.3% for simply holding SPY.",
        "**The windows are not a fragile peak.** In our reconstruction 5 against 150 days gave about 22.3% a year, 5 against 200 about 22.7%, 10 against 100 about 23.1%, and 5 against 50 about 14.3%, against about 20.1% for the chosen 5 against 100.",
        "**The years since the logic was set were weak.** From 14 February 2022 to 27 November 2026 the reconstruction gained 55.8%, about 9.7% a year, against 76.8% for SPY.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is low**: 72 switches in our reconstruction, about one every 57 trading days, each a full move between two very liquid funds.",
        "**Our reconstruction starts in June 2010**, about a year after the record does, and gives about 20.1% a year with a worst fall from a peak of about 62.9%, close to the record over a slightly shorter span."
      ]
    },
    "regimes": [
      {
        "regime": "Long steady bull market",
        "expected": "Strong",
        "why": "The short average stays above the long one for months, so the strategy holds three times the index through the whole rise.",
        "example": "2021: SPY +30.5%, UPRO +107.1%. The reconstruction gained 92.2%, in UPRO on 99% of days."
      },
      {
        "regime": "Trending recovery",
        "expected": "Strong",
        "why": "Once the crossover turns up, the strategy rides the rest of the recovery at three times the index.",
        "example": "8 Apr to 31 Dec 2025: SPY +38.5%, UPRO +130.3%. The reconstruction gained 44.4%, in UPRO on 86% of days."
      },
      {
        "regime": "Slow correction",
        "expected": "Mixed",
        "why": "A decline that builds over weeks gives the crossover time to move the strategy into bonds before the worst of it.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, UPRO -49.9%, IEF +3.4%. The reconstruction lost 12.8%, in IEF on 84% of days."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "The 5-day average needs several down days to cross below the 100-day, and UPRO can lose a large share of its value in that time.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, UPRO -76.8%, IEF +6.4%. The reconstruction lost 31.6%, moving to IEF at the end of February."
      },
      {
        "regime": "V-shaped recovery",
        "expected": "Poor",
        "why": "The crossover turns back up only after the rebound is well under way, so the steepest leveraged gains are missed.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: SPY +57.4%, UPRO +242.8%. The reconstruction gained 57.5%, back in UPRO from 26 May."
      },
      {
        "regime": "Choppy bear market, bonds falling",
        "expected": "Poor",
        "why": "Bear-market rallies pull the short average back above the long one, so the strategy buys UPRO near local highs, and the bond side gives no shelter when rates are rising.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, UPRO -63.9%, IEF -15.4%. The reconstruction lost 53.0%, with three separate UPRO stretches."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes each day. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and trades at the close. Across its span the reconstruction gives about 20.1% a year against the recorded {annualized_rate_of_return}, over a slightly shorter period, and a similar worst fall from a peak. Its figures are best read as ranking the regimes, not as returns. The reconstruction starts in June 2010, about a year after the record begins."
  },
  {
    "slug": "pick-the-trending-sector",
    "name": "Pick the Trending Sector",
    "symphony_url": "https://app.composer.trade/symphony/r3qLHM97G5JlMPvXlj7Z/details",
    "symphony_id": "r3qLHM97G5JlMPvXlj7Z",
    "annualized_rate_of_return": 0.09828189100381768,
    "max_drawdown": -0.5052020649901818,
    "cumulative_return": 6.440999000000001,
    "calmar_ratio": 0.19453976500616185,
    "sharpe_ratio": 0.5924738975997624,
    "standard_deviation": 0.18831722256341565,
    "min": -0.11914572803497048,
    "mean": 0.00044275015411630473,
    "median": 0.0009326104796141266,
    "max": 0.09858537394633804,
    "trailing_one_month_return": 0.02114698109745672,
    "trailing_three_month_return": -0.036078594646187234,
    "trailing_one_year_return": 0.04738735165236263,
    "backtest_days": 5394,
    "description": "Pick the Trending Sector is published on Composer without a named creator, and its own description says it was developed by Composer. Once a month it holds the three of the eleven US stock market sectors that have risen most over the last 200 trading days, in equal parts. On 2 December 2026 it was the sixth most-watched symphony in this site's database. It suits someone who wants plain, unleveraged sector rotation and accepts trailing the index in years led by a single sector it does not hold.",
    "tags": [
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Pick the Trending Sector is sector momentum in its simplest form. It owns the eleven Vanguard sector funds as candidates, ranks them once a month by their return over the last 200 trading days, and holds the top three in equal thirds. The bet is that sector leadership persists: a sector that has led for most of a year tends to keep leading for at least another month, so following the leaders should beat holding everything. There is no leverage, no bonds and no cash, so it is always fully in stocks; its only defence is that in a falling market the leaders are often the defensive sectors.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The record starts in 2005 and so includes the 2008 financial crisis, which is where its deepest loss sits; our reconstruction starts in November 2010. Over that span it did about 13.0% a year against 13.9% for SPY, with a similar worst fall from a peak, so the rotation roughly matched the market rather than beating it. Where it earned its keep was 2022: holding energy, utilities and staples, it finished the bear market almost flat while SPY fell 24.5%. The cost is the other side of the same coin: in 2023 it gained 12.5% against SPY's 26.7%, because a year that starts after a bear market is led by sectors that were losing the year before. The 200-day window is not a fragile peak; nearby windows and different numbers of sectors land between about 10.9% and 13.8% a year."
    ],
    "how_it_works": [
      "The tree is a single filter inside an equal-weight block. Its candidates are the eleven Vanguard sector ETFs: VDE (energy), VNQ (real estate), VHT (health care), VFH (financials), VOX (communication services), VPU (utilities), VAW (materials), VGT (information technology), VIS (industrials), VDC (consumer staples) and VCR (consumer discretionary). The filter sorts them by cumulative return over the last 200 trading days and keeps the top three, each at one third. Composer counts the tree at 14 nodes.",
      "The rebalance setting is monthly, so the ranking is redone on the first trading day of each month and the three holdings are reset to equal weights. Between rebalances the weights drift with prices and the holdings do not change, however the ranking moves.",
      "In our reconstruction from November 2010 the line-up changed in 114 of 193 months, with 138 sector swaps in total. Information technology was held most often, on 47.2% of days, and materials least, on 14.5%; every one of the eleven sectors was held at some point."
    ],
    "signals": [
      {
        "name": "Top 3 Sectors by 200-Day Return",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "Return(200)"
        ],
        "description": "Ranks the eleven Vanguard sector funds by cumulative return over the last 200 trading days and holds the three highest, in equal thirds. Redone on the first trading day of each month."
      },
      {
        "name": "Monthly Rebalance",
        "tag": "momentum",
        "type": "Composition",
        "indicator": [],
        "description": "The only time the strategy trades. A sector that falls out of the top three mid-month is held until the next month begins."
      }
    ],
    "risk_profile": {
      "verdict": "Moderate",
      "leverage": "None. Eleven plain Vanguard sector index funds, three held at a time.",
      "hedge": "None. The strategy is always fully invested in stocks. Its only protection is that in a bear market the sectors that have held up best are often defensive ones, such as utilities, staples and, in 2022, energy.",
      "concentration": "Three sectors at a time, so it can miss a rally led by a sector outside the top three and can be heavily exposed to one theme. Information technology was held on nearly half of all days in our reconstruction.",
      "signal": "A single 200-day momentum ranking, redone monthly. It is slow by design: it moves into a new leader only after most of a year of outperformance, and out of a fading one only after the 200-day return has turned.",
      "backtest_limits": "The record starts in 2005 and includes the 2008 financial crisis, which our reconstruction does not cover. The logic was last changed on 13 February 2022, and the years since were a good test: they contain a bear market, a recovery led by one sector and a broad rally."
    },
    "author_note": "The symphony's own description reads: 'Health care, real estate, consumer staples, oh my. This strategy is diversified across all eleven stock market sectors. But it doesn't hold them all at once. Once a month, this strategy invests in the three sectors with the best performance over the past 200 days. This symphony was developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Each month, hold the three of the eleven US stock sectors with the best 200-day return. In our reconstruction from November 2010 it did about 13.0% a year against SPY's 13.9%, with a similar worst fall from a peak. It shines when one group of sectors keeps leading through a decline, as energy, utilities and staples did in 2022, and lags when leadership changes abruptly.",
      "works_well_in": [
        "Bear markets with clear defensive leaders. Across the 2022 decline the reconstruction lost 0.5% while SPY fell 24.5%, holding energy on every day.",
        "Recoveries led by the sectors that held up in the fall. Through the COVID recovery it gained 64.7% while SPY gained 57.4%, holding technology and health care throughout.",
        "Long trends in a single sector. Information technology was held on 47.2% of reconstructed days, more than any other sector.",
        "Corrections that leave defensive sectors on top. In the late 2018 selloff it lost 15.5% while SPY fell 19.2%."
      ],
      "struggles_in": [
        "Abrupt changes in leadership. Through 2023 it gained 12.5% while SPY gained 26.7%, still holding parts of 2022's winners as technology took over.",
        "Fast crashes, where every sector falls together. Across the COVID crash it lost 32.2% while SPY fell 33.7%.",
        "Broad rallies led by sectors it is not holding. Through 2021 it gained 25.0% while SPY gained 30.5%.",
        "Choppy years. In 2026 through 27 November it gained 4.6% while SPY gained 7.4%."
      ]
    },
    "assumptions": {
      "market": [
        "**Sector leadership persists.** A sector that has led over the last 200 trading days is assumed to keep leading for at least another month.",
        "**Three sectors are enough diversification.** Holding three of eleven trades breadth for the chance to concentrate in the leaders.",
        "**Monthly is often enough.** A sector that turns down mid-month is held until the next rebalance, on the view that a 200-day ranking rarely changes fast enough to matter.",
        "**The defensive sectors will lead in a bear market.** With no bonds or cash, the strategy relies on the ranking rotating into utilities, staples or other resilient sectors as a decline develops."
      ],
      "structural": [
        "**The rotation roughly matched the market.** Over our reconstruction from November 2010 it did about 13.0% a year against SPY's 13.9% and against about 12.1% for holding all eleven sectors equally, rebalanced monthly.",
        "**Its edge was concentrated in one year.** In 2022 it finished nearly flat while SPY fell 24.5%. In 2021, 2023, 2024 and 2026 to date it trailed SPY, by between 2.8 and 14.2 points.",
        "**The parameters are not a fragile peak.** In our reconstruction holding 1, 2, 4 or 5 sectors gave between about 11.2% and 13.8% a year, and ranking over 21, 63, 126, 150 or 250 days gave between about 10.9% and 13.4%, against about 13.0% for the chosen three sectors over 200 days.",
        "**The years since the logic was set were level with the market.** From 14 February 2022 to 27 November 2026 the reconstruction gained 77.2%, about 12.7% a year, against 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is moderate**: the line-up changed in 114 of 193 reconstructed months, usually one sector at a time, in some of the most liquid sector funds available."
      ]
    },
    "regimes": [
      {
        "regime": "Bear market with defensive leaders",
        "expected": "Strong",
        "why": "The 200-day ranking rotates into the sectors that are holding up, so the strategy is concentrated in them as the market falls.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%. The reconstruction lost 0.5%, holding VDE on every day and VPU and VDC on 68% of days each."
      },
      {
        "regime": "Recovery led by earlier leaders",
        "expected": "Strong",
        "why": "If the sectors that fell least in the decline also lead the rebound, the strategy is already in them.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: SPY +57.4%. The reconstruction gained 64.7%, holding VGT and VHT on every day."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "A pullback that spares the leading sectors costs a little less than the market; one that hits them costs about the same.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%. The reconstruction lost 15.5%. 2025 spring drawdown: SPY -18.8%, reconstruction -18.5%."
      },
      {
        "regime": "Broad bull market",
        "expected": "Mixed",
        "why": "When most sectors rise together, holding three of them gives roughly the market's return, minus whatever the leaders it is missing add.",
        "example": "2024: SPY +25.6%. The reconstruction gained 22.2%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "Every sector falls at once and a monthly ranking cannot react, so the strategy takes nearly the whole hit.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%. The reconstruction lost 32.2%, holding VGT, VPU and VHT."
      },
      {
        "regime": "Abrupt change of leadership",
        "expected": "Poor",
        "why": "A 200-day ranking takes months to replace last year's leaders, so a new leader's first months are missed.",
        "example": "2023: SPY +26.7%. The reconstruction gained 12.5%, still holding VDE on 42% of days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes, rebalanced on the first trading day of each month. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and trades at the close. The reconstruction starts in November 2010, so it does not cover the record's first five years or the 2008 crisis; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "the-not-boring-rising-rates-with-vol-switch",
    "name": "The Not Boring: Rising Rates with Vol Switch",
    "symphony_url": "https://app.composer.trade/symphony/GgJ8sChXZn6IXmiylDNw/details",
    "symphony_id": "GgJ8sChXZn6IXmiylDNw",
    "annualized_rate_of_return": 0.19593118524793907,
    "max_drawdown": -0.28228925887880074,
    "cumulative_return": 18.700917999999998,
    "calmar_ratio": 0.6940794914625532,
    "sharpe_ratio": 0.9926776610265665,
    "standard_deviation": 0.20063757935356352,
    "min": -0.06941161781166594,
    "mean": 0.0007903509642330458,
    "median": 0.0009645733438854442,
    "max": 0.11719079428977297,
    "trailing_one_month_return": 0.022266734012052147,
    "trailing_three_month_return": 0.010976434570293403,
    "trailing_one_year_return": -0.1598504142853232,
    "backtest_days": 4197,
    "description": "The Not Boring: Rising Rates with Vol Switch is published on Composer without a named creator, and its own description says it was developed by Composer. It holds a risk parity blend of three leveraged funds, Nasdaq-100, financials and long Treasuries, and adds gold and the US dollar whenever either stocks or long bonds have just fallen sharply. On 2 December 2026 it was the seventh most-watched symphony in this site's database. It suits someone who wants leveraged growth with a built-in brake and can accept frequent trading and years when every asset it holds falls together.",
    "tags": [
      "leveraged-etfs",
      "max-drawdown"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "The Not Boring is leveraged risk parity with a brake. In calm markets it holds TQQQ, FAS and TMF, three times the Nasdaq-100, financials and long Treasuries, weighted so that each contributes roughly equal volatility. Whenever QQQ has had a peak-to-trough fall of more than 6% inside the last ten trading days, or TMF one of more than 7%, it switches to a risk-off mix that adds GLD and UUP, gold and the US dollar, to the same three funds and again weights everything by inverse volatility, which in practice puts most of the money in the dollar fund. The bet is that a recent sharp fall in stocks or bonds signals a dangerous market, and that stepping into the calmest assets until it passes is worth more than the rebounds it misses. Financials are in the mix because the description aims it at rising rates, which tend to help banks.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The brake is the strategy: in our reconstruction the three-fund core held all the time did about 25.5% a year with a worst fall from a peak near 69.8%, and the switch cut that to about 22.1% a year and 27.0%. Three cautions matter. First, the brake is mostly about bonds, not stocks: the TMF test alone put it in risk-off on about a third of all days, the QQQ test on about a tenth. Second, it trades constantly, switching 354 times in our reconstruction with a median stay of about nine days on each side, so costs matter; that is the likeliest reason our cost-free figures run above the record. Third, the brake cannot help when everything falls at once: in 2026 through 27 November the reconstruction lost 13.8% while SPY gained 7.4%, as TMF, gold and TQQQ all fell."
    ],
    "how_it_works": [
      "The tree asks two questions in order each day. First: has QQQ's maximum drawdown over the last 10 trading days been more than 6%? If yes, it holds the Risk Off group. If no, it asks: has TMF's maximum drawdown over the last 10 trading days been more than 7%? If yes, it holds the Risk Off group again; if no, it holds the Risk On group. Composer counts the tree at 28 nodes.",
      "Risk On is TMF (Direxion Daily 20+ Year Treasury Bull 3x), FAS (Direxion Daily Financial Bull 3x) and TQQQ (ProShares UltraPro QQQ), weighted by inverse volatility over the last 45 trading days, so the calmest fund gets the most money. In our reconstruction the average Risk On mix was 38.6% TMF, 31.6% FAS and 29.8% TQQQ. Risk Off is the same three plus GLD (SPDR Gold Shares) and UUP (Invesco DB US Dollar Index Bullish Fund), again inverse-volatility weighted over 45 days. Because UUP moves far less than the others, it took on average 52.6% of Risk Off, GLD 24.8%, and the three leveraged funds only about 22% between them.",
      "The rebalance setting is none with a 5% corridor: the strategy trades when it switches between groups or when any weight drifts more than 5 points from its inverse-volatility target. In our reconstruction from June 2010 it was in Risk Off on 44.1% of days and switched 354 times, about once every 12 trading days. Risk Off stretches had a median length of 8.5 trading days and Risk On stretches 9."
    ],
    "signals": [
      {
        "name": "QQQ 10-Day Max Drawdown Above 6%",
        "tag": "max-drawdown",
        "type": "Threshold",
        "indicator": [
          "Drawdown(10)"
        ],
        "description": "The stock-market brake. A peak-to-trough fall of more than 6% in the Nasdaq-100 within the last ten trading days moves the strategy to Risk Off. It was the trigger on 9.7% of reconstructed days."
      },
      {
        "name": "TMF 10-Day Max Drawdown Above 7%",
        "tag": "max-drawdown",
        "type": "Threshold",
        "indicator": [
          "Drawdown(10)"
        ],
        "description": "The bond-market brake, checked only when the QQQ test passes. A fall of more than 7% in the 3x long Treasury fund within ten trading days also moves it to Risk Off. It was the trigger on 34.4% of reconstructed days, so it does most of the switching."
      },
      {
        "name": "Inverse Volatility Weighting (45 Days)",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Both groups weight their funds by the inverse of their volatility over the last 45 trading days, so each fund contributes roughly equal risk. In Risk Off this puts most of the money in the low-volatility dollar fund."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "In Risk On, everything is 3x: TQQQ, FAS and TMF. In Risk Off, the three leveraged funds shrink to about a fifth of the portfolio on average. The worst single day in the record was {worst_day}.",
      "hedge": "The Risk Off mix of gold and the US dollar, triggered by recent sharp falls in stocks or long bonds. It is a partial hedge: the leveraged funds stay in the mix at reduced weight, and gold and the dollar do not always rise when the others fall.",
      "concentration": "Three leveraged funds in Risk On, five funds in Risk Off. Long Treasuries carry the largest single weight in Risk On, so a bond selloff hits the strategy directly until the TMF test trips.",
      "signal": "Two 10-day maximum-drawdown tests. They react within days, which catches fast declines but also produces frequent false alarms: 354 switches in our reconstruction. The result is sensitive to the TMF threshold: in our reconstruction 5% gave about 14.7% a year, 7% about 22.1% and 15% about 22.5% but with a worst fall from a peak near 55.5%.",
      "backtest_limits": "The record begins in 2010, when TQQQ launched, so it contains no 2008-style crisis. The logic was last changed on 13 February 2022, and since then it has broadly kept pace with SPY in our reconstruction while losing ground badly in 2026."
    },
    "author_note": "The symphony's own description reads: 'Risk Parity, but make it Fed-friendly. This symphony seeks to navigate a rising interest rate environment by including financials and avoiding equity and bond market volatility. The symphony is Risk On if treasuries and the Nasdaq 100 are stable; otherwise, it adds Risk-Off assets, including gold and the US dollar. The Risk-On assets are an inverse-volatility-weighted blend of 3x levered ETFs, representing large-cap equities, financials, and long-dated treasuries. This symphony was developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "A risk parity blend of TQQQ, FAS and TMF, with a brake: after a sharp 10-day fall in QQQ or TMF it adds gold and the US dollar and weights everything by volatility, which moves most of the money into the dollar fund. In our reconstruction the brake turned a three-fund core that did about 25.5% a year with a worst fall near 69.8% into a strategy that did about 22.1% with a worst fall near 27.0%.",
      "works_well_in": [
        "Crashes that hit stocks while bonds rally. Across the COVID crash the reconstruction lost 13.2% while SPY fell 33.7%, in Risk Off on 88% of days.",
        "Bear markets that hit stocks and bonds together. Across the 2022 decline it lost 12.6% while SPY fell 24.5% and TMF 68.8%, in Risk Off on 87% of days with the dollar rising.",
        "Strong, calm bull markets. Through 2023 it gained 73.6% while SPY gained 26.7%, and through 2021 57.4% against 30.5%.",
        "Sharp corrections. In the late 2018 selloff it lost 7.6% while SPY fell 19.2%."
      ],
      "struggles_in": [
        "Years when everything it holds falls. In 2026 through 27 November it lost 13.8% while SPY gained 7.4%, as TMF, gold and TQQQ all fell.",
        "Bull markets with volatile bonds. Through 2024 it gained 7.1% while SPY gained 25.6%, in Risk Off on 58% of days as TMF fell 34.6%.",
        "Fast recoveries. Through the COVID recovery it gained 47.0% while SPY gained 57.4% and TQQQ 353.0%, in Risk Off on about half the days.",
        "Strong rallies after a scare. From 8 April to 31 December 2025 it gained 20.0% while SPY gained 38.5%."
      ]
    },
    "assumptions": {
      "market": [
        "**A recent sharp fall signals danger.** A 10-day drop of more than 6% in QQQ or 7% in TMF is assumed to mean the market is unstable enough to step back.",
        "**Equal risk is better than equal money.** Weighting by inverse volatility stops the most volatile fund from dominating, which is the core idea of risk parity.",
        "**Stocks and long bonds usually offset each other.** The Risk On blend relies on Treasuries rising when stocks fall. In 2022 they fell together, and only the brake limited the damage.",
        "**Gold and the dollar are calm shelters.** The Risk Off mix assumes they hold their value when the others are falling. The dollar rose 18.1% in the 2022 decline; in 2026 gold fell with everything else."
      ],
      "structural": [
        "**The brake trades return for a much shallower drawdown.** The always-on core did about 25.5% a year in our reconstruction with a worst fall near 69.8%; with the brake, about 22.1% and 27.0%.",
        "**It is mostly a bond-volatility switch.** The TMF test decided Risk Off on 34.4% of reconstructed days, the QQQ test on 9.7%. In total it was in Risk Off on 44.1% of days.",
        "**It trades very often.** 354 switches in our reconstruction, about one every 12 trading days, with a median stay of about nine days on each side, plus corridor rebalances in between. Costs on that much trading in 3x funds are the likeliest reason the record runs below our cost-free figures.",
        "**The TMF threshold matters most.** In our reconstruction a 5% TMF trigger gave about 14.7% a year, 10% about 22.6% with a worst fall near 31.3%, and 15% about 22.5% with a worst fall near 55.5%. The QQQ threshold matters less: 5% to 10% gave between about 20.1% and 22.5% a year.",
        "**The years since the logic was set were level with the market overall.** From 14 February 2022 to 27 November 2026 the reconstruction gained 71.5%, about 11.9% a year, against 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**"
      ]
    },
    "regimes": [
      {
        "regime": "Crash with bonds rallying",
        "expected": "Strong",
        "why": "The QQQ test trips within days and the Risk Off mix leans on the dollar and gold, while TMF in the mix rises.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, TQQQ -69.8%, TMF +35.7%. The reconstruction lost 13.2%, in Risk Off on 88% of days."
      },
      {
        "regime": "Stocks and bonds falling together",
        "expected": "Strong",
        "why": "Falling bonds trip the TMF test, so the strategy spends most of the decline in the dollar-heavy Risk Off mix.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, TMF -68.8%, UUP +18.1%. The reconstruction lost 12.6%, in Risk Off on 87% of days."
      },
      {
        "regime": "Calm bull market",
        "expected": "Strong",
        "why": "Neither test trips for long, so the strategy holds three leveraged funds and captures a multiple of the rally.",
        "example": "2023: SPY +26.7%, TQQQ +204.9%, TMF -17.4%. The reconstruction gained 73.6%."
      },
      {
        "regime": "Sharp correction",
        "expected": "Strong",
        "why": "A fast fall in QQQ moves most of the money into the dollar before the worst of it.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, TMF +14.4%. The reconstruction lost 7.6%."
      },
      {
        "regime": "Bull market with volatile bonds",
        "expected": "Poor",
        "why": "Repeated sharp falls in TMF keep pulling the strategy into Risk Off, so it misses much of the stock rally.",
        "example": "2024: SPY +25.6%, TMF -34.6%. The reconstruction gained 7.1%, in Risk Off on 58% of days."
      },
      {
        "regime": "Everything falls",
        "expected": "Poor",
        "why": "When stocks, long bonds and gold all decline, both groups lose money and the brake only changes which losses it takes.",
        "example": "2026 through 27 November: SPY +7.4%, TQQQ -6.1%, TMF -18.7%, GLD -16.0%. The reconstruction lost 13.8%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each Risk Off share comes from evaluating this strategy's own symphony tree over those closes each day, including its 45-day inverse-volatility weights. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and trades at the close. Across the record it runs about 2.6 points a year above the recorded {annualized_rate_of_return}, which is roughly what costs on 354 switches in leveraged funds would take away, with a similar max drawdown. Its figures are best read as ranking the regimes, not as returns. The reconstruction starts in June 2010, close to the start of the record."
  },
  {
    "slug": "hedgefundies-leveraged-stocks-and-bonds",
    "name": "Hedgefundies: Leveraged Stocks and Bonds",
    "symphony_url": "https://app.composer.trade/symphony/ugS2TJ8Ko9rcgScpYIFC/details",
    "symphony_id": "ugS2TJ8Ko9rcgScpYIFC",
    "annualized_rate_of_return": 0.22965677829289732,
    "max_drawdown": -0.7073765844274289,
    "cumulative_return": 36.014178,
    "calmar_ratio": 0.3246598535330204,
    "sharpe_ratio": 0.856104848405764,
    "standard_deviation": 0.29151408052268657,
    "min": -0.17398768145609822,
    "mean": 0.000990343721087382,
    "median": 0.001711426887043288,
    "max": 0.14604521422256833,
    "trailing_one_month_return": -0.009795630013229806,
    "trailing_three_month_return": -0.08938109407380701,
    "trailing_one_year_return": -0.049768074337589674,
    "backtest_days": 4401,
    "description": "Hedgefundies: Leveraged Stocks and Bonds is published on Composer without a named creator. Its own description says the strategy was proposed in 2019 by Hedgefundie, a member of the Bogleheads forum, and adapted into a symphony by Composer. It holds 55% in a 3x S&P 500 fund and 45% in a 3x long Treasury fund, reset every quarter. On 2 December 2026 it was the eighth most-watched symphony in this site's database. It suits someone who wants the original leveraged risk parity idea in its plainest form and understands that it depends on stocks and bonds moving in opposite directions.",
    "tags": [
      "leveraged-etfs",
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Hedgefundies is the plain version of #HFEA, one of the best-known leveraged strategies on the internet: 55% UPRO, three times the S&P 500, and 45% TMF, three times long-dated Treasuries, reset to those weights once a quarter. There are no signals. The whole bet is that stocks and long bonds move in opposite directions, so that leveraging both gives a higher return than either alone while each cushions the other's falls. For twelve years that is exactly what happened: in our reconstruction the daily returns of the two funds were negatively correlated in every calendar year from 2010 to 2021, and the strategy compounded about 38% a year.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Since 2022 the bet has failed. When inflation forced rates up, stocks and bonds fell together, and the two funds' daily returns have been positively correlated in every year since. From its peak in December 2021 to October 2023 our reconstruction lost the full recorded {max_drawdown_abs}, and at 27 November 2026 it was still about 40% below that peak. Across the years since the logic was last changed, in February 2022, it lost about 5.1% a year while SPY gained 76.8% in total; Composer's own out-of-sample figures agree. The 55/45 split is a convention, not an optimum: in our reconstruction a 70/30 split did better on both return and drawdown over the same span, because the bond leg has been the weaker one."
    ],
    "how_it_works": [
      "The symphony is a single specified-weight block: 55% UPRO (ProShares UltraPro S&P500, 3x the S&P 500) and 45% TMF (Direxion Daily 20+ Year Treasury Bull 3x). Composer counts the tree at 4 nodes. There are no conditions, filters or indicators anywhere in it.",
      "The rebalance setting is quarterly. On the first trading day of each quarter the strategy sells whichever fund has grown past its target and buys the other, restoring 55/45. Between resets the weights drift with prices, and because both funds are 3x leveraged the drift can be large: in our reconstruction the UPRO weight ranged from 16.4% to 76.3% between resets.",
      "Both funds reset their leverage daily, so over long periods their returns differ from three times the index they track, and in volatile, directionless markets they lose value even if the index ends flat. The quarterly rebalance is what turns those two decaying funds into a portfolio: it repeatedly sells the one that has risen and buys the one that has fallen."
    ],
    "signals": [
      {
        "name": "55/45 Fixed Allocation",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "Fifty-five percent UPRO and forty-five percent TMF at each quarterly reset. No signal can change these weights; they are the strategy."
      },
      {
        "name": "Quarterly Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "On the first trading day of each quarter the weights are reset to 55/45. This is the only trading the strategy does. In our reconstruction quarterly did better than monthly, yearly or daily resets over the same span."
      }
    ],
    "risk_profile": {
      "verdict": "Extremely Aggressive",
      "leverage": "Everything is 3x, all the time: a 3x S&P 500 fund and a 3x long Treasury fund, both resetting daily. The worst single day in the record was {worst_day}.",
      "hedge": "Each leg is meant to hedge the other. That works only while stocks and long bonds move in opposite directions. When they fell together in 2022, there was no hedge at all, and the strategy fell further than either the stock market or the bond market.",
      "concentration": "Two funds. The portfolio is a leveraged bet on two assets and on the relationship between them.",
      "signal": "There is no signal. The strategy never steps aside, so every decline in either leg is taken in full at three times leverage.",
      "backtest_limits": "The record begins in 2009, shortly after UPRO launched, and its first twelve years coincide with falling interest rates, which favoured long bonds throughout. A long period of rising rates, like the one that began in 2022, is the environment the design is weakest in, and the record contains only one."
    },
    "author_note": "The symphony's own description reads: 'The granddaddy of internet-famous investing strategies. In 2019, Hedgefundie, a member of the Bogleheads investing forum, proposed a simple strategy to replicate an aggressive risk parity portfolio. Two uncorrelated, leveraged assets, equities and bonds, are combined with the goal of achieving higher risk adjusted returns than an equivalent unleveraged portfolio. This strategy was developed by Hedgefundie and adapted into a symphony by Composer.' Composer's public record lists no creator for it. This library also has a page for Hedgefundies Refined, a version with a crash detector.",
    "tldr": {
      "thesis": "Fifty-five percent 3x S&P 500, forty-five percent 3x long Treasuries, reset each quarter. It worked spectacularly while stocks and bonds moved in opposite directions, compounding about 38% a year in our reconstruction from 2010 through 2021, and failed when they began moving together in 2022: it lost the full recorded {max_drawdown_abs} from December 2021 to October 2023 and has not recovered.",
      "works_well_in": [
        "Bull markets with falling or stable rates. In 2019 and 2020 the reconstruction gained 75.3% and 76.2%.",
        "Crashes in which bonds rally. Across the COVID crash it lost 24.5% while UPRO fell 76.8%, because TMF rose 35.7%.",
        "Recoveries. Through the COVID recovery it gained 87.0% while SPY gained 57.4%.",
        "Strong equity years even with weak bonds. Through 2021 it gained 43.4% while SPY gained 30.5%, though TMF fell 19.5%."
      ],
      "struggles_in": [
        "Rising-rate bear markets. Across the 2022 decline it lost 65.9% while SPY fell 24.5%, as UPRO fell 63.9% and TMF 68.8%.",
        "Stock selloffs when bonds do not rally. In the 2025 spring drawdown it lost 29.6% while SPY fell 18.8%, with TMF flat.",
        "Rallies with falling bonds. Through 2024 it gained 15.9% while SPY gained 25.6%, as TMF fell 34.6%.",
        "Any sustained period of rising long-term rates. Since February 2022 TMF has lost 84.6% in our reconstruction, and the strategy lost about 5.1% a year."
      ]
    },
    "assumptions": {
      "market": [
        "**Stocks and long bonds move in opposite directions.** This is the whole design. In our reconstruction the two funds' daily returns were negatively correlated in every year from 2010 to 2021 and positively correlated in every year from 2022 to 2026.",
        "**Long bonds rise in a crash.** That held in the COVID crash, when TMF rose 35.7%, and failed in 2022, when it fell 68.8%.",
        "**Leverage is worth its decay.** Both funds lose value in choppy markets because they reset daily; the design assumes the trend in each is strong enough to outrun that.",
        "**Rebalancing captures the swing between them.** Selling the winner and buying the loser each quarter is assumed to add return as long as the two keep moving in opposite directions."
      ],
      "structural": [
        "**There is no signal, so there is nothing to overfit in the timing.** The only choices are two weights and a quarterly schedule, and both come from the strategy's public origin rather than from tuning to this backtest.",
        "**But 55/45 is a convention, not an optimum.** In our reconstruction 70/30 gave about 26.7% a year with a worst fall from a peak near 66.4%, and 40/60 about 15.5% with a worst fall near 75.4%, against about 21.8% for 55/45. Over this span more stock and less bond was better on both counts.",
        "**The unleveraged version is much calmer.** The same 55/45 mix in SPY and TLT gave about 9.5% a year with a worst fall near 28.4% in our reconstruction.",
        "**The worst drawdown is recent and unrepaired.** Our reconstruction reproduces the recorded {max_drawdown_abs} max drawdown exactly, from December 2021 to October 2023, and at 27 November 2026 it was still about 40% below its December 2021 peak.",
        "**The years since the logic was set were poor.** From 14 February 2022 to 27 November 2026 the reconstruction lost 22.0%, about 5.1% a year, while SPY gained 76.8%. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {deepest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Trading is minimal.** Four resets a year in two liquid funds, so the absence of a cost model matters little, though the leveraged funds' own fees and decay are already in their prices."
      ]
    },
    "regimes": [
      {
        "regime": "Bull market, rates falling or stable",
        "expected": "Strong",
        "why": "Both legs rise, or one rises strongly while the other holds, and leverage multiplies both.",
        "example": "2019: the reconstruction gained 75.3%. 2020, including the COVID crash: +76.2%."
      },
      {
        "regime": "Crash with bonds rallying",
        "expected": "Mixed",
        "why": "TMF's rise offsets part of UPRO's fall, so the strategy falls far less than leveraged stocks but still takes a large loss.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: UPRO -76.8%, TMF +35.7%, SPY -33.7%. The reconstruction lost 24.5%."
      },
      {
        "regime": "Recovery",
        "expected": "Strong",
        "why": "After a crash the quarterly reset has moved money into the beaten-down stock leg, which then leads the rebound.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: UPRO +242.8%, TMF -9.0%, SPY +57.4%. The reconstruction gained 87.0%."
      },
      {
        "regime": "Rally with bonds falling",
        "expected": "Mixed",
        "why": "The stock leg carries the portfolio while the bond leg drags on it.",
        "example": "2024: UPRO +66.6%, TMF -34.6%, SPY +25.6%. The reconstruction gained 15.9%."
      },
      {
        "regime": "Stock selloff, bonds flat",
        "expected": "Poor",
        "why": "With no bond rally to offset it, the stock leg's 3x fall comes through almost undiluted.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: UPRO -48.9%, TMF -0.2%, SPY -18.8%. The reconstruction lost 29.6%."
      },
      {
        "regime": "Rising rates, stocks and bonds falling together",
        "expected": "Poor. The worst case.",
        "why": "Both legs fall at three times leverage and the rebalance keeps buying whichever has fallen more.",
        "example": "2022 bear market, 3 Jan to 12 Oct: UPRO -63.9%, TMF -68.8%, SPY -24.5%. The reconstruction lost 65.9%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and the reconstruction is this symphony's fixed 55/45 mix evaluated over those closes with a reset on the first trading day of each quarter. It has no fees and no slippage, which matter little for four trades a year. It reproduces the recorded {max_drawdown_abs} max drawdown exactly; its annual return, about 21.8%, is a little below the recorded {annualized_rate_of_return} because it starts in June 2010, about a year after the record does. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "opus-12",
    "name": "Opus-12",
    "symphony_url": "https://app.composer.trade/symphony/jbmgniwubCEFBt1aClhM/details",
    "symphony_id": "jbmgniwubCEFBt1aClhM",
    "annualized_rate_of_return": 0.11503269602946631,
    "max_drawdown": -0.21771954605231103,
    "cumulative_return": 1.2618790000000002,
    "calmar_ratio": 0.5283526358346697,
    "sharpe_ratio": 0.9168750474584952,
    "standard_deviation": 0.12777602499988144,
    "min": -0.07574429693217843,
    "mean": 0.0004648994007373975,
    "median": 0.0009222549647236455,
    "max": 0.06021256920951834,
    "trailing_one_month_return": 0.0008292017053059819,
    "trailing_three_month_return": -0.06603278474620289,
    "trailing_one_year_return": 0.04257020670912759,
    "backtest_days": 1888,
    "description": "Opus-12 is published on Composer without a named creator, and its own description says it is managed by the Composer Investment Committee. It is a multi-strategy portfolio of five fixed sleeves: an efficient core, a gold and managed futures hedge, sector momentum, large-cap value and commodity trend following. On 2 December 2026 it was the eleventh most-watched symphony in this site's database. It suits someone who wants a diversified, unleveraged alternative to a 60/40 portfolio and accepts trailing the stock market in strong bull years.",
    "tags": [
      "momentum",
      "managed-futures"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Opus-12 is a diversified portfolio built from five sleeves, each a small strategy of its own, held at fixed weights: 15% in NTSX, a fund that holds US stocks with a Treasury futures overlay; 25% in gold and DBMF, a managed futures fund; 25% in the two Vanguard sector funds with the best 200-day return; 20% in four large-cap value funds; and 15% in seven commodity funds, each held only while its 42-day return beats short-term Treasuries. The bet is diversification across return sources that rarely all fail at once: stocks, trend-following futures, gold, commodities and value. Its stated goal is to beat a 60/40 stocks and bonds portfolio on risk-adjusted return while roughly matching its volatility.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Against its own benchmark, our reconstruction from July 2019 largely bears the stated goal out: about 12.7% a year against 9.4% for a quarterly-rebalanced 60/40 mix of SPY and BND, on similar volatility. The difference came almost entirely from 2022, when managed futures rose 31.5% and the portfolio lost only 5.9% while 60/40 lost 20.5%. Two cautions apply. In the COVID crash it fell exactly as far as 60/40, 21.0%, so 'lower drawdowns' held in a rate shock but not in a fast crash. And in calm bull markets it trails: through 2023 it gained 11.6% against 60/40's 17.8% and SPY's 26.7%. The record is short, beginning in 2019, when DBMF launched."
    ],
    "how_it_works": [
      "The top level is a specified-weight block of five named groups. Efficient Core, 15%: NTSX (WisdomTree U.S. Efficient Core Fund, roughly 90% US large caps with a Treasury futures overlay). Volatility Hedge, 25%: GLD (SPDR Gold Shares) and DBMF (iMGP DBi Managed Futures Strategy ETF), weighted by inverse volatility over 30 trading days. Large Cap Value, 20%: VLUE, FNDX, VTV and RWL, four value-tilted large-cap funds, weighted by inverse volatility over 21 trading days. Composer counts the tree at 74 nodes.",
      "Sector Momentum, 25%: the same eleven Vanguard sector funds as Pick the Trending Sector, ranked by 200-day cumulative return, with the top two held equally. In our reconstruction information technology was picked on 46.2% of days and energy on 36.7%. Commodity Momentum, 15%: seven equal sub-sleeves (agriculture DBA, base metals DBB, oil DBO, uranium URA, timber WOOD, gold GLD and energy DBE), each holding its commodity fund while that fund's 42-day return beats SHV's, and SHV (iShares Short Treasury Bond ETF) otherwise. On average 43.3% of the commodity sleeve sat in SHV.",
      "The rebalance setting is none with a 2% corridor: the tree is evaluated every day, and the portfolio trades whenever a holding changes or any weight drifts more than 2 points from its target. With seven commodity switches and a sector ranking inside it, the set of holdings changed 786 times in our reconstruction, but most of those changes touch only a few percent of the portfolio."
    ],
    "signals": [
      {
        "name": "Top 2 Sectors by 200-Day Return",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "Return(200)"
        ],
        "description": "Inside the 25% Sector Momentum sleeve, holds the two of the eleven Vanguard sector funds with the best 200-day return, in equal halves."
      },
      {
        "name": "Commodity 42-Day Return vs SHV",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(42)"
        ],
        "description": "Seven separate tests, one per commodity fund. Each holds its commodity while its 42-day return beats short-term Treasuries, and SHV otherwise. On average 43.3% of the sleeve was in SHV."
      },
      {
        "name": "Gold and Managed Futures Hedge",
        "tag": "managed-futures",
        "type": "Composition",
        "indicator": [],
        "description": "A fixed 25% in GLD and DBMF, weighted by 30-day inverse volatility. DBMF follows trends across futures markets and rose 31.5% in the 2022 decline, which is where most of the strategy's edge over 60/40 came from."
      },
      {
        "name": "Fixed Sleeve Weights",
        "tag": "momentum",
        "type": "Composition",
        "indicator": [],
        "description": "Fifteen, twenty-five, twenty-five, twenty and fifteen percent across the five sleeves, held by a 2% rebalance corridor. The signals act only inside the sleeves."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "Light and indirect. NTSX holds Treasury futures on top of its stocks, so the 15% core sleeve carries about 1.5 times exposure; nothing else is leveraged. The worst single day in the record was {worst_day}.",
      "hedge": "Built in rather than switched on: a quarter of the portfolio is always in gold and managed futures, and the commodity sleeve moves to short-term Treasuries when trends fade. The hedge works best in slow, inflationary declines like 2022 and least in sudden crashes.",
      "concentration": "Low. In our reconstruction the portfolio held between 10 and 16 funds on any day, 13 at the median, across stocks, sectors, value, gold, managed futures, commodities and short-term Treasuries; the largest single average weight was NTSX at 15%.",
      "signal": "Two kinds of trend signal inside the sleeves: a 200-day sector ranking and seven 42-day commodity tests. In our reconstruction changing the commodity window to 21, 63 or 126 days, or holding one or three sectors instead of two, moved the annual return by under a point.",
      "backtest_limits": "The record begins in 2019, because DBMF launched that May, so it covers about seven years with one crash, one bear market and two strong bull runs. Its description says the Composer Investment Committee updates it quarterly; the public record shows its logic last changed on 13 February 2022."
    },
    "author_note": "The symphony's own description reads: 'The all-in-one solution for systematic investing. Opus combines multiple strategies with a data-driven approach to navigate uncertainty and change. Opus is powered by Composer's innovative technology and our team's best thinking. This symphony is actively managed and will be updated quarterly by the Composer Investment Committee. This version of Opus aims to deliver better risk-adjusted returns and lower drawdowns than a 60/40 stocks/bonds portfolio while roughly matching its volatility.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Five fixed sleeves: a stock core, a gold and managed futures hedge, sector momentum, large-cap value and commodity trend following. In our reconstruction from July 2019 it did about 12.7% a year against 9.4% for 60/40, on similar volatility, with nearly all of the gap earned in 2022, when managed futures soared while stocks and bonds fell together.",
      "works_well_in": [
        "Rate-driven bear markets. Across the 2022 decline the reconstruction lost 5.9% while 60/40 lost 20.5% and SPY 24.5%, with DBMF up 31.5%.",
        "Recoveries with commodities and gold rising. From 8 April to 31 December 2025 it gained 29.2% while 60/40 gained 24.1%.",
        "Broad rallies. Through 2021 it gained 20.6% while 60/40 gained 16.9%.",
        "Choppy years with strong trends outside stocks. In 2026 through 27 November it gained 6.4% while 60/40 gained 4.6%."
      ],
      "struggles_in": [
        "Bull markets led by large technology stocks. Through 2023 it gained 11.6% while 60/40 gained 17.8% and SPY 26.7%, as DBMF fell 8.7%.",
        "Fast crashes. Across the COVID crash it lost 21.0%, the same as 60/40.",
        "Strong equity years generally. Through 2024 it gained 12.2% while 60/40 gained 15.7%.",
        "Any comparison with an all-stock portfolio in a long bull market. Over the reconstruction SPY did about 14.5% a year."
      ]
    },
    "assumptions": {
      "market": [
        "**Different return sources fail at different times.** Stocks, trend-following futures, gold, commodities and value are assumed not to all fall together.",
        "**Managed futures pay off when stocks and bonds fall together.** That held strongly in 2022, when DBMF rose 31.5%, and is where most of the edge over 60/40 came from.",
        "**Commodity trends persist for weeks.** Each commodity is held while its 42-day return beats short-term Treasuries, on the view that a trend in place for two months tends to continue.",
        "**Sector and value tilts add something over the index.** The sector sleeve follows 200-day leaders and the value sleeve leans away from the most expensive stocks."
      ],
      "structural": [
        "**It met its stated goal over the reconstruction, mostly because of one year.** In our reconstruction, about 12.7% a year against 9.4% for 60/40, on almost the same volatility. Outside 2022 the record is mixed: it beat 60/40 in 2021 and trailed it in 2023 and 2024.",
        "**The sleeves were similar in return but very different in risk.** In our reconstruction each sleeve alone did between about 9.2% and 14.1% a year, but the Volatility Hedge sleeve's worst fall from a peak was about 11.5% against about 37.4% for Large Cap Value.",
        "**The parameters are not a fragile peak.** Commodity windows of 21, 63 or 126 days gave between about 12.4% and 13.0% a year, and holding one or three sectors about 12.1% and 12.8%, against about 12.7% as built.",
        "**The years since the logic was set beat 60/40.** From 14 February 2022 to 27 November 2026 the reconstruction gained 55.1%, about 9.6% a year, against 44.2% for 60/40 and 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**The record is short.** About {backtest_days} trading days from 2019, limited by DBMF's launch, which is enough for one crash and one bear market but not for a full cycle."
      ]
    },
    "regimes": [
      {
        "regime": "Rate-driven bear market",
        "expected": "Strong",
        "why": "Managed futures and commodities trend up while stocks and bonds fall together, and a quarter of the portfolio is always in gold and managed futures.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, BND -14.5%, DBMF +31.5%. The reconstruction lost 5.9%; 60/40 lost 20.5%."
      },
      {
        "regime": "Broad recovery with real assets rising",
        "expected": "Strong",
        "why": "Stocks, gold and commodity trends all contribute at once.",
        "example": "8 Apr to 31 Dec 2025: SPY +38.5%, GLD +44.0%, DBMF +20.2%. The reconstruction gained 29.2%; 60/40 gained 24.1%."
      },
      {
        "regime": "Broad bull market",
        "expected": "Mixed",
        "why": "About 60% of the portfolio is in stock funds, so it captures a moderate share of a rally, and more than 60/40 when commodities and managed futures also trend.",
        "example": "2021: SPY +30.5%, DBMF +11.3%. The reconstruction gained 20.6%; 60/40 gained 16.9%."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "The hedge sleeve softens a pullback about as much as bonds do in 60/40.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: SPY -18.8%. The reconstruction lost 11.1%; 60/40 lost 11.3%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "Trend signals and managed futures need time to turn, and in a sudden liquidation gold and commodities fall too.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, GLD -3.6%, DBMF -6.6%. The reconstruction lost 21.0%, the same as 60/40."
      },
      {
        "regime": "Narrow, technology-led bull market",
        "expected": "Poor",
        "why": "Most of the portfolio is outside large-cap growth, and managed futures can lose money when trends reverse.",
        "example": "2023: SPY +26.7%, DBMF -8.7%. The reconstruction gained 11.6%; 60/40 gained 17.8%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and the reconstruction evaluates this strategy's own symphony tree over those closes each day, including its inverse-volatility weights and 2% corridor. The 60/40 comparison is 60% SPY and 40% BND, rebalanced quarterly. Neither has fees or slippage. Across the record the reconstruction runs about a point a year above the recorded {annualized_rate_of_return} with a similar max drawdown. Its figures are best read as ranking the regimes, not as returns. The reconstruction starts in July 2019, close to the start of the record."
  },
  {
    "slug": "copy-the-dragon-portfolio",
    "name": "Copy the Dragon Portfolio",
    "symphony_url": "https://app.composer.trade/symphony/vWMM10oxpSNOXY6vPuJ6/details",
    "symphony_id": "vWMM10oxpSNOXY6vPuJ6",
    "annualized_rate_of_return": 0.11281693560107198,
    "max_drawdown": -0.3587499550170685,
    "cumulative_return": 4.435338,
    "calmar_ratio": 0.3144723337894339,
    "sharpe_ratio": 0.8559877785334365,
    "standard_deviation": 0.13571198016777736,
    "min": -0.07328230769696475,
    "mean": 0.00046098331914360926,
    "median": 0.0009391426539567815,
    "max": 0.06849300150016457,
    "trailing_one_month_return": 0.002031776535184049,
    "trailing_three_month_return": -0.052783432356474314,
    "trailing_one_year_return": -0.01796213526382573,
    "backtest_days": 3990,
    "description": "Copy the Dragon Portfolio is published on Composer without a named creator. Its own description says it was inspired by the Artemis Dragon Portfolio and developed by Composer, with some creative license. It splits the money across five fixed sleeves: long volatility, trend following, gold, a 3x S&P 500 fund and a 3x long Treasury fund. On 2 December 2026 it was the thirteenth most-watched symphony in this site's database. It suits someone who wants an all-weather mix with a leveraged core and accepts that its stock and bond legs can fall together.",
    "tags": [
      "leveraged-etfs",
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Copy the Dragon Portfolio is an all-weather portfolio built to do something in every kind of market. It holds five sleeves at fixed weights: 24% in UPRO, three times the S&P 500, for growth; 18% in TMF, three times long Treasuries, for falling rates; 19% in gold; 18% in a trend-following sleeve that holds nine country stock funds and six commodity funds only while each beats intermediate Treasuries; and 21% in a 'long volatility' sleeve of VIXM, mid-term VIX futures, and UUP, the US dollar fund. The idea is that growth assets carry it in good times while gold, volatility, the dollar and trend following carry it through bad ones.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction matches the record closely and shows three things. First, the leveraged core decides the outcome: UPRO and TMF are 42% of the money and carry most of the risk, and in 2022, when both fell more than 60%, the portfolio lost 33.3% against 20.5% for 60/40. Second, the 'long volatility' sleeve is mostly the dollar: it is weighted by inverse volatility, so UUP took about four fifths of it and VIXM only about a fifth. Third, the protective sleeves do their job at a price: without the long volatility sleeve our reconstruction would have returned about 14.3% a year but with a worst fall from a peak near 46.3%. Against 60/40 overall it earned more and fell further, for about the same return per unit of volatility."
    ],
    "how_it_works": [
      "The top level is a specified-weight block of five named groups. Secular Growth Assets, 24%: UPRO (ProShares UltraPro S&P500). Interest Rate Linked, 18%: TMF (Direxion Daily 20+ Year Treasury Bull 3x). Fiat Alternatives, 19%: GLD (SPDR Gold Shares). Long Volatility, 21%: VIXM (ProShares VIX Mid-Term Futures) and UUP (Invesco DB US Dollar Index Bullish Fund), weighted by inverse volatility over 26 trading days. Composer counts the tree at 111 nodes, almost all of them in the fifth sleeve.",
      "Trend and Momentum, 18%: two equal halves, which the description identifies as the #DEMAMO and #COMMO symphonies. The equity half splits equally across nine countries, Australia, Germany, Spain, France, the UK, Japan, Italy, the USA and the Netherlands, each holding its country fund while that fund's 252-day return beats IEF's (iShares 7-10 Year Treasury Bond ETF), and IEF otherwise. The commodity half does the same for gold, agriculture, base metals, oil, uranium and timber, using a 21-day comparison. In our reconstruction the equity half sat in IEF 39.3% of the time and the commodity half 48.7%.",
      "The rebalance setting is none with a 5% corridor: the tree is evaluated every day, and the portfolio trades when a holding changes or a weight drifts more than 5 points from target. The fifteen small switches inside the trend sleeve change the set of holdings often, but each moves only about 1% of the portfolio; the four large sleeves are effectively a static allocation."
    ],
    "signals": [
      {
        "name": "Country Fund 252-Day Return vs IEF",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(252)"
        ],
        "description": "Nine separate tests in the equity momentum half of the trend sleeve. Each country fund is held while its one-year return beats intermediate Treasuries, and IEF otherwise. Each controls 1% of the portfolio."
      },
      {
        "name": "Commodity Fund 21-Day Return vs IEF",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(21)"
        ],
        "description": "Six separate tests in the commodity half of the trend sleeve, on a one-month window. Each controls 1.5% of the portfolio."
      },
      {
        "name": "Long Volatility Sleeve",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Twenty-one percent in VIXM and UUP, weighted by 26-day inverse volatility. Because the dollar fund is far calmer, UUP held about 80% of the sleeve on average and VIXM about 20%."
      },
      {
        "name": "Fixed Core Weights",
        "tag": "leveraged-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "Twenty-four percent UPRO, eighteen percent TMF and nineteen percent GLD at all times, held by a 5% corridor. No signal touches these sleeves."
      }
    ],
    "risk_profile": {
      "verdict": "Moderate",
      "leverage": "Forty-two percent of the portfolio is in 3x funds, UPRO and TMF, at all times, which makes its stock and bond exposure larger than its weights suggest. The worst single day in the record was {worst_day}.",
      "hedge": "Gold, the dollar, mid-term VIX futures and the trend sleeve's move into Treasuries are all meant to offset the growth assets. In the COVID crash they did, with VIXM up 97.7%. In 2022 the leveraged bond leg fell alongside the stock leg, and the hedges could not cover both.",
      "concentration": "Spread across up to twenty funds, but the risk is concentrated: UPRO and TMF together are 42% of the money and, at three times leverage, most of the volatility.",
      "signal": "Fifteen trend tests, each moving about 1% of the portfolio. They barely affect the result: in our reconstruction changing the equity window to 126 or 200 days, or the commodity window to 10, 42 or 63 days, kept the return between about 11.3% and 11.7% a year.",
      "backtest_limits": "The record begins in 2011, when VIXM launched, and its first eleven years were a period of falling rates that suited the leveraged bond leg. The logic was last changed on 13 February 2022, and the years since have been weaker than 60/40 in our reconstruction."
    },
    "author_note": "The symphony's own description reads: 'The serpent represents times of growth and stability, the hawk times of change and volatility. And what do you get when you combine a serpent and a hawk? A dragon. This symphony is based on the Artemis Dragon Portfolio, which seeks to perform well both in times of growth and decline by balancing five high-level asset classes. We took some creative license in the implementation of this strategy to leverage the power of Composer and improve on the static ETF approaches currently available to retail investors. The symphony includes the #DEMAMO and #COMMO symphonies. This symphony was inspired by the Artemis Dragon Portfolio and developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Five fixed sleeves: 3x S&P 500, 3x long Treasuries, gold, trend following, and a long volatility sleeve that is mostly the US dollar. In our reconstruction from March 2011 it did about 11.6% a year against 9.2% for 60/40, with deeper falls, and its leveraged stock and bond legs made 2022 its worst year by far.",
      "works_well_in": [
        "Crashes with volatility spiking and bonds rallying. Across the COVID crash the reconstruction lost 18.0% while 60/40 lost 21.0% and SPY 33.7%, with VIXM up 97.7% and TMF up 35.7%.",
        "Recoveries with gold rising. From 8 April to 31 December 2025 it gained 36.2% while 60/40 gained 24.1%, with gold up 44.0%.",
        "Growth years with falling rates. In 2019 and 2020 it gained 35.0% and 31.3%.",
        "Sharp corrections. In the late 2018 selloff it lost 9.0% while SPY fell 19.2%."
      ],
      "struggles_in": [
        "Rising-rate bear markets. Across the 2022 decline it lost 33.3% while 60/40 lost 20.5%, as UPRO fell 63.9% and TMF 68.8%.",
        "Years when gold and long bonds fall. In 2026 through 27 November it gained 0.8% while 60/40 gained 4.6%, with GLD down 16.0% and TMF 18.7%.",
        "Stock selloffs without a bond rally. In the 2025 spring drawdown it lost 13.7% while 60/40 lost 11.3%.",
        "Calm, narrow bull markets. Through 2023 it gained 16.0% while 60/40 gained 17.8% and SPY 26.7%, as VIXM fell 43.9%."
      ]
    },
    "assumptions": {
      "market": [
        "**Different assets win in different regimes.** Growth assets in expansions, long bonds when rates fall, gold in currency stress, volatility in crashes, trend following in sustained moves.",
        "**Long Treasuries rise when stocks fall.** The 3x bond leg is the main growth-era hedge. It worked in 2018 and 2020 and failed badly in 2022.",
        "**Volatility and the dollar spike in a crisis.** VIXM rose 97.7% in the COVID crash, and UUP rose 18.1% in the 2022 decline.",
        "**Trends persist long enough to follow.** Country funds are held while they beat Treasuries over a year, commodities over a month."
      ],
      "structural": [
        "**Our reconstruction matches the record closely.** About 11.6% a year with a worst fall from a peak near 36.0%, from March 2011, against a recorded {annualized_rate_of_return} and {max_drawdown_abs}.",
        "**The leveraged core drives the result.** UPRO alone did about 26.6% a year over the reconstruction and TMF lost about 5.0% a year. The worst fall ran from December 2021 to October 2022, and at 27 November 2026 the portfolio was still about 9% below its December 2021 peak.",
        "**The protective sleeves cost return and cut risk.** Without the long volatility sleeve our reconstruction did about 14.3% a year with a worst fall near 46.3%; without the trend sleeve, about 12.6% and 39.6%.",
        "**The long volatility sleeve is mostly the dollar.** Inverse-volatility weighting gave UUP about 80% of it on average; VIXM, which lost about 17.3% a year on its own, averaged about 4.3% of the whole portfolio.",
        "**The trend parameters barely matter.** Fifteen tests each move about 1% of the money, and changing their windows moved the annual return by less than half a point.",
        "**The years since the logic was set were weak.** From 14 February 2022 to 27 November 2026 the reconstruction gained 28.9%, about 5.4% a year, against 44.2% for 60/40 and 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**"
      ]
    },
    "regimes": [
      {
        "regime": "Crash with volatility spike",
        "expected": "Strong",
        "why": "VIXM and TMF rise while UPRO falls, and the dollar firms, so most of the hedges pay at once.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, UPRO -76.8%, VIXM +97.7%, TMF +35.7%. The reconstruction lost 18.0%; 60/40 lost 21.0%."
      },
      {
        "regime": "Recovery with gold rising",
        "expected": "Strong",
        "why": "The leveraged stock leg rebounds while the gold sleeve also climbs.",
        "example": "8 Apr to 31 Dec 2025: SPY +38.5%, UPRO +130.3%, GLD +44.0%. The reconstruction gained 36.2%; 60/40 gained 24.1%."
      },
      {
        "regime": "Sharp correction",
        "expected": "Strong",
        "why": "Long bonds, gold and volatility all rose while stocks fell.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, TMF +14.4%, VIXM +32.9%. The reconstruction lost 9.0%; 60/40 lost 11.0%."
      },
      {
        "regime": "Broad bull market",
        "expected": "Mixed",
        "why": "UPRO carries the gains while the volatility sleeve and TMF drag.",
        "example": "2024: SPY +25.6%, TMF -34.6%, GLD +27.0%. The reconstruction gained 16.7%; 60/40 gained 15.7%."
      },
      {
        "regime": "Stock selloff without a bond rally",
        "expected": "Poor",
        "why": "UPRO falls at three times the market and TMF provides no offset.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: SPY -18.8%, UPRO -48.9%, TMF -0.2%. The reconstruction lost 13.7%; 60/40 lost 11.3%."
      },
      {
        "regime": "Rising rates, stocks and bonds falling together",
        "expected": "Poor. The worst case.",
        "why": "The two leveraged legs, 42% of the money, both collapse, and the dollar and volatility sleeves are too small to offset them.",
        "example": "2022 bear market, 3 Jan to 12 Oct: UPRO -63.9%, TMF -68.8%, UUP +18.1%, VIXM +20.5%. The reconstruction lost 33.3%; 60/40 lost 20.5%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and the reconstruction evaluates this strategy's own symphony tree over those closes each day, including its 26-day inverse-volatility weights and 5% corridor. The 60/40 comparison is 60% SPY and 40% BND, rebalanced quarterly. Neither has fees or slippage. The reconstruction starts in March 2011, close to the start of the record, and comes within a few tenths of a point of the recorded {annualized_rate_of_return} and {max_drawdown_abs}. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "the-anti-esg-portfolio",
    "name": "The Anti-ESG Portfolio",
    "symphony_url": "https://app.composer.trade/symphony/6lLWbBtodpMpQjZlP1Od/details",
    "symphony_id": "6lLWbBtodpMpQjZlP1Od",
    "annualized_rate_of_return": 0.18554838065737833,
    "max_drawdown": -0.35404893596186715,
    "cumulative_return": 2.85284,
    "calmar_ratio": 0.5240755212363153,
    "sharpe_ratio": 0.9676861929212329,
    "standard_deviation": 0.19602223796837057,
    "min": -0.11740307234578862,
    "mean": 0.0007527302110615574,
    "median": 0.0011326754494730418,
    "max": 0.09483643357215099,
    "trailing_one_month_return": 0.04668126050324295,
    "trailing_three_month_return": -0.05151709408021643,
    "trailing_one_year_return": 0.015029007113928516,
    "backtest_days": 1996,
    "description": "The Anti-ESG Portfolio is published on Composer without a named creator. It holds the S&P 500 while the market is rising, and when SPY's return over the last 60 trading days is 1% or less it switches to the two strongest of four industry funds: energy, aerospace and defense, video gaming, and leisure. On 2 December 2026 it was the fourteenth most-watched symphony in this site's database. It suits someone who wants the index most of the time and accepts that the industry funds can fall harder than it in a crash.",
    "tags": [
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "The Anti-ESG Portfolio is a market switch with a sector rotation inside it. Most of the time it simply holds SPY. When SPY's cumulative return over the last 60 trading days is 1% or less, it sells SPY and holds the two of four industry funds that have risen most over the same 60 days: ESPO (video gaming and esports), IYE (US energy), ITA (US aerospace and defense) and PEJ (leisure and entertainment). The bet is that when the broad market stalls, some of these industries keep going on their own drivers, such as oil prices or defense spending, and a 60-day ranking can find them. Its own description calls it AI-powered; the tree is this single rule, with no other inputs.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The record and our reconstruction both start in January 2019, once ESPO had 60 days of history. Over that span the reconstruction did about 20.0% a year against 15.6% for SPY, with almost the same volatility. Most of the gap came from two years: in 2022 it gained 3.1% while SPY fell 18.6%, holding energy and defense, and in 2025 it gained 28.5% against SPY's 18.0%. The switch itself does real work but not most of it: holding the top two industry funds all the time would have returned about 18.7% a year. The cost shows in fast crashes, where it can rotate out of SPY into funds that then fall further: across the COVID crash it lost 35.2% while SPY fell 33.7%."
    ],
    "how_it_works": [
      "The tree is one condition. If SPY's cumulative return over the last 60 trading days is less than or equal to 1%, a filter ranks ESPO, IYE, ITA and PEJ by their own 60-day cumulative return and holds the top two in equal halves. Otherwise it holds SPY alone. Composer counts the tree at 11 nodes.",
      "The rebalance setting is none, with a 5% corridor. The condition and the ranking are checked every trading day, and the strategy trades when the set of holdings changes or a weight drifts more than 5 points from its target. So it can switch on any day, not only at the start of a month.",
      "In our reconstruction from January 2019 it held SPY on 74.4% of trading days and made 38 separate trips into the industry funds, with 122 changes of holdings in total. Of all days, ITA was held on 19.1%, IYE on 15.7%, ESPO on 12.6% and PEJ on 3.8%."
    ],
    "signals": [
      {
        "name": "SPY 60-Day Return Switch",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Return(60)"
        ],
        "description": "If SPY's cumulative return over the last 60 trading days is 1% or less, the strategy leaves SPY for the industry funds. Above 1% it holds SPY alone."
      },
      {
        "name": "Top 2 Industry Funds by 60-Day Return",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "Return(60)"
        ],
        "description": "Ranks ESPO, IYE, ITA and PEJ by cumulative return over the last 60 trading days and holds the two highest in equal halves. Used only while the switch is off SPY."
      },
      {
        "name": "5% Corridor Rebalance",
        "tag": "momentum",
        "type": "Composition",
        "indicator": [],
        "description": "Checked every trading day. The strategy trades when its holdings change or a weight drifts more than 5 points from target."
      }
    ],
    "risk_profile": {
      "verdict": "Moderate",
      "leverage": "None. SPY and four plain industry ETFs.",
      "hedge": "None. The switch moves from one stock holding to another, never to bonds or cash. It protects only when the leading industries are rising while the market stalls, as energy and defense did in 2022.",
      "concentration": "Usually one fund, SPY. Inside the switch, two narrow industry funds at a time, each of which has fallen more than half from a peak since 2019 when held on its own.",
      "signal": "One 60-day return threshold on SPY and one 60-day ranking, both checked daily. A threshold of 1% means it also switches when the market is flat, not only when it is falling. The results move a good deal with the settings: in our reconstruction other lookbacks, thresholds and numbers of funds gave between about 14.1% and 24.0% a year.",
      "backtest_limits": "The record starts in January 2019, so it holds under eight years and one bear market, 2022, which happened to be led by energy and defense. The logic was last changed on 13 February 2022, and the years since include the strategy's two best years against SPY."
    },
    "author_note": "The symphony's own description reads: 'While virtue-signaling funds are off chasing feel-good narratives, this portfolio is busy chasing market signals. This AI-powered automated portfolio monitors the market and switches positions at just the right time based on real-time data. The portfolio moves into \"sin stocks\" like defense, energy, gaming, and entertainment when the overall market is down. Otherwise it holds the good ol' S&P 500. It's built for investors who put profits over politics.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold SPY while its 60-day return is above 1%; otherwise hold the two strongest of four industry funds: energy, defense, video gaming and leisure. In our reconstruction from January 2019 it did about 20.0% a year against SPY's 15.6%, most of the gap from 2022 and 2025. It shines when one of those industries leads through a weak market and lags in fast crashes and choppy years.",
      "works_well_in": [
        "Bear markets led by energy or defense. Across the 2022 decline the reconstruction lost 5.6% while SPY fell 24.5%, holding IYE on 77% of days and ITA on 67%.",
        "Rebounds after a stall. Through the 2025 recovery it gained 48.8% while SPY gained 38.5%, holding ITA and ESPO for part of it.",
        "Steady bull markets, where it simply holds SPY. In 2024 it held SPY on 98% of days and gained 26.0% against SPY's 25.6%.",
        "Pullbacks that the industry funds ride out. In the 2025 spring drawdown it lost 17.6% while SPY fell 18.8%."
      ],
      "struggles_in": [
        "Fast crashes. Across the COVID crash it lost 35.2% while SPY fell 33.7%, holding ESPO and ITA on 83% of days.",
        "Choppy years. In 2026 through 27 November it gained 1.4% while SPY gained 7.4%.",
        "Rallies that start from a flat patch. In 2019 it gained 22.5% while SPY gained 26.0%, rotating out of SPY on about a fifth of days.",
        "Markets where the four industries lag together. The switch has no exit to bonds or cash."
      ]
    },
    "assumptions": {
      "market": [
        "**A stalling market is a signal.** A 60-day SPY return of 1% or less is assumed to mark a period when the broad index is worth leaving.",
        "**Some industries run on their own drivers.** Energy, defense, gaming and leisure are assumed to have reasons to rise, such as oil prices or defense budgets, that do not depend on the broad market.",
        "**Sixty-day leaders keep leading.** The two industry funds with the best 60-day return are assumed to keep outperforming while the market is weak.",
        "**Stock risk is acceptable in a downturn.** The strategy never holds bonds or cash, so in a broad sell-off it is still fully in stocks."
      ],
      "structural": [
        "**Both halves contribute.** In our reconstruction from January 2019, always holding SPY gave about 15.6% a year, always holding the top two industry funds gave about 18.7%, and the switch between them about 20.0%. Holding all four industry funds equally, rebalanced monthly, gave about 14.1%.",
        "**The edge is concentrated in a few years.** In 2022 the reconstruction beat SPY by 21.7 points, in 2025 by 10.5 and in 2023 by 5.6. It trailed SPY in 2019 by 3.5 points and in 2026 to date by 6.0, and was within one point of it in 2020, 2021 and 2024.",
        "**The settings matter.** In our reconstruction thresholds from minus 5% to plus 5% gave between about 15.5% and 20.6% a year; SPY lookbacks of 21 to 126 days gave between about 16.7% and 23.7%; ranking lookbacks of 21 to 126 days gave between about 14.1% and 20.2%; and holding one, three or all four funds gave about 24.0%, 16.8% and 15.9%.",
        "**The years since the logic was set held up.** From 14 February 2022 to 27 November 2026 the reconstruction gained 129.9%, about 19.0% a year, against 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is moderate**: 122 changes of holdings in about 1,980 reconstructed trading days, about one every 16 days, all in liquid ETFs."
      ]
    },
    "regimes": [
      {
        "regime": "Bear market led by energy or defense",
        "expected": "Strong",
        "why": "The weak SPY return turns the switch on, and the 60-day ranking puts the money in the industries that are still rising.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%. The reconstruction lost 5.6%, holding IYE on 77% of days and ITA on 67%."
      },
      {
        "regime": "Rebound after a stall",
        "expected": "Strong",
        "why": "If the industry funds it rotated into lead the rebound, the strategy gains more than SPY before switching back.",
        "example": "2025 recovery, 8 Apr to 31 Dec: SPY +38.5%. The reconstruction gained 48.8%, holding SPY on 81% of days and ITA and ESPO on 19% each."
      },
      {
        "regime": "Steady bull market",
        "expected": "Mixed",
        "why": "SPY's 60-day return stays above 1%, so the strategy holds SPY and earns the index return, no more.",
        "example": "2024: SPY +25.6%. The reconstruction gained 26.0%, holding SPY on 98% of days."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "A pullback that spares the leading industry funds costs a little less than SPY; one that hits them costs about the same.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: SPY -18.8%. The reconstruction lost 17.6%, holding ESPO on 68% of days and ITA on 65%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "The switch moves out of SPY early in the fall and into industry funds that can drop further than the index.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%. The reconstruction lost 35.2%, holding ESPO and ITA on 83% of days."
      },
      {
        "regime": "Choppy market",
        "expected": "Poor",
        "why": "Repeated flat patches trigger switches into industry funds just as SPY recovers, and back again after it has moved.",
        "example": "2026, 2 Jan to 27 Nov: SPY +7.4%. The reconstruction gained 1.4%, holding IYE on 22% of days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes every trading day, with its 5% corridor. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and trades at the close. The reconstruction covers the same span as the record, from January 2019; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "copy-ray-dalio",
    "name": "Copy Ray Dalio",
    "symphony_url": "https://app.composer.trade/symphony/6oGqcHPz8hb9s93lIeD2/details",
    "symphony_id": "6oGqcHPz8hb9s93lIeD2",
    "annualized_rate_of_return": 0.0638981763574249,
    "max_drawdown": -0.2373159816713657,
    "cumulative_return": 2.638746,
    "calmar_ratio": 0.26925357452710813,
    "sharpe_ratio": 0.8067545795367199,
    "standard_deviation": 0.08085337259945882,
    "min": -0.04557065876079147,
    "mean": 0.0002588445579984213,
    "median": 0.0004623892215391834,
    "max": 0.037164638053513555,
    "trailing_one_month_return": 0.004602055671373062,
    "trailing_three_month_return": -0.02541255460173175,
    "trailing_one_year_return": 0.01327203338266858,
    "backtest_days": 5254,
    "description": "Copy Ray Dalio is published on Composer without a named creator. Its own description says it is modeled after Bridgewater's All Weather Fund and was adapted into a symphony by Composer. It holds five funds at fixed weights, rebalanced once a year: 30% US stocks, 40% long Treasuries, 15% intermediate Treasuries, 7.5% commodities and 7.5% gold. On 2 December 2026 it was the sixteenth most-watched symphony in this site's database. It suits someone who wants small losses in stock crashes and accepts long stretches of trailing a plain 60/40 mix.",
    "tags": [
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Copy Ray Dalio is the well-known simplified version of Bridgewater's All Weather idea: spread the money so that no single economic season, such as a boom, a recession, inflation or deflation, can hurt it badly. In practice that means more bonds than stocks. It holds 30% VTI (the whole US stock market), 40% TLT (20+ year Treasuries), 15% IEF (7 to 10 year Treasuries), 7.5% DBC (a commodity basket) and 7.5% GLD (gold), and resets those weights once a year. There are no signals: the mix is the strategy, and Treasuries are 55% of it.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from January 2010 matches the record closely and shows three things. First, it does protect in stock crashes: across the COVID crash it lost 5.8% while SPY fell 33.7%, because long Treasuries rose. Second, it did not protect against rising rates: in 2022 it lost 18.4%, about as much as SPY and more than 60/40, because 55% of it is Treasuries and the commodity and gold sleeves were too small to offset them. Third, it trailed a simple 60/40 mix of SPY and BND both before 2022, about 8.5% a year against 10.6%, and after, about 2.9% a year against 8.0%. Its worst fall from a peak, from November 2021 to October 2022, took until August 2025 to recover."
    ],
    "how_it_works": [
      "The tree is a single fixed-weight block with five assets: VTI at 30%, TLT at 40%, IEF at 15%, DBC at 7.5% and GLD at 7.5%. Composer counts the tree at 7 nodes.",
      "The rebalance setting is yearly. On the first trading day of each year the weights are reset to their targets; in between they drift with prices. In our reconstruction VTI drifted between about 21% and 39% of the portfolio and TLT between about 33% and 50% before each reset.",
      "How often it rebalances barely matters. Rebalancing daily, monthly or quarterly instead gave between about 6.6% and 6.9% a year in our reconstruction, against 6.5% for yearly. Never rebalancing gave about 8.0%, only because the stock share drifted up over a long bull market."
    ],
    "signals": [
      {
        "name": "Five-Fund Fixed Allocation",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "30% VTI, 40% TLT, 15% IEF, 7.5% DBC and 7.5% GLD at all times, give or take a year of drift. No signal changes these weights; they are the strategy."
      },
      {
        "name": "Yearly Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "Once a year the weights are reset to target. This is the only trading the strategy does: it trims whatever rose most and adds to whatever fell."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Five plain index ETFs.",
      "hedge": "The structure is the hedge. Long Treasuries usually rise when stocks crash, and gold and commodities are meant to help when inflation hurts both. The weakness is a period when rates rise fast: long Treasuries then fall about as much as stocks, and in 2022 TLT lost 29.3% in the bear market window.",
      "concentration": "Mostly interest rates. Treasuries are 55% of the money, and 40% sits in long bonds alone, so the strategy is far more exposed to interest rates than to stocks.",
      "signal": "There is no signal. The weights never change except through drift and the yearly reset.",
      "backtest_limits": "The record starts in 2006, when DBC launched, and so includes the 2008 crisis, which our reconstruction from 2010 does not cover. Most of the record falls in a long period of falling interest rates, which suited a portfolio built mostly of Treasuries. The years since the logic was last changed, on 13 February 2022, are its weakest stretch."
    },
    "author_note": "The symphony's own description reads: 'From the legendary investor and founder of Bridgewater, Ray Dalio. The All Weather portfolio was modeled after Bridgewater's risk-parity All Weather Fund. This portfolio is made up of assets that do well in different economic seasons and is intended to weather any storm. This strategy was developed by Ray Dalio and adapted into a symphony by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold 30% US stocks, 55% Treasuries, 7.5% commodities and 7.5% gold, rebalanced yearly, so that no single economic season can hurt much. In our reconstruction from January 2010 it did about 6.5% a year against 9.4% for a 60/40 mix of SPY and BND. It shines in stock crashes when bonds rally and suffers when interest rates rise quickly.",
      "works_well_in": [
        "Stock crashes with falling rates. Across the COVID crash it lost 5.8% while SPY fell 33.7%, as TLT gained 14.2%.",
        "Corrections. In the late 2018 selloff it lost 5.2% while SPY fell 19.2%, and in the 2025 spring drawdown it lost 6.0% while SPY fell 18.8%.",
        "Years when bonds lead. In 2011 it gained 16.9% while SPY gained 0.9%, with TLT up 35.0%.",
        "Steady, low-inflation years for both stocks and bonds. In 2020 it gained 15.4% against SPY's 17.2%."
      ],
      "struggles_in": [
        "Rising interest rates. In 2022 it lost 18.4% while a 60/40 mix lost 16.1%; TLT fell 29.4% that year.",
        "Strong bull markets. In 2013 it gained 0.6% while SPY gained 29.0%, and in 2024 it gained 6.6% against SPY's 25.6%.",
        "Falling commodity and gold prices. In 2015 it lost 3.7% while SPY gained 1.3%, with DBC down 26.7% and GLD down 11.1%.",
        "Long recoveries. After falling from November 2021 to October 2022 it did not regain its peak until August 2025."
      ]
    },
    "assumptions": {
      "market": [
        "**Economic seasons rotate.** Growth, recession, inflation and deflation each favour different assets, and the mix is assumed to hold something that does well in each.",
        "**Long Treasuries rise when stocks crash.** The 40% TLT sleeve is the main protection, and it relies on investors buying government bonds in a panic.",
        "**Small sleeves are enough for inflation.** Commodities and gold are 15% together, on the view that their large moves in an inflation scare make up for their small weight.",
        "**Balance beats return.** The strategy accepts a much lower return than stocks in exchange for smaller, shorter losses in most downturns."
      ],
      "structural": [
        "**It trailed 60/40 in both halves.** In our reconstruction it did about 8.5% a year from January 2010 to the end of 2021, against 10.6% for a 60/40 mix of SPY and BND rebalanced quarterly, and about 2.9% a year from 14 February 2022 to 27 November 2026 against 8.0%. Composer's own out-of-sample figure for the second period is close to ours.",
        "**Stocks supply most of the return.** Without the 30% VTI sleeve our reconstruction would have returned about 3.3% a year; without the 40% TLT sleeve, about 9.0%, with a smaller worst fall from a peak.",
        "**The exact weights matter less than the bond share.** Holding the five funds in equal fifths gave about 6.2% a year in our reconstruction, against 6.5% for the published weights.",
        "**Rising rates hurt it most.** Its worst stretch, November 2021 to October 2022, came as TLT fell; the commodity sleeve rose but was too small to offset it.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is tiny**: one reset a year, in five of the most liquid ETFs available."
      ]
    },
    "regimes": [
      {
        "regime": "Stock crash with falling rates",
        "expected": "Strong",
        "why": "Long Treasuries rally as investors flee stocks, offsetting most of the 30% stock sleeve's loss.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, TLT +14.2%. The reconstruction lost 5.8%."
      },
      {
        "regime": "Correction",
        "expected": "Strong",
        "why": "A pullback in stocks touches only 30% of the money, and bonds and gold usually hold steady or rise.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, TLT +5.2%, GLD +6.6%. The reconstruction lost 5.2%."
      },
      {
        "regime": "Slow growth, falling rates",
        "expected": "Strong",
        "why": "Long bonds gain most when rates fall, and they are the largest holding.",
        "example": "2011: SPY +0.9%, TLT +35.0%. The reconstruction gained 16.9%."
      },
      {
        "regime": "Commodity slump",
        "expected": "Poor",
        "why": "Commodities and gold fall together, and without a stock rally or bond gain there is nothing to offset them.",
        "example": "2015: SPY +1.3%, DBC -26.7%, GLD -11.1%. The reconstruction lost 3.7%."
      },
      {
        "regime": "Strong bull market",
        "expected": "Poor",
        "why": "Only 30% is in stocks, so a big rally adds little, and the yearly reset sells stocks after every strong year.",
        "example": "2013: SPY +29.0%, TLT -12.2%, GLD -28.8%. The reconstruction gained 0.6%."
      },
      {
        "regime": "Rising interest rates",
        "expected": "Poor",
        "why": "Stocks and Treasuries fall together, and the 15% in commodities and gold is too small to make up the difference.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, TLT -29.3%, DBC +21.4%. The reconstruction lost 20.6%, about the same as a 60/40 mix."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's fixed weights, reset on the first trading day of each year, with no fees, no slippage and trades at the close. The reconstruction starts in January 2010, so it does not cover the record's first four years or the 2008 crisis; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "ride-the-oil-trend",
    "name": "Ride the Oil Trend",
    "symphony_url": "https://app.composer.trade/symphony/aw42jPNspqEl3RklAoPe/details",
    "symphony_id": "aw42jPNspqEl3RklAoPe",
    "annualized_rate_of_return": 0.0748295748201544,
    "max_drawdown": -0.448193327243977,
    "cumulative_return": 3.1789910000000003,
    "calmar_ratio": 0.16695825277072995,
    "sharpe_ratio": 0.43982526993399995,
    "standard_deviation": 0.21868239115949037,
    "min": -0.11878425413592075,
    "mean": 0.0003816747687362516,
    "median": 0.0003589937230823459,
    "max": 0.10173748573441199,
    "trailing_one_month_return": 0.08271280378657542,
    "trailing_three_month_return": -0.03852953370307499,
    "trailing_one_year_return": 0.8605584358631315,
    "backtest_days": 4993,
    "description": "Ride the Oil Trend is published on Composer without a named creator, and its own description says it was developed by Composer. Once a month it checks whether the oil fund DBO has risen over the last 21 trading days: if so it holds DBO, and if not it holds a mix of inflation-protected Treasuries, intermediate Treasuries and gold. On 2 December 2026 it was the twenty-third most-watched symphony in this site's database. It suits someone who wants tactical oil exposure and accepts long flat years between oil booms.",
    "tags": [
      "momentum"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Ride the Oil Trend is a one-month trend filter on oil. On the first trading day of each month it looks at DBO, a fund that holds crude oil futures, and asks one question: is it up over the last 21 trading days? If yes, the whole portfolio goes into DBO for the month. If no, it goes into a hedge of TIP (inflation-protected Treasuries), IEI (3 to 7 year Treasuries) and GLD (gold), weighted so that the calmest fund gets the most money. The idea, in its own description, is that holding an oil fund outright suffers from the cost of rolling futures, and timing can avoid the worst of the declines.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from March 2010 says the timing does add value against oil itself: holding DBO throughout returned about -0.1% a year, the strategy about 5.8%. But almost all of that came in two oil booms. From March 2010 to the end of 2021 it made about 1.9% a year, and its worst fall from a peak, from January 2012 to December 2015, took until February 2021 to recover. Since then oil has rallied twice, and from February 2022 to November 2026 it did about 13.3% a year, most of it in 2026. The one-month lookback is also a fragile choice: other lookbacks from 10 to 200 days gave between about -0.1% and 5.6% a year in our reconstruction."
    ],
    "how_it_works": [
      "The tree is one condition. If DBO's cumulative return over the last 21 trading days is above zero, the strategy holds DBO alone, in a group called Long oil. Otherwise it holds the Hedge group: TIP, GLD and IEI, weighted by the inverse of their volatility over the last 26 trading days. Composer counts the tree at 12 nodes.",
      "The rebalance setting is monthly, so the test is run on the first trading day of each month, and the holdings, and the hedge weights, are fixed until the next month begins. A sharp oil fall in the middle of a month is held through.",
      "In our reconstruction from March 2010 it held DBO in 109 of 201 months and switched between oil and the hedge 84 times. In the hedge, inverse volatility put on average about 52% in IEI, 35% in TIP and 13% in gold, because gold moves the most of the three."
    ],
    "signals": [
      {
        "name": "DBO 21-Day Return Above Zero",
        "tag": "momentum",
        "type": "Threshold",
        "indicator": [
          "Return(21)"
        ],
        "description": "The only test. If the oil fund is up over the last 21 trading days, hold it for the month; otherwise move to the hedge. Checked on the first trading day of each month."
      },
      {
        "name": "Inverse Volatility Hedge (26 Days)",
        "tag": "momentum",
        "type": "Composition",
        "indicator": [],
        "description": "When oil is not trending up, TIP, IEI and GLD are weighted by the inverse of their volatility over the last 26 trading days, so the calmest bond fund gets about half the money and gold the least."
      }
    ],
    "risk_profile": {
      "verdict": "Aggressive",
      "leverage": "None. DBO holds oil futures without leverage; the hedge is three plain bond and gold funds.",
      "hedge": "The hedge group is a place to wait, not a hedge against oil. While the strategy holds DBO, nothing protects it, and a month-long test cannot exit a crash that starts mid-month.",
      "concentration": "Total when it is in oil: 100% in a single commodity futures fund. Oil can lose a large share of its value in weeks, as it did in early 2020.",
      "signal": "A single one-month momentum test on a volatile commodity, so it often switches on noise: 84 switches in 201 months in our reconstruction. The result depends heavily on the 21-day lookback and on checking monthly rather than quarterly, which in our reconstruction cut the return to about 0.6% a year.",
      "backtest_limits": "The record starts in 2007, when DBO launched, and includes the 2008 oil spike and collapse, which our reconstruction does not cover. The logic was last changed on 13 February 2022, and the years since contain two strong oil rallies, which flatter it relative to the decade before."
    },
    "author_note": "The symphony's own description reads: 'Oil, but smarter. Buying and holding an oil ETF can be less than ideal because oil ETFs typically invest in oil futures and can suffer from negative roll yields. To help, this symphony adds in smart timing. If oil has recently been doing well, it holds an oil futures ETF. If not, it takes it easy with low-risk assets like gold and short-term treasury bonds. This symphony was developed by Composer.' The bond funds in the tree are TIP and IEI, which holds 3 to 7 year Treasuries rather than short-term ones. Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Each month, hold the oil fund DBO if it rose over the last 21 trading days, and otherwise a mix of Treasuries and gold. In our reconstruction from March 2010 it did about 5.8% a year against roughly zero for holding DBO. It shines in long oil rallies and suffers when oil chops sideways or collapses in steps.",
      "works_well_in": [
        "Oil booms. From January 2021 to June 2022 the reconstruction gained 102.4% while DBO gained 155.2%, holding oil on 82% of days.",
        "Stock bear markets driven by inflation. Across the 2022 decline it gained 26.5% while SPY fell 24.5%.",
        "Crashes that begin after oil has already turned down. Through the COVID crash it was in the hedge throughout and gained 1.3% while SPY fell 33.7%.",
        "Sharp new oil rallies. In 2026 through 27 November it gained 78.6% against DBO's 83.3%."
      ],
      "struggles_in": [
        "Choppy oil prices. In 2012 it lost 20.7% while DBO lost 12.6%, as monthly switches bought rallies after they had run and sold dips after they had fallen.",
        "Long oil collapses. From June 2014 to February 2016 it lost 21.7% while a 60/40 mix was flat; DBO fell 77.2%.",
        "Stock bull markets. In 2024 it gained 3.3% while SPY gained 25.6%, and in 2019 it lost 4.0% while SPY gained 31.1%.",
        "Sudden oil crashes mid-month. In the 2025 spring drawdown it lost 19.0%, more than DBO's 17.2% fall."
      ]
    },
    "assumptions": {
      "market": [
        "**Oil trends persist for at least a month.** A rise over the last 21 trading days is assumed to say something about the next month.",
        "**Holding oil futures outright is costly.** Rolling futures contracts can lose money even when the oil price is flat, so time out of oil is assumed to save that cost.",
        "**Treasuries and gold are a safe place to wait.** The hedge is assumed to hold its value while oil is out of favour.",
        "**One commodity is enough.** All the risk sits in oil when the test is passed, on the view that a trend filter makes that concentration acceptable."
      ],
      "structural": [
        "**Timing beat holding oil.** In our reconstruction from March 2010, holding DBO throughout returned about -0.1% a year and holding the hedge throughout about 3.1%, against 5.8% for the strategy.",
        "**Almost all of the return came in two oil booms.** From March 2010 to the end of 2021 the reconstruction made about 1.9% a year. Oil days multiplied the money by about 2.3 over the whole span and hedge days by only about 1.1.",
        "**The settings are fragile.** In our reconstruction lookbacks of 10, 42, 63, 126 and 200 days gave between about -0.1% and 5.6% a year, against 5.8% for 21 days. Thresholds from minus 5% to plus 5% gave between about 4.8% and 9.2%, and checking quarterly instead of monthly gave about 0.6%.",
        "**The years since the logic was set were its best.** From 14 February 2022 to 27 November 2026 the reconstruction gained 81.3%, about 13.3% a year, against 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is moderate**: at most one switch a month, 84 in 201 reconstructed months, in liquid funds, though DBO itself trades futures with roll costs inside the fund."
      ]
    },
    "regimes": [
      {
        "regime": "Oil boom",
        "expected": "Strong",
        "why": "Oil stays above its level of a month earlier for months at a time, so the strategy holds DBO through most of the rally.",
        "example": "2021 to mid 2022, 4 Jan 2021 to 8 Jun 2022: DBO +155.2%. The reconstruction gained 102.4%, holding DBO on 82% of days."
      },
      {
        "regime": "Inflationary stock bear market",
        "expected": "Strong",
        "why": "Oil rises while stocks and bonds fall, and the strategy is in oil.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, DBO +20.2%. The reconstruction gained 26.5%, holding DBO on 64% of days."
      },
      {
        "regime": "Crash after oil has turned",
        "expected": "Strong",
        "why": "If oil was already falling at the start of the month, the strategy sits in Treasuries and gold through the crash.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, DBO -36.6%. The reconstruction gained 1.3%, in the hedge throughout."
      },
      {
        "regime": "Stock bull market, flat oil",
        "expected": "Poor",
        "why": "The strategy never holds stocks, so a stock rally passes it by, and flat oil gives the trend test nothing to follow.",
        "example": "2024: SPY +25.6%, DBO +8.6%. The reconstruction gained 3.3%, in the hedge on 67% of days."
      },
      {
        "regime": "Choppy oil",
        "expected": "Poor",
        "why": "A one-month test switches into oil after a rise and out after a fall, so a sideways market costs it on both legs.",
        "example": "2012: DBO -12.6%. The reconstruction lost 20.7%, holding DBO on 59% of days."
      },
      {
        "regime": "Long oil collapse",
        "expected": "Poor",
        "why": "The test steps out of oil after each leg down, but each brief rebound pulls it back in before the next leg.",
        "example": "Oil collapse, 20 Jun 2014 to 11 Feb 2016: DBO -77.2%. The reconstruction lost 21.7%, holding DBO on 22% of days."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes, and each holdings share comes from evaluating this strategy's own symphony tree over those closes, on the first trading day of each month. Where a window quotes what the reconstruction gained or lost, that is the modelled path of those holdings with no fees, no slippage and trades at the close. The reconstruction starts in March 2010, so it does not cover the record's first three years or the 2008 oil collapse; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "copy-david-swensen",
    "name": "Copy David Swensen",
    "symphony_url": "https://app.composer.trade/symphony/u4G9ZR0PQzMcg1oJlUVu/details",
    "symphony_id": "u4G9ZR0PQzMcg1oJlUVu",
    "annualized_rate_of_return": 0.07612916092800659,
    "max_drawdown": -0.25505043027119223,
    "cumulative_return": 2.2046759999999996,
    "calmar_ratio": 0.2984866986778235,
    "sharpe_ratio": 0.6908510969639873,
    "standard_deviation": 0.11602133735854066,
    "min": -0.08791466708701057,
    "mean": 0.0003180693181959391,
    "median": 0.0006337503165214642,
    "max": 0.054423876233878676,
    "trailing_one_month_return": 0.01706945207896693,
    "trailing_three_month_return": -0.01087804637151546,
    "trailing_one_year_return": 0.06139630947815089,
    "backtest_days": 3999,
    "description": "Copy David Swensen is published on Composer without a named creator. Its own description says it embodies the philosophy of David Swensen, Yale's former chief investment officer, and was adapted into a symphony by Composer. It holds six funds at fixed weights, rebalanced monthly: 30% US stocks, 15% international stocks, 5% emerging markets, 20% real estate, 15% inflation-protected Treasuries and 15% intermediate Treasuries. On 2 December 2026 it was the twenty-eighth most-watched symphony in this site's database. It suits someone who wants a broad, hands-off mix and accepts trailing US stocks when they lead.",
    "tags": [
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Copy David Swensen follows the model portfolio Swensen set out for individual investors: mostly stocks, spread across countries and real estate, with a bond sleeve split between ordinary and inflation-protected Treasuries. It holds 30% VTI (the whole US stock market), 15% VXUS (stocks outside the US), 5% VWO (emerging markets), 20% VNQ (US real estate investment trusts), 15% TIP (inflation-protected Treasuries) and 15% VGIT (intermediate Treasuries), and resets those weights each month. There are no signals: the mix is the strategy. Seventy percent of it is in stocks or real estate.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from February 2011 matches the record almost exactly. Its main finding is that the diversification away from US stocks cost return in these years: VTI did about 13.1% a year, while VXUS did about 5.9%, VWO 3.6% and VNQ 7.4%. As a result the portfolio did about 7.5% a year against 9.2% for a 60/40 mix of SPY and BND, with slightly more volatility. It trailed that 60/40 mix both before 2022 and after. Its worst fall came in the COVID crash, when real estate fell hardest, and it was back at its old peak by August 2020."
    ],
    "how_it_works": [
      "The tree is a single fixed-weight block with six assets: VTI at 30%, VXUS at 15%, VWO at 5%, VNQ at 20%, TIP at 15% and VGIT at 15%. Composer counts the tree at 8 nodes.",
      "The rebalance setting is monthly. On the first trading day of each month the weights are reset to their targets; in between they drift. The symphony's own description says it is rebalanced daily, but the tree is set to monthly. It makes little difference: rebalancing daily, monthly, quarterly or yearly all gave between about 7.5% and 7.6% a year in our reconstruction.",
      "VXUS already includes emerging markets, so the 5% in VWO adds to exposure the portfolio partly holds already. Without VWO, or without VXUS, our reconstruction returned about 7.7% a year, almost the same as with them."
    ],
    "signals": [
      {
        "name": "Six-Fund Fixed Allocation",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "30% VTI, 15% VXUS, 5% VWO, 20% VNQ, 15% TIP and 15% VGIT at all times, give or take a month of drift. No signal changes these weights; they are the strategy."
      },
      {
        "name": "Monthly Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "On the first trading day of each month the weights are reset to target, trimming whatever rose most and adding to whatever fell."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Six plain Vanguard and iShares index funds.",
      "hedge": "Only the 30% bond sleeve. Intermediate and inflation-protected Treasuries soften a stock fall but rarely rise much during one, and in 2022 they fell alongside stocks.",
      "concentration": "Broad. The largest single exposure is US stocks at 30%, and the 20% in real estate is the heaviest tilt: REITs fell 41.5% in the COVID crash window, more than any other holding.",
      "signal": "There is no signal. The weights never change except through drift and the monthly reset.",
      "backtest_limits": "The record starts in 2011, when VXUS launched, so it has no 2008-style crisis. Those years were dominated by US stocks, the one region this portfolio deliberately holds less of. The logic was last changed on 13 February 2022."
    },
    "author_note": "The symphony's own description reads: 'Well-diversified, equity-oriented, and rebalanced frequently. This strategy embodies the investing philosophy of the late, great David Swensen, the former chief investment officer of Yale University. It's made up of stocks, bonds, and real estate and rebalanced daily. The strategy was developed by David Swensen and adapted into a symphony by Composer.' The tree itself rebalances monthly. Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold 70% in US, international and emerging-market stocks and real estate, and 30% in ordinary and inflation-protected Treasuries, reset monthly. In our reconstruction from February 2011 it did about 7.5% a year against 9.2% for a 60/40 mix of SPY and BND. It does best when markets outside the US and real estate rally with US stocks, and lags when US stocks lead alone.",
      "works_well_in": [
        "Broad global rallies. In 2012 it gained 12.6% while a 60/40 mix gained 9.9%, with every stock and real estate fund up about 15%.",
        "Real estate rallies. In 2021 it gained 18.2% against 16.9% for 60/40, with VNQ up 45.3%.",
        "Corrections. In the late 2018 selloff it lost 10.1% while SPY fell 19.2%, and in the 2025 spring drawdown it lost 10.3% while SPY fell 18.8%.",
        "Recoveries. Through the COVID recovery it gained 34.9%, level with 60/40's 34.5%."
      ],
      "struggles_in": [
        "Bull markets led by US stocks. In 2024 it gained 10.1% while SPY gained 25.6%, and in 2013 it gained 8.5% while SPY gained 29.0%.",
        "Crashes that hit real estate. Across the COVID crash it lost 25.4% while 60/40 lost 21.0%, with VNQ down 41.5%.",
        "Rising interest rates. Across the 2022 decline it lost 23.1% while 60/40 lost 20.5%; its bonds and real estate both fell.",
        "Years when emerging markets fall. In 2015 it lost 0.9% while VWO fell 14.8%."
      ]
    },
    "assumptions": {
      "market": [
        "**Diversification across regions pays.** US, international and emerging-market stocks are assumed to take turns leading, so holding all of them smooths the ride.",
        "**Real estate is its own asset class.** A 20% REIT sleeve is assumed to add return and diversification that ordinary stocks do not.",
        "**Inflation protection belongs in the bond sleeve.** Half of the bonds are TIPS, on the view that inflation is the main long-term risk to bondholders.",
        "**Discipline beats timing.** Fixed weights and regular rebalancing are assumed to beat any attempt to predict which region will lead."
      ],
      "structural": [
        "**It trailed 60/40 in both halves.** In our reconstruction it did about 8.9% a year from February 2011 to the end of 2021 against 10.5% for a 60/40 mix of SPY and BND, and about 6.1% a year from 14 February 2022 to 27 November 2026 against 8.0%. Composer's own out-of-sample figure for the second period is close to ours.",
        "**Its diversifiers lagged.** In our reconstruction VTI returned about 13.1% a year, VNQ 7.4%, VXUS 5.9% and VWO 3.6%. The portfolio's shortfall against US-heavy mixes comes from that gap, not from its bonds.",
        "**The bond sleeve is what keeps it calm.** Without TIP, or without VGIT, our reconstruction returned about 8.3% to 8.4% a year with noticeably larger falls; without VTI, about 5.1%.",
        "**Equal weights would have done worse.** Holding all six funds in equal sixths gave about 6.2% a year, against 7.5% for the published weights.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is tiny**: small monthly resets in six of the most liquid index funds available."
      ]
    },
    "regimes": [
      {
        "regime": "Broad global rally",
        "expected": "Strong",
        "why": "When every region and real estate rise together, 70% in growth assets earns most of the rally and beats a 60/40 mix.",
        "example": "2012: SPY +14.2%, VXUS +15.3%, VWO +15.8%, VNQ +16.6%. The reconstruction gained 12.6%."
      },
      {
        "regime": "Real estate rally",
        "expected": "Strong",
        "why": "The 20% REIT sleeve is large enough for a strong year in real estate to lift the whole portfolio.",
        "example": "2021: VNQ +45.3%, SPY +30.5%. The reconstruction gained 18.2%."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "Stocks fall but bonds hold, and the drop in the stock and REIT sleeves is diluted by the 30% in Treasuries.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, VGIT +2.5%. The reconstruction lost 10.1%."
      },
      {
        "regime": "Bull market led by US stocks",
        "expected": "Poor",
        "why": "Only 30% is in US stocks, and the other stock sleeves rise much less.",
        "example": "2024: SPY +25.6%, VXUS +6.3%, VNQ +3.9%. The reconstruction gained 10.1%."
      },
      {
        "regime": "Crash that hits real estate",
        "expected": "Poor",
        "why": "REITs, a fifth of the money, fall harder than the stock market, and the bond sleeve is too small to offset them.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, VNQ -41.5%. The reconstruction lost 25.4%."
      },
      {
        "regime": "Rising interest rates",
        "expected": "Poor",
        "why": "Stocks, real estate and both bond funds fall together, so nothing in the mix offsets the rest.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, VNQ -31.9%, TIP -12.7%. The reconstruction lost 23.1%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's fixed weights, reset on the first trading day of each month, with no fees, no slippage and trades at the close. The reconstruction starts in February 2011 and so covers almost the whole record; it matches the record and Composer's own out-of-sample figures closely. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "the-timeless-60-40",
    "name": "The Timeless 60/40",
    "symphony_url": "https://app.composer.trade/symphony/cqC4cMTAZt6Jrp3Cehuy/details",
    "symphony_id": "cqC4cMTAZt6Jrp3Cehuy",
    "annualized_rate_of_return": 0.07869075294188477,
    "max_drawdown": -0.35180008622828607,
    "cumulative_return": 3.4411519999999998,
    "calmar_ratio": 0.2236803116950394,
    "sharpe_ratio": 0.7029374354650193,
    "standard_deviation": 0.11764719687970566,
    "min": -0.07806760479839192,
    "mean": 0.00032816912247725605,
    "median": 0.0005534725406686203,
    "max": 0.08928831157939987,
    "trailing_one_month_return": 0.012498144804849343,
    "trailing_three_month_return": -0.016848919356698966,
    "trailing_one_year_return": 0.04940766379272854,
    "backtest_days": 4959,
    "description": "The Timeless 60/40 is published on Composer without a named creator, and its own description says the classic strategy was adapted into a symphony by Composer. It holds 60% in the whole US stock market and 40% in the whole US investment-grade bond market, and resets those weights every quarter. On 2 December 2026 it was the twenty-ninth most-watched symphony in this site's database. It suits someone who wants the standard balanced portfolio, the yardstick most other strategies here are measured against.",
    "tags": [
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "The Timeless 60/40 is the textbook balanced portfolio: 60% VTI, the whole US stock market, and 40% BND, the whole US investment-grade bond market. Stocks are there for growth and bonds to cushion the falls, and once a quarter the weights are reset so that a strong run in either one does not take over. There are no signals and nothing to tune except the split itself. It is worth having in the library as the benchmark: when other pages compare a strategy with a 60/40 mix, this is essentially that mix.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The record starts in 2007, when BND launched, so its deepest loss is from the 2008 crisis; our reconstruction from January 2010 did about 9.3% a year and its worst fall from a peak was the COVID crash. The portfolio's behaviour changed in 2022. Before that, US stocks and bonds tended to move in opposite directions day to day, so the bonds cushioned most stock falls. Since 2022 they have tended to move together: in the 2022 bear market BND fell 14.5% alongside stocks and the portfolio lost 21.0%. Over the years since the logic was last changed it did about 7.7% a year, against 10.7% a year from 2010 to 2021."
    ],
    "how_it_works": [
      "The tree is a single fixed-weight block with two assets: VTI at 60% and BND at 40%. Composer counts the tree at 4 nodes.",
      "The rebalance setting is quarterly. On the first trading day of each quarter the weights are reset to 60/40; in between they drift. In our reconstruction the stock share drifted between about 50% and 66% before each reset.",
      "The split is the only real decision. In our reconstruction each extra ten points in stocks added about one point a year: 40% stocks gave about 7.1% a year, 50% about 8.2%, 60% about 9.3%, 70% about 10.4% and 80% about 11.4%, with larger falls at each step."
    ],
    "signals": [
      {
        "name": "60/40 Fixed Allocation",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "60% VTI and 40% BND at all times, give or take a quarter of drift. No signal changes these weights; they are the strategy."
      },
      {
        "name": "Quarterly Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "On the first trading day of each quarter the weights are reset to 60/40, trimming whichever side rose more."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Two plain Vanguard total-market index funds.",
      "hedge": "The 40% bond sleeve. It cushions stock falls when bonds hold steady or rise, as in most selloffs before 2022, but not when rising rates push both down together.",
      "concentration": "None to speak of. VTI holds the whole US stock market and BND the whole US investment-grade bond market. The only concentration is the stock index's own lean toward its largest companies.",
      "signal": "There is no signal. The weights never change except through drift and the quarterly reset.",
      "backtest_limits": "The record starts in 2007 and includes the 2008 crisis, the source of its max drawdown, which our reconstruction does not cover. The logic was last changed on 13 February 2022."
    },
    "author_note": "The symphony's own description reads: 'Traditional. Classic. Timeless. Call it what you will, the 60/40 portfolio has endured for decades as a popular investing strategy. It consists of 60% equities and 40% bonds. Equities are intended to provide growth while bonds to smooth out the bumps along the way. This enduring strategy was adapted into a symphony by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold 60% US stocks and 40% US bonds, reset quarterly. In our reconstruction from January 2010 it did about 9.3% a year, the same as the 60/40 benchmark used across this site. It shines in stock selloffs when bonds hold up and suffers when rising rates hit stocks and bonds together.",
      "works_well_in": [
        "Corrections with stable bonds. In the 2025 spring drawdown it lost 11.6% while SPY fell 18.8%.",
        "Flat stock years with falling rates. In 2011 it gained 4.2% while SPY gained 0.9%, with BND up 8.1%.",
        "Recoveries. Through the COVID recovery it gained 35.9%, holding 60% stocks that rose 59.9%.",
        "Long, steady markets. From 2010 to 2021 it did about 10.7% a year."
      ],
      "struggles_in": [
        "Rising interest rates. In 2022 it lost 16.9% while BND lost 12.5%; stocks and bonds fell together.",
        "Strong bull markets. In 2021 it gained 15.2% while SPY gained 30.5%.",
        "Fast crashes. Across the COVID crash it lost 21.8% while SPY fell 33.7%; BND fell 1.4% rather than rising.",
        "Years when both sides are flat. In 2015 it gained 0.5%."
      ]
    },
    "assumptions": {
      "market": [
        "**Stocks grow over time.** The 60% stock sleeve is assumed to provide most of the long-run return.",
        "**Bonds cushion stock falls.** The 40% bond sleeve is assumed to hold steady or rise when stocks fall, which depends on stocks and bonds not falling together.",
        "**Rebalancing helps.** Selling the winner and buying the loser each quarter is assumed to keep the risk steady without giving up much return.",
        "**Simple is enough.** Two total-market funds are assumed to capture the return of the market without any need to pick or time."
      ],
      "structural": [
        "**It is the benchmark.** In our reconstruction it did about 9.3% a year from January 2010, against 9.4% for 60% SPY and 40% BND, the 60/40 mix other pages here compare with.",
        "**The stock-bond relationship changed in 2022.** Daily returns of VTI and BND had a correlation of about -0.10 from 2010 to 2021, negative in most years, and about +0.22 from 2022 to November 2026, positive in every year.",
        "**The bond fund matters less than the split.** Using IEF, TLT or SHY instead of BND gave between about 8.9% and 9.8% a year in our reconstruction; changing the stock share by ten points moved the return by about one point.",
        "**The years since the logic was set were weaker.** From 14 February 2022 to 27 November 2026 the reconstruction gained 42.3%, about 7.7% a year, against 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is tiny**: four small resets a year in two of the largest index funds in the world."
      ]
    },
    "regimes": [
      {
        "regime": "Correction with stable bonds",
        "expected": "Strong",
        "why": "Only 60% of the money is in stocks, and the bonds hold their value.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: SPY -18.8%, BND +0.8%. The reconstruction lost 11.6%."
      },
      {
        "regime": "Flat stocks, falling rates",
        "expected": "Strong",
        "why": "Bonds gain when rates fall, carrying the portfolio through a year when stocks go nowhere.",
        "example": "2011: SPY +0.9%, BND +8.1%. The reconstruction gained 4.2%."
      },
      {
        "regime": "Strong bull market",
        "expected": "Mixed",
        "why": "It earns about 60% of the stock rally, plus whatever bonds add, and the quarterly reset trims stocks as they rise.",
        "example": "2021: SPY +30.5%, BND -1.7%. The reconstruction gained 15.2%."
      },
      {
        "regime": "Fast crash",
        "expected": "Mixed",
        "why": "The bond sleeve dilutes the loss, but in a liquidity panic bonds may not rise at all.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, BND -1.4%. The reconstruction lost 21.8%."
      },
      {
        "regime": "Stagnant year",
        "expected": "Mixed",
        "why": "With little movement in stocks or bonds there is nothing to earn and nothing for rebalancing to exploit.",
        "example": "2015: SPY +1.3%, BND +0.2%. The reconstruction gained 0.5%."
      },
      {
        "regime": "Rising interest rates",
        "expected": "Poor",
        "why": "Higher rates push down bond prices and stock valuations at the same time, so the cushion becomes a second source of loss.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, BND -14.5%. The reconstruction lost 21.0%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's fixed weights, reset on the first trading day of each quarter, with no fees, no slippage and trades at the close. The reconstruction starts in January 2010, so it does not cover the record's first three years or the 2008 crisis; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "opus-14",
    "name": "Opus-14",
    "symphony_url": "https://app.composer.trade/symphony/S2upNguFd69jPjHYuFa8/details",
    "symphony_id": "S2upNguFd69jPjHYuFa8",
    "annualized_rate_of_return": 0.1150996305130152,
    "max_drawdown": -0.21401637916638994,
    "cumulative_return": 1.2628970000000002,
    "calmar_ratio": 0.5378075779122,
    "sharpe_ratio": 0.9190368283220466,
    "standard_deviation": 0.12750336256324626,
    "min": -0.07763301037842729,
    "mean": 0.00046500113464492785,
    "median": 0.0008455518277170615,
    "max": 0.058312611154452965,
    "trailing_one_month_return": 0.005116422031307133,
    "trailing_three_month_return": -0.05465377572927188,
    "trailing_one_year_return": 0.050052621028365385,
    "backtest_days": 1888,
    "description": "Opus-14 is published on Composer without a named creator, and its own description says it is managed by the Composer Investment Committee. It is a multi-strategy portfolio of five fixed sleeves, the same funds and rules as Opus-12 with a larger stock core: an efficient core, a gold and managed futures hedge, sector momentum, large-cap value and commodity trend following. On 2 December 2026 it was the thirty-third most-watched symphony in this site's database. It suits someone who wants a diversified, unleveraged alternative to a 60/40 portfolio and accepts trailing the stock market in strong bull years.",
    "tags": [
      "momentum",
      "managed-futures"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Opus-14 is a portfolio of five strategies held side by side at fixed weights. Its own description states the goal: better risk-adjusted returns and lower drawdowns than a 60/40 stocks and bonds portfolio, and lower volatility than an all-stock one. It uses exactly the same funds and rules as Opus-12 in this library, and differs only in how much each sleeve gets: the efficient core, NTSX, doubles from 15% to 30%, while sector momentum falls from 25% to 16.8%, large-cap value from 20% to 15% and the gold and managed futures hedge from 25% to 23.2%. The result is a portfolio leaning a little more on broad US stocks and a little less on the trend and value sleeves.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from July 2019 bears the stated goal out on two of three counts: about 12.4% a year against 9.4% for a quarterly-rebalanced 60/40 mix of SPY and BND, with almost the same volatility as that mix and well below SPY's. On the third, lower drawdowns, it matched 60/40 rather than beating it: both fell about 21% in the COVID crash. Most of the advantage came from 2022, when managed futures rose 31.5% and the portfolio lost 10.1% while 60/40 lost 20.5%. Against Opus-12 the reweighting barely mattered in our reconstruction: Opus-14 did better in 2023 and 2024, worse in 2022, and about the same over the years since the logic was last changed."
    ],
    "how_it_works": [
      "The top level is a specified-weight block of five named groups. Efficient Core, 30%: NTSX (WisdomTree U.S. Efficient Core Fund, roughly 90% US large caps with a Treasury futures overlay). Volatility Hedge, 23.2%: GLD (SPDR Gold Shares) and DBMF (iMGP DBi Managed Futures Strategy ETF), weighted by inverse volatility over 30 trading days. Large Cap Value, 15%: VLUE, FNDX, VTV and RWL, four value-tilted large-cap funds, weighted by inverse volatility over 21 trading days. Composer counts the tree at 74 nodes.",
      "Sector Momentum, 16.8%: the eleven Vanguard sector funds, ranked by 200-day cumulative return, with the top two held equally. In our reconstruction information technology was picked on 46.2% of days and energy on 36.7%. Commodity Momentum, 15%: seven equal sub-sleeves (agriculture DBA, base metals DBB, oil DBO, uranium URA, timber WOOD, gold GLD and energy DBE), each holding its commodity fund while that fund's 42-day return beats SHV's, and SHV (iShares Short Treasury Bond ETF) otherwise. On average 43.3% of the commodity sleeve sat in SHV.",
      "The rebalance setting is none with a 2% corridor: the tree is evaluated every day, and the portfolio trades whenever a holding changes or any weight drifts more than 2 points from its target. In our reconstruction it held between 10 and 16 funds on any day, 13 at the median, and the set of holdings changed 786 times, though most changes touch only a few percent of the portfolio."
    ],
    "signals": [
      {
        "name": "Top 2 Sectors by 200-Day Return",
        "tag": "momentum",
        "type": "Selection",
        "indicator": [
          "Return(200)"
        ],
        "description": "Inside the 16.8% Sector Momentum sleeve, holds the two of the eleven Vanguard sector funds with the best 200-day return, in equal halves."
      },
      {
        "name": "Commodity 42-Day Return vs SHV",
        "tag": "momentum",
        "type": "Trend",
        "indicator": [
          "Return(42)"
        ],
        "description": "Seven separate tests, one per commodity fund. Each holds its commodity while its 42-day return beats short-term Treasuries, and SHV otherwise. On average 43.3% of the sleeve was in SHV."
      },
      {
        "name": "Gold and Managed Futures Hedge",
        "tag": "managed-futures",
        "type": "Composition",
        "indicator": [],
        "description": "A fixed 23.2% in GLD and DBMF, weighted by 30-day inverse volatility. DBMF follows trends across futures markets and rose 31.5% in the 2022 decline, which is where most of the strategy's edge over 60/40 came from."
      },
      {
        "name": "Fixed Sleeve Weights",
        "tag": "momentum",
        "type": "Composition",
        "indicator": [],
        "description": "Thirty, 23.2, 16.8, fifteen and fifteen percent across the five sleeves, held by a 2% rebalance corridor. The signals act only inside the sleeves."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "Light and indirect. NTSX holds Treasury futures on top of its stocks, so the 30% core sleeve carries about 1.5 times exposure; nothing else is leveraged.",
      "hedge": "Built in rather than switched on: about a quarter of the portfolio is always in gold and managed futures, and the commodity sleeve moves to short-term Treasuries when trends fade. The hedge works best in slow, inflationary declines like 2022 and least in sudden crashes.",
      "concentration": "Low. Between 10 and 16 funds on any day across stocks, sectors, value, gold, managed futures, commodities and short-term Treasuries. The largest single weight is NTSX at 30%, twice its weight in Opus-12.",
      "signal": "Two kinds of trend signal inside the sleeves: a 200-day sector ranking and seven 42-day commodity tests. In our reconstruction changing the commodity window to 21, 63 or 126 days, or holding one or three sectors instead of two, moved the annual return by under half a point.",
      "backtest_limits": "The record begins in 2019, because DBMF launched that May, so it covers about seven years with one crash, one bear market and two strong bull runs. Its description says the Composer Investment Committee updates it quarterly; the public record shows its logic last changed on 13 February 2022."
    },
    "author_note": "The symphony's own description reads: 'The all-in-one solution for systematic investing. Opus combines multiple strategies with a data-driven approach to navigate uncertainty and change. Opus is powered by Composer's innovative technology and our team's best thinking. This symphony is actively managed and will be updated quarterly by the Composer Investment Committee. This version of Opus aims to deliver better risk-adjusted returns and lower drawdowns than a 60/40 stocks/bonds portfolio and lower volatility than an all-stocks portfolio. Please do not edit the symphony in any way, outside of changing its name or adding a note to the symphony description. If you edit this symphony either before or after investing, you won't be able to receive updates from Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold five sleeves at fixed weights: a 30% efficient stock core, a gold and managed futures hedge, sector momentum, large-cap value and commodity trend following. In our reconstruction from July 2019 it did about 12.4% a year against 9.4% for a 60/40 mix of SPY and BND. It shines in inflationary declines like 2022 and trails the stock market in strong bull years.",
      "works_well_in": [
        "Inflationary bear markets. Across the 2022 decline it lost 10.1% while a 60/40 mix lost 20.5%, as DBMF gained 31.5%.",
        "Broad recoveries. Through the 2025 recovery it gained 29.9% against 60/40's 24.1%, helped by gold's 44.0%.",
        "Bull years with commodity strength. In 2021 it gained 20.3% against 60/40's 16.9%.",
        "Years when managed futures rally. In 2026 through 27 November it gained 6.5% against 60/40's 4.6%, with DBMF up 14.0%."
      ],
      "struggles_in": [
        "Strong bull markets led by a few large stocks. In 2023 it gained 13.0% while SPY gained 26.7%; DBMF fell 8.7%.",
        "Fast crashes. Across the COVID crash it lost 20.9%, the same as 60/40.",
        "Calm, steady rallies. In 2024 it gained 13.6% against 60/40's 15.7% and SPY's 25.6%.",
        "Sharp, broad selloffs. In the 2025 spring drawdown it lost 11.5%, about level with 60/40."
      ]
    },
    "assumptions": {
      "market": [
        "**Different strategies fail at different times.** Five sleeves with different drivers are assumed to smooth the whole, so no single regime can hurt it badly.",
        "**Managed futures and gold protect in slow declines.** About a quarter of the money sits in them permanently, on the view that trend followers profit from sustained moves in either direction.",
        "**Trends persist.** Sector leaders over 200 days and commodities that beat cash over 42 days are assumed to keep doing so for a while.",
        "**A capital-efficient core adds return without much risk.** NTSX's Treasury futures overlay is assumed to let 30% of the portfolio do the work of more."
      ],
      "structural": [
        "**It met two of its three stated goals over the reconstruction.** About 12.4% a year against 9.4% for 60/40, on almost the same volatility, and far less volatile than SPY. Its worst fall from a peak was level with 60/40's, not lower.",
        "**The reweighting from Opus-12 barely mattered.** Over the same span our reconstruction of Opus-12 did about 12.7% a year; Opus-14 gave up about 4.7 points in 2022, when its larger NTSX sleeve fell with both stocks and Treasuries and its smaller sector and hedge sleeves offset less, and won back about 1.4 points in each of 2023 and 2024.",
        "**The parameters are not a fragile peak.** Commodity windows of 21, 63 or 126 days gave between about 12.2% and 12.7% a year, and holding one or three sectors about 12.0% and 12.5%, against about 12.4% as built.",
        "**The years since the logic was set beat 60/40.** From 14 February 2022 to 27 November 2026 the reconstruction gained 55.0%, about 9.6% a year, against 44.2% for 60/40 and 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**The record is short.** About {backtest_days} trading days from 2019, limited by DBMF's launch, which is enough for one crash and one bear market but not for a full cycle."
      ]
    },
    "regimes": [
      {
        "regime": "Inflationary bear market",
        "expected": "Strong",
        "why": "Managed futures profit from the sustained moves in rates and commodities, offsetting most of the stock and bond losses.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, BND -14.5%, DBMF +31.5%. The reconstruction lost 10.1%."
      },
      {
        "regime": "Broad recovery",
        "expected": "Strong",
        "why": "Stocks, sectors, value and gold all rise together, and the trend sleeves follow.",
        "example": "2025 recovery, 8 Apr to 31 Dec: SPY +38.5%, GLD +44.0%. The reconstruction gained 29.9%."
      },
      {
        "regime": "Fast crash",
        "expected": "Mixed",
        "why": "Trend signals and the hedge sleeve need time to react, so a sudden fall is cushioned only by diversification.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, DBMF -6.6%. The reconstruction lost 20.9%."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "A short pullback hits the stock sleeves while gold holds, leaving it about level with 60/40.",
        "example": "2025 spring drawdown, 19 Feb to 8 Apr: SPY -18.8%. The reconstruction lost 11.5%."
      },
      {
        "regime": "Narrow bull market",
        "expected": "Poor",
        "why": "Nearly 40% of the money is in gold, managed futures and commodities, and managed futures can lose when trends reverse.",
        "example": "2023: SPY +26.7%, DBMF -8.7%. The reconstruction gained 13.0%."
      },
      {
        "regime": "Calm, steady rally",
        "expected": "Poor",
        "why": "With no sustained trend outside stocks, the hedge and commodity sleeves add little, and the core holds only 30%.",
        "example": "2024: SPY +25.6%. The reconstruction gained 13.6%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's own symphony tree over those closes, evaluated every day with its 2% corridor, with no fees, no slippage and trades at the close. The reconstruction starts in July 2019 and so covers almost the whole record; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "diversify-with-gold-the-dollar",
    "name": "Diversify with Gold & the Dollar",
    "symphony_url": "https://app.composer.trade/symphony/0dKcj7cKmeHhafQKlrHM/details",
    "symphony_id": "0dKcj7cKmeHhafQKlrHM",
    "annualized_rate_of_return": 0.05146547110551447,
    "max_drawdown": -0.1299867371213237,
    "cumulative_return": 1.6895099999999998,
    "calmar_ratio": 0.39592863276104046,
    "sharpe_ratio": 0.8678141207308949,
    "standard_deviation": 0.05991385282114669,
    "min": -0.03269436685548088,
    "mean": 0.00020632574406977643,
    "median": 0.00021566628153157907,
    "max": 0.03320388901151006,
    "trailing_one_month_return": 0.018690891433597034,
    "trailing_three_month_return": 0.02453503729187001,
    "trailing_one_year_return": 0.07071382646896662,
    "backtest_days": 4967,
    "description": "Diversify with Gold & the Dollar is published on Composer without a named creator, and its own description says it was developed by Composer. It holds gold and the US dollar, weighted each month by the inverse of their recent volatility, so the steadier dollar fund usually gets about two thirds of the money. On 2 December 2026 it was the thirty-seventh most-watched symphony in this site's database. It suits someone looking for a calm sleeve that tends to hold up when stocks fall, and who accepts low returns in years when stocks rally.",
    "tags": [
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Diversify with Gold & the Dollar is a two-fund safe-haven blend: GLD (gold) and UUP (a fund that tracks the US dollar against a basket of major currencies). Both tend to attract money in a crisis, for different reasons, and they often move against each other the rest of the time, so together they are much calmer than either alone. Once a month the strategy weights them by the inverse of their volatility over the last 26 trading days, which in practice gives the dollar fund most of the money. Its own description pitches it as a simple volatility hedge that avoids the steady losses of holding VIX futures.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from March 2010 matches the record closely and supports the hedging claim: it rose in the late 2018 selloff, the COVID crash and the 2022 bear market, and on SPY's worst 5% of days it gained 0.15% on average. Its return, though, has come late. From March 2010 to the end of 2021 it made about 2.9% a year; from February 2022 to November 2026, with a strong dollar and then a strong gold market, about 10.0%. Its worst stretch was gold's fall from September 2011 to December 2013, and it took until January 2015 to recover."
    ],
    "how_it_works": [
      "The tree is a single inverse-volatility block with two assets, GLD and UUP, using a 26-trading-day window. Each fund's weight is proportional to one over the standard deviation of its daily returns over that window. Composer counts the tree at 4 nodes.",
      "The rebalance setting is monthly, so the weights are recalculated and reset on the first trading day of each month and drift in between. In our reconstruction GLD's weight ranged from about 11% to 57%, averaging about 32%; UUP held the rest.",
      "The inverse-volatility weighting is what makes it calm. In our reconstruction a fixed 50/50 split gave about the same return, roughly 5.0% a year, but with a worst fall from a peak about half as large again. The window length hardly matters: 10, 20, 60 or 126 days all gave between about 4.8% and 4.9% a year."
    ],
    "signals": [
      {
        "name": "Inverse Volatility Weighting (26 Days)",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "GLD and UUP are weighted by the inverse of their volatility over the last 26 trading days, so the steadier fund, usually the dollar, gets the larger share. The two funds never change; only their weights do."
      },
      {
        "name": "Monthly Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "On the first trading day of each month the weights are recalculated and reset. This is the only trading the strategy does."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Two plain ETFs, one holding gold bullion and one holding dollar index futures.",
      "hedge": "The strategy is itself a hedge. Its daily returns had a correlation of about -0.10 with SPY in our reconstruction, and it gained on average on SPY's worst days. It is not a substitute for volatility products in a panic: it rose 2.2% in the COVID crash rather than multiplying.",
      "concentration": "Two assets, usually about two thirds in the dollar. Its fortunes depend on the dollar's direction against other major currencies and on gold, and on nothing else.",
      "signal": "There is no market signal. The only moving part is the volatility weighting, which in our reconstruction behaved the same across windows from 10 to 126 days.",
      "backtest_limits": "The record starts in 2007, when UUP launched, and includes the 2008 crisis, which our reconstruction does not cover. The logic was last changed on 13 February 2022, and the years since have been its best by a wide margin, helped first by a strong dollar and then by a gold rally."
    },
    "author_note": "The symphony's own description reads: 'It takes two to tango. Or in this case to create a simple volatility hedge without using VIX futures. The challenge with VIX futures is that the constant rolling forward of the contracts is expensive. This symphony offers an alternative without the expected long-term negative return. The US dollar and gold are safe havens during times of market and geopolitical turbulence and may offer a ballast during volatility spikes. This symphony was developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold gold and the US dollar, weighted monthly by inverse volatility so the dollar usually gets about two thirds. In our reconstruction from March 2010 it did about 4.9% a year and rose in most stock selloffs. It shines in crises and strong-dollar years and lags when stocks rally and the dollar weakens.",
      "works_well_in": [
        "Stock crashes. Across the COVID crash it gained 2.2% while SPY fell 33.7%.",
        "Inflationary bear markets with a strong dollar. Across the 2022 decline it gained 8.4% while SPY fell 24.5%, as UUP rose 18.1%.",
        "Corrections. In the late 2018 selloff it gained 4.0% while SPY fell 19.2%.",
        "Years when gold and the dollar rise together. In 2024 it gained 16.6%, with GLD up 27.0% and UUP up 12.5%."
      ],
      "struggles_in": [
        "Stock rallies with a weakening dollar. In 2017 it lost 1.4% while SPY gained 20.8%, as UUP fell 9.9%.",
        "Gold crashes. In 2013 it lost 10.5% as GLD fell 28.8%.",
        "Strong recoveries. Through the COVID recovery it lost 0.5% while SPY gained 57.4%.",
        "Big gold rallies, which it holds only partly. Through the 2025 recovery it gained 11.3% while GLD gained 44.0%."
      ]
    },
    "assumptions": {
      "market": [
        "**Gold and the dollar are safe havens.** Both are assumed to attract money when markets are stressed, so the strategy should hold up when stocks fall.",
        "**They balance each other.** Gold often rises when the dollar weakens, so a blend of the two is assumed to be far calmer than either.",
        "**Steadier is better.** Giving more weight to the less volatile fund is assumed to keep the risk of each roughly equal.",
        "**A small positive return beats a steady loss.** The description's comparison is with VIX futures, which tend to lose value over time; this blend is assumed to hedge without that cost."
      ],
      "structural": [
        "**It hedged as claimed.** In our reconstruction it gained in the late 2018 selloff, the COVID crash and the 2022 bear market, and on SPY's worst 5% of days, when SPY fell 2.61% on average, it rose on 63% of them.",
        "**As a sleeve it beat bonds and cash over this span.** In our reconstruction 80% SPY with 20% of this strategy, rebalanced monthly, did about 12.3% a year, against about 11.7% with 20% BND and 11.5% with 20% SHV, with a similar worst fall from a peak.",
        "**The return arrived late.** About 2.9% a year from March 2010 to the end of 2021, and about 10.0% from 14 February 2022 to 27 November 2026, matching Composer's own out-of-sample figure for those years.",
        "**The weighting matters more than its settings.** Rebalancing daily, quarterly or yearly instead of monthly gave between about 4.6% and 5.1% a year, and inverse-volatility windows from 10 to 126 days about 4.8% to 4.9%.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is tiny**: one small reweighting a month between two very liquid funds."
      ]
    },
    "regimes": [
      {
        "regime": "Stock crash",
        "expected": "Strong",
        "why": "Money runs to the dollar in a panic, and the dollar is most of the portfolio.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, UUP +3.9%, GLD -3.6%. The reconstruction gained 2.2%."
      },
      {
        "regime": "Inflationary bear market",
        "expected": "Strong",
        "why": "Rising US rates pull money into the dollar while stocks and bonds fall.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, UUP +18.1%, GLD -7.3%. The reconstruction gained 8.4%."
      },
      {
        "regime": "Correction",
        "expected": "Strong",
        "why": "Both safe havens tend to hold or rise in an ordinary stock selloff.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, GLD +6.6%, UUP +2.1%. The reconstruction gained 4.0%."
      },
      {
        "regime": "Gold bull market",
        "expected": "Mixed",
        "why": "Gold usually has the smaller weight because it is more volatile, so the strategy catches only part of a gold rally.",
        "example": "2025 recovery, 8 Apr to 31 Dec: GLD +44.0%, UUP -1.1%. The reconstruction gained 11.3%."
      },
      {
        "regime": "Stock rally, weak dollar",
        "expected": "Poor",
        "why": "The largest holding falls and the strategy owns no stocks.",
        "example": "2017: SPY +20.8%, UUP -9.9%, GLD +11.9%. The reconstruction lost 1.4%."
      },
      {
        "regime": "Gold crash",
        "expected": "Poor",
        "why": "The dollar fund is too steady to offset a large fall in gold, even at a third of the money.",
        "example": "2013: GLD -28.8%, UUP -1.4%. The reconstruction lost 10.5%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's inverse-volatility weights, reset on the first trading day of each month, with no fees, no slippage and trades at the close. The reconstruction starts in March 2010, so it does not cover the record's first three years or the 2008 crisis; over the years since the logic was last changed it matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "stoic-inflation-spiral-hedge",
    "name": "Stoic Finance Presents: Inflation Spiral Hedge",
    "symphony_url": "https://app.composer.trade/symphony/c1bWgoNRaiff8ZZwBGD0/details",
    "symphony_id": "c1bWgoNRaiff8ZZwBGD0",
    "annualized_rate_of_return": 0.06100202790917009,
    "max_drawdown": -0.24260748296490797,
    "cumulative_return": 1.7876450000000002,
    "calmar_ratio": 0.2514433073690219,
    "sharpe_ratio": 0.6619093708242948,
    "standard_deviation": 0.09654675673148065,
    "min": -0.04743701220653673,
    "mean": 0.00025359207540976434,
    "median": 0.00043223867645258984,
    "max": 0.03850201574022205,
    "trailing_one_month_return": 0.01061901409318744,
    "trailing_three_month_return": -0.02560932514153713,
    "trailing_one_year_return": 0.13520701637504384,
    "backtest_days": 4362,
    "description": "Stoic Finance Presents: Inflation Spiral Hedge is published on Composer without a named creator, and its own description says it was developed by Stoic Finance and Composer. It holds four funds at fixed weights chosen for an inflation spiral: 30% consumer staples, 30% commodities, 20% gold and 20% a fund that rises when long Treasury prices fall. On 2 December 2026 it was the thirty-ninth most-watched symphony in this site's database. It suits someone who wants insurance against high inflation and rising rates and accepts weak returns in the years without them.",
    "tags": [
      "static-allocation",
      "inverse-etfs"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Stoic Finance Presents: Inflation Spiral Hedge is a basket built for one scenario: prices and interest rates rising together. Each holding has a job in that world. VDC (US consumer staples, 30%) holds companies that can pass higher costs on to customers. DBC (a commodity basket, 30%) holds the things whose prices are rising. GLD (gold, 20%) is the traditional store of value. TBF (20%) is an inverse fund that gains when long-term Treasury bonds fall, which they do when rates rise. The weights are fixed and reset only when one drifts more than five points.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from January 2010 matches the record closely and shows a true insurance profile. When inflation arrived it paid out: from January 2021 to June 2022 it gained 30.1% while BND lost 11.9%, and in calendar 2022 it gained 13.5% while a 60/40 mix lost 16.1%. In the years before that, the premium was steep: about 3.0% a year from 2010 to 2021, with its worst stretch in the 2014 to 2015 commodity collapse and no full recovery until December 2020. TBF is the costliest part: on its own it lost about 2.9% a year over the span."
    ],
    "how_it_works": [
      "The tree is a single fixed-weight block with four assets: VDC at 30%, DBC at 30%, GLD at 20% and TBF at 20%. TBF is the ProShares Short 20+ Year Treasury fund, which aims for the inverse of one day's move in long-term Treasuries. Composer counts the tree at 6 nodes.",
      "The rebalance setting is none with a 5% corridor: the weights drift with prices and are reset to target only when one moves more than five points away. In our reconstruction VDC and DBC ranged between about 25% and 35% of the portfolio, and GLD and TBF between about 15% and 25%.",
      "How it rebalances barely matters. Daily, monthly, quarterly or yearly resets gave between about 5.3% and 5.5% a year in our reconstruction, against 5.6% for the corridor."
    ],
    "signals": [
      {
        "name": "Four-Fund Inflation Basket",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "30% VDC, 30% DBC, 20% GLD and 20% TBF at all times, held within a 5% corridor. No signal changes these weights; they are the strategy."
      },
      {
        "name": "Short Long-Term Treasuries",
        "tag": "inverse-etfs",
        "type": "Composition",
        "indicator": [],
        "description": "The 20% in TBF is a standing bet that long Treasury prices fall, that is, that long-term rates rise. It paid off in 2022, when TBF gained 38.5%, and cost money in most other years."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. TBF is an inverse fund at minus one times, not a leveraged one, and it resets daily, so over long periods it does not simply mirror long Treasuries.",
      "hedge": "The strategy is built as a hedge against one thing, inflation with rising rates. Against an ordinary stock crash it offers less: across the COVID crash it lost 18.8%, as commodities, staples and TBF all fell.",
      "concentration": "Four funds with a shared theme. Commodities and the short-Treasury fund together are half the money, and both depend on inflation and rates moving up.",
      "signal": "There is no signal. The weights never change except through drift and the 5% corridor.",
      "backtest_limits": "The record starts in 2009, when TBF launched. Most of it is a period of low inflation and falling rates, the opposite of what the basket is built for; the one inflationary episode, 2021 and 2022, is the reason the years since the logic was last changed, on 13 February 2022, look much better than those before."
    },
    "author_note": "The symphony's own description reads: 'This symphony is a basket of assets designed to hedge against an inflation spiral scenario and includes consumer staples, gold, energy and agricultural commodities, and treasury shorts. This symphony was developed by Stoic Finance and Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold consumer staples, commodities, gold and a short position in long Treasuries at fixed weights, as insurance against inflation with rising rates. In our reconstruction from January 2010 it did about 5.6% a year: roughly 3.0% before 2022 and 11.5% since. It shines when inflation and rates rise and pays a steady premium in calmer years.",
      "works_well_in": [
        "Inflation with rising rates. Across the 2022 decline it gained 8.9% while SPY fell 24.5%, with TBF up 38.0% and DBC up 21.4%.",
        "Commodity booms. In 2026 through 27 November it gained 15.3% while SPY gained 7.4%, with DBC up 32.0%.",
        "Stock corrections. In the 2025 spring drawdown it lost 5.5% while SPY fell 18.8%.",
        "Gold rallies. In 2025 it gained 15.0%, with GLD up 61.5%."
      ],
      "struggles_in": [
        "Commodity collapses. In 2014 it lost 9.2% while SPY gained 14.6%, with DBC down 27.0% and TBF down 23.3%.",
        "Falling interest rates. From January 2019 to August 2020 it gained 9.2% while SPY gained 35.8%, as TBF fell 32.8%.",
        "Stock bull markets with low inflation. In 2013 it gained 0.9% while SPY gained 29.0%.",
        "Fast crashes. Across the COVID crash it lost 18.8%, close to a 60/40 mix's 21.0%."
      ]
    },
    "assumptions": {
      "market": [
        "**An inflation spiral is worth insuring against.** The basket gives up return in normal years to profit if prices and rates rise together.",
        "**Commodities rise with inflation.** DBC is assumed to gain as the prices of energy, metals and crops climb.",
        "**Rising inflation means rising long-term rates.** TBF profits only if long Treasury prices fall, which is assumed to follow from higher inflation.",
        "**Staples and gold hold value.** Consumer staples are assumed to pass on rising costs, and gold to keep its purchasing power."
      ],
      "structural": [
        "**It paid out when inflation came.** In our reconstruction it gained 30.1% from 4 January 2021 to 30 June 2022, when SPY gained 4.4%, BND lost 11.9% and TLT lost 25.4%.",
        "**The premium in other years was large.** About 3.0% a year from January 2010 to the end of 2021, against 10.6% for a 60/40 mix of SPY and BND.",
        "**TBF is the costliest holding and staples the engine.** In our reconstruction replacing TBF with BND gave about 6.4% a year and with TLT about 6.6%, against 5.6% as built; without VDC the portfolio returned about 2.9%.",
        "**The years since the logic was set were its best.** From 14 February 2022 to 27 November 2026 the reconstruction gained 68.2%, about 11.5% a year, against 44.2% for 60/40 and 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is tiny**: trades happen only when a weight drifts five points, in four liquid ETFs."
      ]
    },
    "regimes": [
      {
        "regime": "Inflation with rising rates",
        "expected": "Strong",
        "why": "Every holding is built for it: commodities and the short-Treasury fund rise, and staples and gold hold value.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, TBF +38.0%, DBC +21.4%. The reconstruction gained 8.9%."
      },
      {
        "regime": "Commodity boom",
        "expected": "Strong",
        "why": "Commodities are 30% of the money, and staples often rise with them.",
        "example": "2026, 2 Jan to 27 Nov: DBC +32.0%, VDC +22.0%, SPY +7.4%. The reconstruction gained 15.3%."
      },
      {
        "regime": "Correction",
        "expected": "Mixed",
        "why": "Staples and gold usually hold up better than the market, but commodities often fall with it.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, DBC -20.4%, GLD +6.6%. The reconstruction lost 8.9%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "Commodities, staples and the short-Treasury fund all fall as investors sell risk and buy bonds; only gold is close to flat.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, DBC -25.7%, TBF -14.7%. The reconstruction lost 18.8%."
      },
      {
        "regime": "Falling rates, low inflation",
        "expected": "Poor",
        "why": "Long Treasuries rally, so TBF falls, and commodities have no tailwind.",
        "example": "2020: SPY +17.2%, TBF -18.5%, DBC -8.0%. The reconstruction gained 3.5%."
      },
      {
        "regime": "Commodity collapse",
        "expected": "Poor",
        "why": "The largest growth holding falls hard, and nothing in the basket is built to offset it.",
        "example": "2014: SPY +14.6%, DBC -27.0%, TBF -23.3%. The reconstruction lost 9.2%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's fixed weights within their 5% corridor, with no fees, no slippage and trades at the close. The reconstruction starts in January 2010, so it does not cover the record's first months; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "spread-across-the-market",
    "name": "Spread Across the Market",
    "symphony_url": "https://app.composer.trade/symphony/7k87CXDkH0QCPHz5Infu/details",
    "symphony_id": "7k87CXDkH0QCPHz5Infu",
    "annualized_rate_of_return": 0.07577810350802228,
    "max_drawdown": -0.21825634758251866,
    "cumulative_return": 3.284857,
    "calmar_ratio": 0.34719770740858746,
    "sharpe_ratio": 0.8327831012648755,
    "standard_deviation": 0.09293070775934317,
    "min": -0.049579100803450515,
    "mean": 0.0003071076309943081,
    "median": 0.0005568438515470842,
    "max": 0.042846946285538534,
    "trailing_one_month_return": 0.0011252228658555907,
    "trailing_three_month_return": -0.031611427502113765,
    "trailing_one_year_return": -0.0023810942929171075,
    "backtest_days": 5019,
    "description": "Spread Across the Market is published on Composer without a named creator, and its own description says it was developed by Composer, inspired by the Golden Butterfly portfolio. It holds five funds in equal fifths: US stocks, US small-cap value stocks, long-term Treasuries, short-term Treasuries and gold. On 2 December 2026 it was the forty-first most-watched symphony in this site's database. It suits someone who wants a calm, balanced mix that holds up in downturns and accepts trailing stocks in bull markets.",
    "tags": [
      "static-allocation"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Spread Across the Market is the Golden Butterfly: a portfolio split into five equal parts, each meant to do well in a different economic climate. VTI (the whole US stock market) and VBR (US small-cap value stocks) are for growth; TLH (10 to 20 year Treasuries) is for recessions and falling rates; SHY (1 to 3 year Treasuries) is close to cash; and GLD (gold) is for inflation and crises. Because the parts rarely all fall at once, the whole is much calmer than its stock half. The weights are held at one fifth each and reset only when one drifts more than five points.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. Our reconstruction from January 2010 matches the record closely and shows it doing what it promises. It fell less than a 60/40 mix of SPY and BND in every stress window we tested: in the COVID crash it lost 15.5% against 21.0%, and in the 2022 bear market 16.3% against 20.5%. In return it gave up growth: about 7.8% a year against 9.4% for 60/40, for about the same return per unit of volatility. Most of that gap is the fifth held in short-term Treasuries, which returned about 1.4% a year."
    ],
    "how_it_works": [
      "The tree is a single equal-weight block with five assets: VTI, VBR, TLH, SHY and GLD, each at 20%. Composer counts the tree at 7 nodes.",
      "The rebalance setting is none with a 5% corridor: the weights drift with prices and are reset to equal fifths only when one moves more than five points from 20%. In our reconstruction each weight stayed between about 15% and 25%.",
      "How it rebalances barely matters. Daily, monthly, quarterly or yearly resets gave between about 7.5% and 7.8% a year in our reconstruction, against 7.8% for the corridor. Using TLT (20+ year Treasuries) instead of TLH gave about 8.0%."
    ],
    "signals": [
      {
        "name": "Five-Fund Equal Allocation",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "20% each in VTI, VBR, TLH, SHY and GLD, held within a 5% corridor. No signal changes these weights; they are the strategy."
      },
      {
        "name": "5% Corridor Rebalance",
        "tag": "static-allocation",
        "type": "Composition",
        "indicator": [],
        "description": "The portfolio trades only when a weight drifts more than five points from 20%, then resets all five to equal fifths."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Five plain index ETFs.",
      "hedge": "The structure is the hedge. Long Treasuries usually rise in a stock crash, gold often holds up, and short-term Treasuries barely move, so 60% of the portfolio tends to cushion the 40% in stocks. The weak spot is rising rates, when long Treasuries fall with stocks.",
      "concentration": "Low. Five funds across stocks, bonds and gold. The stock half leans toward small-cap value, which fell harder than the market in the COVID crash.",
      "signal": "There is no signal. The weights never change except through drift and the 5% corridor.",
      "backtest_limits": "The record starts in 2007, when TLH launched, and includes the 2008 crisis, which our reconstruction does not cover. The logic was last changed on 13 February 2022."
    },
    "author_note": "The symphony's own description reads: 'We would have called it the bullion butterfly, but nobody asked us. The Golden Butterfly symphony is inspired by the popular equal-weight portfolio combining stocks, short- and long-term Treasuries, and gold. It's simple, balanced, and should float through up and down markets. This symphony was developed by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold US stocks, small-cap value stocks, long-term Treasuries, short-term Treasuries and gold in equal fifths. In our reconstruction from January 2010 it did about 7.8% a year against 9.4% for a 60/40 mix, losing less than 60/40 in every downturn tested. It shines in crashes and corrections and trails in stock bull markets.",
      "works_well_in": [
        "Stock crashes with falling rates. Across the COVID crash it lost 15.5% while SPY fell 33.7%, as TLH gained 11.3%.",
        "Corrections. In the late 2018 selloff it lost 6.5% while SPY fell 19.2%, and in the 2025 spring drawdown it lost 7.0% while SPY fell 18.8%.",
        "Gold rallies. In 2025 it gained 19.7% while SPY gained 18.0%, with GLD up 61.5%.",
        "Flat stock years with falling rates. In 2011 it gained 6.5% while SPY gained 0.9%."
      ],
      "struggles_in": [
        "Strong bull markets. In 2021 it gained 9.3% while SPY gained 30.5%.",
        "Bull markets in which gold and bonds fall. In 2013 it gained 4.6% while SPY gained 29.0%, with GLD down 28.8%.",
        "Rising interest rates. In 2022 it lost 11.3%, less than 60/40's 16.1%, with TLH down 23.8%.",
        "Years when gold falls. In 2026 through 27 November it gained 1.3% while SPY gained 7.4%, with GLD down 16.0%."
      ]
    },
    "assumptions": {
      "market": [
        "**No one can predict the economy.** Each fifth is meant for a different climate, so the portfolio is assumed to hold something that works whatever happens.",
        "**Small-cap value earns a premium.** Half of the stock sleeve is in small-cap value, on the view that these stocks outperform the market over long periods.",
        "**Long Treasuries rally in crashes.** TLH is the main crash protection and relies on investors buying government bonds in a panic.",
        "**Gold holds value in crises and inflation.** A fifth in gold is assumed to cover scenarios that bonds do not."
      ],
      "structural": [
        "**It fell less than 60/40 in every stress window tested.** In our reconstruction: late 2018, 6.5% against 11.0%; COVID crash, 15.5% against 21.0%; 2022 bear market, 16.3% against 20.5%; 2025 spring, 7.0% against 11.3%.",
        "**It traded return for calm, at about the market rate.** About 7.8% a year against 9.4% for 60/40, with noticeably lower volatility, so about the same return per unit of risk.",
        "**The cash-like fifth is the main drag.** In our reconstruction SHY returned about 1.4% a year; without it the portfolio returned about 9.3%, with larger falls. Small-cap value, at about 11.4% a year, lagged VTI's 13.4%.",
        "**The years since the logic was set were level with 60/40.** From 14 February 2022 to 27 November 2026 the reconstruction gained 42.5%, about 7.7% a year, against 44.2% for 60/40 and 76.8% for SPY. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is tiny**: trades happen only when a weight drifts five points, in five of the most liquid ETFs available."
      ]
    },
    "regimes": [
      {
        "regime": "Stock crash with falling rates",
        "expected": "Strong",
        "why": "Long Treasuries rally and short Treasuries hold steady, cushioning the 40% in stocks.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, VBR -44.5%, TLH +11.3%. The reconstruction lost 15.5%."
      },
      {
        "regime": "Correction",
        "expected": "Strong",
        "why": "Bonds and gold rise or hold while stocks fall, so the loss is a fraction of the market's.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, TLH +4.3%, GLD +6.6%. The reconstruction lost 6.5%."
      },
      {
        "regime": "Gold rally",
        "expected": "Strong",
        "why": "A fifth in gold is enough for a big gold year to lift the whole portfolio.",
        "example": "2025: GLD +61.5%, SPY +18.0%. The reconstruction gained 19.7%."
      },
      {
        "regime": "Rising interest rates",
        "expected": "Mixed",
        "why": "Long Treasuries fall with stocks, but short Treasuries and gold hold close to flat, so the loss is smaller than 60/40's.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, TLH -25.3%, GLD -7.3%. The reconstruction lost 16.3%."
      },
      {
        "regime": "Strong bull market",
        "expected": "Poor",
        "why": "Only 40% is in stocks, and the other 60% rarely keeps pace with a stock rally.",
        "example": "2021: SPY +30.5%, TLH -5.3%, GLD -6.2%. The reconstruction gained 9.3%."
      },
      {
        "regime": "Bull market with falling gold",
        "expected": "Poor",
        "why": "The defensive 60% loses ground while the stock 40% rises, so the portfolio gains a fraction of the market.",
        "example": "2013: SPY +29.0%, GLD -28.8%, TLH -7.6%. The reconstruction gained 4.6%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's equal weights within their 5% corridor, with no fees, no slippage and trades at the close. The reconstruction starts in January 2010, so it does not cover the record's first three years or the 2008 crisis; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  },
  {
    "slug": "diversification-at-its-best",
    "name": "Diversification at its Best",
    "symphony_url": "https://app.composer.trade/symphony/kULEdknQwUoefsGpQKsT/details",
    "symphony_id": "kULEdknQwUoefsGpQKsT",
    "annualized_rate_of_return": 0.044788750610823325,
    "max_drawdown": -0.22134015521154882,
    "cumulative_return": 1.3936439999999999,
    "calmar_ratio": 0.20235257614243504,
    "sharpe_ratio": 0.5485197123089838,
    "standard_deviation": 0.08679143922144258,
    "min": -0.06772112827767363,
    "mean": 0.000188915933621541,
    "median": 0.00034176537924546224,
    "max": 0.043197136163762195,
    "trailing_one_month_return": 0.02274820928352539,
    "trailing_three_month_return": -0.027249596354203764,
    "trailing_one_year_return": 0.11790725033778049,
    "backtest_days": 5019,
    "description": "Diversification at its Best is published on Composer without a named creator, and its own description says it is Meb Faber's strategy, adapted into a symphony by Composer. It splits the money equally across US stocks, foreign developed stocks, intermediate Treasuries, commodities and real estate, and once a month moves any of the five into short-term Treasuries when its 20-day average price is below its 200-day average. On 2 December 2026 it was the joint eighty-ninth most-watched symphony in this site's database. It suits someone who wants trend-following discipline across asset classes and accepts missing sharp rebounds.",
    "tags": [
      "200d-ma"
    ],
    "last_updated": "2026-12-24",
    "ai_summary": [
      "Diversification at its Best is a version of Meb Faber's well-known tactical asset allocation model: five asset classes in equal fifths, each with its own trend switch. The five are SPY (US stocks), EFA (foreign developed stocks), IEF (7 to 10 year Treasuries), DBC (commodities) and VNQ (US real estate). Once a month, each one is held only if its average price over the last 20 trading days is above its average over the last 200; if not, that fifth sits in SHV (very short-term Treasuries) until the trend turns back up. The aim is to keep most of the return of a diversified portfolio while stepping aside from long bear markets in any one asset.",
      "The record shows {annualized_rate_of_return:0} annualized with a {sharpe_ratio} Sharpe and a {calmar_ratio} Calmar, against a {max_drawdown_abs:0} max drawdown and {standard_deviation:0} volatility. The record starts in 2007 and so includes 2008, yet its max drawdown is about the size of the fall our reconstruction shows in the 2020 COVID crash, which suggests the trend rule stepped aside for most of 2008. Over the years our reconstruction covers, November 2010 to November 2026, the timing cost more than it saved: about 4.5% a year against 7.0% for holding the same five funds in equal fifths. It worked in slow declines, losing 3.9% across the 2022 bear market while the untimed mix lost 16.8%. It failed in the fast COVID crash and rebound, falling about as far as 60/40 and then gaining 9.3% in the recovery while the untimed mix gained 31.7%."
    ],
    "how_it_works": [
      "The tree is an equal-weight block of five groups: US Large Cap, Foreign Developed, US Government Bonds, Commodities and Real Estate Investment Trusts. Each group holds one condition: if the asset's 20-day moving average price is above its 200-day moving average, hold the asset (SPY, EFA, IEF, DBC or VNQ); otherwise hold SHV. Composer counts the tree at 32 nodes.",
      "The rebalance setting is monthly, so the five tests are run on the first trading day of each month, and each fifth is reset to 20% then. A trend that breaks mid-month is held until the next month begins.",
      "In our reconstruction from November 2010, on average 31.1% of the money sat in SHV. SPY was held on 85.0% of days, VNQ on 71.6%, EFA on 70.5%, IEF on 63.2% and DBC on 53.9%. The line-up changed in 89 of 193 months; all five were held in 42 months and all five were out in 3."
    ],
    "signals": [
      {
        "name": "20-Day vs 200-Day Average, Per Asset",
        "tag": "200d-ma",
        "type": "Trend",
        "indicator": [
          "MA(20)",
          "MA(200)"
        ],
        "description": "Five separate tests, one per asset class. Each asset is held while its 20-day average price is above its 200-day average, and its fifth moves to SHV otherwise. Checked on the first trading day of each month."
      },
      {
        "name": "Equal Fifths",
        "tag": "200d-ma",
        "type": "Composition",
        "indicator": [],
        "description": "Each asset class gets 20% whether it is invested or in SHV, so the portfolio is fully invested only when all five trends are up."
      }
    ],
    "risk_profile": {
      "verdict": "Conservative",
      "leverage": "None. Five plain index ETFs and a short-term Treasury fund.",
      "hedge": "The trend switches are the hedge: each asset class steps into short-term Treasuries after its trend breaks. That protects well in slow declines and poorly in fast ones, because a 200-day average turns only after much of a sharp fall has happened.",
      "concentration": "Low. Five asset classes in equal fifths, about a third of the money in short-term Treasuries on average.",
      "signal": "One moving-average test per asset, run monthly. In our reconstruction other fast and slow averages, and daily or quarterly checks, gave between about 3.8% and 5.0% a year, against 4.5% as built; none matched holding the five funds without timing.",
      "backtest_limits": "The record starts in 2007, when SHV launched, and includes the 2008 crisis, the kind of long decline this rule is built for. The years our reconstruction covers had few such declines and several sharp rebounds, the kind it handles worst. The logic was last changed on 13 February 2022."
    },
    "author_note": "The symphony's own description calls it 'a strategy built on a classic trading indicator', the 200 day moving average, and goes on: 'The strategy is made up of assets representing five categories of stocks, bonds, real estate, and commodities. Each month, the strategy buys an asset if its monthly average price is higher than its 200 day average. If the price falls below that average, the strategy moves into short-term U.S. government bonds, our proxy for holding cash. This popular strategy was developed by Meb Faber and adapted into a symphony by Composer.' Composer's public record lists no creator for it.",
    "tldr": {
      "thesis": "Hold five asset classes in equal fifths, and each month move any whose 20-day average is below its 200-day average into short-term Treasuries. In our reconstruction from November 2010 it did about 4.5% a year, against 7.0% for the same five funds without timing. It shines in slow bear markets and suffers in fast crashes followed by sharp rebounds.",
      "works_well_in": [
        "Slow bear markets. Across the 2022 decline it lost 3.9% while a 60/40 mix lost 20.5% and the untimed five-fund mix lost 16.8%.",
        "Corrections that follow a turn in trend. In the late 2018 selloff it lost 4.9% while SPY fell 19.2%.",
        "Rallies in real assets. In 2021 it gained 24.3% while 60/40 gained 16.9%, with DBC up 42.1% and VNQ up 45.3%.",
        "Commodity booms. In 2026 through 27 November it gained 10.4% while 60/40 gained 4.6%, with DBC up 32.0%."
      ],
      "struggles_in": [
        "V-shaped recoveries. Through the COVID recovery it gained 9.3% while SPY gained 57.4%, still partly in short-term Treasuries.",
        "Fast crashes. Across the COVID crash it lost 22.1%, slightly more than 60/40's 21.0%.",
        "Choppy markets. In 2012 it gained 0.1% while the untimed five-fund mix gained 10.7%.",
        "Bull years after a scare. In 2023 it gained 3.6% while SPY gained 26.7%."
      ]
    },
    "assumptions": {
      "market": [
        "**Long bear markets happen in every asset class.** Stocks, bonds, commodities and real estate each have multi-year declines, and the rule is assumed to step aside from most of them.",
        "**Trends persist.** An asset trading above its 200-day average is assumed to keep rising for at least another month.",
        "**Missing a rebound is a fair price.** The rule waits for confirmation before getting back in, accepting that it will miss the start of recoveries.",
        "**Diversification and timing add up.** Spreading across five assets and timing each one is assumed to beat doing either alone."
      ],
      "structural": [
        "**Timing cost return in these years.** In our reconstruction holding the five funds in equal fifths, rebalanced monthly, did about 7.0% a year against 4.5% with the trend switches, and 60/40 about 9.4%.",
        "**It helped only the commodity sleeve.** Timed on its own, DBC did about 3.1% a year against 2.0% untimed. SPY did about 10.3% timed against 13.9%, EFA 3.6% against 6.7%, and VNQ 1.6% against 7.7%.",
        "**The 2020 whipsaw did the most damage.** In 2020 the reconstruction lost 7.2% while the untimed mix gained 5.5%: it fell with the crash and was still partly out for the rebound.",
        "**The years since the logic was set were better but still behind.** From 14 February 2022 to 27 November 2026 the reconstruction gained 31.9%, about 6.0% a year, against 38.1% for the untimed mix and 44.2% for 60/40. Composer's own out-of-sample figures for the same years are close to that.",
        "**{max_drawdown_abs} is the {shallowest_drawdown} drawdown among the {library_count} strategies in this library**, on {standard_deviation} annualized volatility, the {lowest_volatility}, and the worst single day in the record was {worst_day}.",
        "**A {sharpe_ratio} Sharpe ranks {rank_sharpe} of {library_count} here and a {calmar_ratio} Calmar ranks {rank_calmar}.**",
        "**Turnover is low**: a few switches a year, each moving a fifth of the money between a liquid ETF and SHV."
      ]
    },
    "regimes": [
      {
        "regime": "Slow bear market",
        "expected": "Strong",
        "why": "Each asset's trend breaks one by one as the decline spreads, and the rule moves it into short-term Treasuries, while any asset still rising stays in.",
        "example": "2022 bear market, 3 Jan to 12 Oct: SPY -24.5%, IEF -15.4%, DBC +21.4%. The reconstruction lost 3.9%."
      },
      {
        "regime": "Correction after trends turn",
        "expected": "Strong",
        "why": "If trends have already weakened before the fall, part of the money is in short-term Treasuries when it comes.",
        "example": "Late 2018 selloff, 1 Oct to 24 Dec: SPY -19.2%, DBC -20.4%. The reconstruction lost 4.9%."
      },
      {
        "regime": "Real asset rally",
        "expected": "Strong",
        "why": "Commodities and real estate in clear uptrends are held in full while weaker assets sit out.",
        "example": "2021: DBC +42.1%, VNQ +45.3%, SPY +30.5%. The reconstruction gained 24.3%."
      },
      {
        "regime": "Fast crash",
        "expected": "Poor",
        "why": "The 200-day average turns only after much of a sudden fall has happened, and the test runs only once a month.",
        "example": "COVID crash, 19 Feb to 23 Mar 2020: SPY -33.7%, VNQ -41.5%. The reconstruction lost 22.1%."
      },
      {
        "regime": "V-shaped recovery",
        "expected": "Poor",
        "why": "After a crash the 20-day average stays below the 200-day for months, so the rule is still out as prices rebound.",
        "example": "COVID recovery, 23 Mar to 31 Aug 2020: SPY +57.4%, VNQ +45.1%. The reconstruction gained 9.3%."
      },
      {
        "regime": "Choppy market",
        "expected": "Poor",
        "why": "Prices crossing back and forth over their 200-day averages trigger exits after dips and re-entries after rallies.",
        "example": "2012: SPY +14.2%. The reconstruction gained 0.1%."
      }
    ],
    "regime_note": "**The example column is what the holdings did, not a return you could have earned.** Each ticker figure is the move between the first and last trading day of the window, from daily adjusted closes. Where a window quotes what the reconstruction gained or lost, that is the modelled path of this strategy's own symphony tree over those closes, tested on the first trading day of each month, with no fees, no slippage and trades at the close. The reconstruction starts in November 2010, so it does not cover the record's first four years or the 2008 crisis; over the years since the logic was last changed it closely matches Composer's own out-of-sample figures. Its figures are best read as ranking the regimes, not as returns."
  }
];
