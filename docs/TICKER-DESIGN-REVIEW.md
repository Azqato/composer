# Ticker Lookup: Design Review

**Date:** 2026-11-29 · **Page version reviewed:** v1.89.4 (`ticker.html`)
**Measured against:** the [Template Interface Web Design Standard v1.0](https://www.templateinterface.com/standards/web-design/), the [Template Interface Color Standard v1.0](https://www.templateinterface.com/standards/color/) (adopted 2026-10-07, with the green ruling below), and `docs/DESIGN.md`.
**Goal:** a calmer, more modern page that keeps every important number.

Nothing here has been changed yet. Each item is a suggestion to accept, change or reject.

## Decision log

| Items | Decision | Date |
|---|---|---|
| 1 to 15, 17 | **Approved: proceed.** Straight fixes to meet the standards. | 2026-11-29 |
| 58 | **Approved: proceed.** The print brand returns to green, per the DESIGN.md colour rule. | 2026-11-29 |
| 18 | **Decided:** one RSI row with a visible 10/14 switch; the score stays on RSI (14). See "RSI: decided design". | 2026-11-29 |
| 16 | **Approved, widened to the whole site:** metric values use Inter with tabular figures everywhere, not JetBrains Mono, because Inter reads cleaner at large sizes. DESIGN.md Section 3 changes with it. Mono stays for code, JSON and ticker symbols. Every numeric cell needs `font-variant-numeric: tabular-nums` so table columns still line up. **A site-wide task, not just this page.** | 2026-11-29 |
| 21 | **Approved:** the tiles become the only range selector and the tab row is removed. | 2026-11-29 |
| 19, 20, 23 | **Approved.** | 2026-11-29 |
| 22 | **Rejected as a separate change.** Item 24's merge leaves the 200-day figure once in the list anyway (plus Status). | 2026-11-29 |
| 24, 25, 26, 28 | **Approved.** | 2026-11-29 |
| 27 | **Rejected:** keep the CPI labels "Previous month" and "Last month". | 2026-11-29 |
| 30, 31, 33, 34, 36, 38, 39, 40, 41, 42 | **Approved.** | 2026-11-29 |
| 43 | **Approved, modified:** on phones, Popular moves into the search dropdown (shown when the empty search box is focused) and the bottom-of-page panel is hidden. **Desktop keeps the Popular panel as it is.** | 2026-11-29 |
| 44 | **Approved, extended:** "Browse Every Covered Ticker" leaves ticker pages. It shows on the landing page **and on the not-found page**, when a ticker cannot be found (for example `?t=ERGGIERG9IRTSJGIORTSG&r=3Y`). | 2026-11-29 |
| 29, 32, 35, 37 | **Rejected:** keep the title area, the "USD" suffix, the tile borders and the dashed gridlines as they are. | 2026-11-29 |
| 47, 48, 49, 50, 53, 54, 55, 56, 57, 59, 60 | **Approved.** | 2026-11-29 |
| 46 | **Approved, wording changed:** the placeholder gets broader, but without listing specific series ("CPI, 10Y or fed funds" was too specific). Final wording below. | 2026-11-29 |
| 51 | **Approved, reversed direction: Title Case for all labels.** The owner prefers Title Case ("52-Week High", "Previous Close", "Data Since") on every label, site-wide, so yield and CPI labels move to Title Case rather than stock labels to sentence case. | 2026-11-29 |
| 52 | **Approved, with the rule:** use the short date (Nov 27, 2026) almost everywhere. The long form with the time (Fri, Nov 27, 10:00 AM PST) is only for when the time matters to what is shown, such as when a price was last updated. | 2026-11-29 |
| 45 | **Rejected:** keep the landing instructions as they are. | 2026-11-29 |
| 46 (wording) | **Confirmed:** "Search any ticker, company or economic indicator". "Economic indicator" is the general term covering CPI (inflation), the fed funds rate and Treasury yields. | 2026-11-29 |

| 43 (revised) | **Changed by the owner after the build:** Popular shows in the empty search dropdown on desktop too, not only on phones, and matching Popular entries lead the suggestions while typing. The desktop Popular panel stays. Popular itself is now the owner's 19-entry list. Built in v1.90.1. | 2026-12-01 |
| All 45 approved items | **Built in v1.90.0** in one release, tested at the end (widths 320 to 1920 in both themes, contrast measured, print to PDF on six pages). | 2026-11-29 |

**Every item now has a decision, and every approved item is built (v1.90.0).**

**Open follow-ups (raised 2026-12-01, not yet decided):**

- **Popular labels are cut off.** In v1.90.1, four descriptions are cut off in the side panel ("Volatility Ind...", "Small-Cap ...", "2-Year Trea...", "Federal..."), which breaks the never-cut-off rule.
  - Proposal: short descriptions with the full name on hover: Volatility, Small Value, Crude Oil, 2-Year, 10-Year, 30-Year, Inflation.
  - FEDFUNDS would show as FFR with "Fed Funds"; FFR is already a search alias.
  - Add a harness check for cut-off labels.
- **Market-implied Fed meeting odds on the FEDFUNDS page.** CME FedWatch itself cannot be used: its data feed is a paid API and the name is CME's. The same odds can be computed from 30-day fed funds futures with CME's published method.
  - Data: monthly futures prices from Yahoo, plus the FOMC calendar.
  - A daily scheduled job writes a static data file, like the existing economy refresh.
  - Shown as "Implied by fed funds futures".
  - First step: confirm Yahoo carries enough monthly contracts.

- **Approved: 45 items.**
  - Standards fixes: 1 to 15, 17 and 58.
  - Decided or modified: 16, 18, 21, 43, 44, 46, 51 and 52.
  - Accepted as written: 19, 20, 23, 24, 25, 26, 28, 30, 31, 33, 34, 36, 38, 39, 40, 41, 42, 47, 48, 49, 50, 53, 54, 55, 56, 57, 59 and 60.
- **Rejected: 7 items** (22, 27, 29, 32, 35, 37 and 45). Nothing is open.

---

## How this was checked

All of it was rendered and measured in headless Edge, not judged from the code:

- **26 page states, each in dark and light:**
  - **Pages:** the landing page; SPY, BTC-USD and ^VIX; CPI and Core CPI; US10Y, TIPS10Y and FEDFUNDS.
  - **Open panels:** the search dropdown ("tips"), every Explain panel, and the Popular panel.
- **The automated checks:**
  - text contrast against the real composited background;
  - type under 12px;
  - targets under 24 by 24px;
  - spacing that is not on the 4px grid;
  - heading order;
  - controls without a name;
  - console errors.
- **Widths:** every width the web standard lists: 320, 375, 700, 900, 1023, 1150, 1440 and 1920. Each width was set with an iframe, because Edge clamps windows near 500px. At each one, page overflow and clipped content were measured.
- **Print:** SPY and CPI printed to PDF and read.
- **Not checked:**
  - keyboard use and the focus ring on each control;
  - Escape and focus return;
  - the page in grayscale;
  - the loading, error and empty states.

**What passed:**

- No horizontal scroll at any width on any page.
- No console errors.
- One `h1`, with headings in order.
- Every control has a name.
- Print fits one page with dark ink on white.
- Raw colours appear only in the print palette.

**The green ruling, unchanged:** green serves as both accent and positive (owner ruling, 2026-10-07). Items below do not reopen it.

---

## Part 1. Fails a standard (fix first)

These break a rule in one of the two standards or `DESIGN.md`, and were measured.

| # | Problem | Where, measured | Rule | Suggested fix |
|---|---|---|---|---|
| 1 | **Change pills miss 4.5:1 in light mode** | `.tk-pill.up` 3.78 to 4.34, `.tk-pill.down` 4.12 (light); `.tk-pill.down` 4.47 (dark). Headline pill and every Popular row | Color 1.4.3 | Darken the pill text a grade, or lower the tint behind it. Re-measure both modes. |
| 2 | **"Bear" status chip misses 4.5:1** | `.tk-st.r3` 4.42 (light) | Color 1.4.3 | Same fix as 1. |
| 3 | **Teal is used as decoration** | The "Goal 2%" line and label, and the 10-day RSI line | Color rule 6: teal means info and nothing else | Use a data colour (purple or pink), or a neutral grey for the goal line. |
| 4 | **Performance tiles cut numbers off** | Between 900 and 1150px, "+2,928%" shows as "+2,9...". Seen on SPY, US10Y and FEDFUNDS. **A regression from v1.89.4.** | Web 1.4.10: nothing clipped | Let the row wrap into two even rows (6 + 5) below about 1200px, or shrink the figure size. Never use an ellipsis on a number. |
| 5 | **Range tabs hide "Max" on phones** | At 320 and 375px the tab row scrolls sideways with its scrollbar hidden, so Max is invisible and nothing hints at it | Web: nothing clipped; honest controls | Wrap the tabs, or remove the tab row (see 21). |
| 6 | **Chart toggles are tiny targets** | The 50-day, 200-day and RSI checkboxes are 13 by 13px, with a 21px-tall label | Web 2.5.8: 24px minimum, 44px for main touch controls | Make them toggle chips at least 32px tall (see 42). |
| 7 | **Small text links and buttons** | Explain is 61 by 20px; the Core CPI link 59 by 17; the CPI link 23 by 17; the landing example chips 25 by 19 | Web 2.5.8 | Pad each to at least 24px tall. |
| 8 | **Print fixes the paper size** | `@page { size: letter }` | Web 4: do not fix the paper size | Set only the margin, so Letter and A4 both work. |
| 9 | **Print has no page header and footer in the margins, and no page count** | The header and footer are page elements, not `@page` margin boxes | Web 4 | Move them to `@top-left`, `@top-right`, `@bottom-left` and `@bottom-right`, with "Page 1 of 1" on the right. Put the date or version top right instead of "Discord". |
| 10 | **Printout does not say the chart's range** | The tabs are hidden in print, so a reader cannot tell the chart is 1Y | Web 4: a heading for each block whose label was a control | Print a small caption such as "Chart: past year". |
| 11 | **Print strands two tiles on a second row** | 9 tiles, then 10Y and Max alone | Web 4: units whole, no strays | Use 11 narrow columns in print, or a one-line table. |
| 12 | **The chart has no keyboard or text alternative** | The SVG is `role="img"` with a label; the hover readout is mouse and touch only | Web: works for everyone (2.1.1) | Add a "Show data" table (date and close for the visible range), and arrow-key stepping on the chart. |
| 13 | **Nothing is announced** | 0 `aria-live` regions; search results and loading messages are silent to screen readers | Web: status messages in a live region (4.1.3) | Make the results count and the "Loading..." line `role="status"`. |
| 14 | **The tabs claim to be tabs** | `role="tab"` without a tabpanel or arrow-key handling | Web: honest controls (4.1.2) | Use plain buttons with `aria-pressed`, as the tiles already do. |
| 15 | **Spacing is off the 4px grid** | 42 values. Examples: pills padded 3/9px, stat rows 9px, tab margin 22px, gaps of 2, 6 and 14px, symbol margin 14px, landing padding 22px, pill radius 6px (the scale is 4, 8, 12) | DESIGN 4 and 5 | One sweep onto 4, 8, 12, 16, 24 and the 4/8/12 radii. |
| 16 | **Numbers are not in the number font** | Price, stats, tiles and pills all use Inter. DESIGN 3 sets JetBrains Mono for metric values | DESIGN 3 | Either move values to the mono font, or record "Inter with tabular numbers" as a documented deviation for this page. Check that every numeric element has `tabular-nums`. |
| 17 | **This page's styles are undocumented** | `ticker.html` has a large inline `<style>` (`.tk-*`) but is missing from DESIGN.md Section 8 | DESIGN 8 | Add a row, then document the tiles, pills, status chip and chart. |

---

## Part 2. Say it once ("Statistics live in one place")

`DESIGN.md` already rules that a figure belongs in one place. The page repeats several, and twice the repeats disagree.

| # | Repeated figure | Seen in | Suggestion |
|---|---|---|---|
| 18 | **RSI (10) and RSI (14)** | Technicals shows both, and Signals shows RSI (14) again. The two rarely tell a different story. | **Decided 2026-11-29:** one RSI row, with a control that switches the period. See "RSI: decided design" below. |
| 19 | **Day change, three times** | The headline (on 1D), the 1D tile, and "Day Change" in Key Stats | Drop Day Change from Key Stats. |
| 20 | **Day change that disagrees** | BTC: the headline says -0.75% (live 24 hours), while the 1D tile and Day Change both say -0.67% (close to close) | Make the 1D tile read the same live figure as the headline. Label it "24H" for crypto. |
| 21 | **The range is chosen in two places** | The tiles and the tabs are both range selectors, with 11 of each stacked together | **Make the tiles the only selector** and remove the tab row. That saves a row, removes the duplicate choice, and fixes item 5. |
| 22 | **Distance from the 200-day average, three times** | The Status line, the Technicals row and the Signals row (all "-0.36%" on SPY) | Keep it in Signals, which scores it, and drop the Technicals row. Status can say "Steady" with the reason on hover. |
| 23 | **High figures repeated** | SPY: 52-Week High 779.09 -6.52%, All-Time High 779.09 -6.52%, and Drawdown From High -6.52% | Show All-Time High only when it differs from the 52-week high, and drop Drawdown From High (it repeats the All-Time High's percentage). |
| 24 | **Technicals and Signals overlap** | Two sections list the same three measures | Merge them into one "Technicals" list. Each row carries its Strong, Neutral or Caution badge, and the "x of 3 Strong" count goes in the heading. |
| 25 | **CPI headline repeated** | Key Stats "CPI, 12-month 3.95%" is the headline figure | Drop it. |
| 26 | **CPI "A year earlier +1.09 pts"** | The same as the 1Y tile | Keep the rate (2.86%) and drop the change. |
| 27 | **CPI "Previous month" and "Last month"** | They sound alike but mean different things (3.72% is last month's 12-month rate; 0.35% is the one-month change) | Rename them "12-month rate, Sep" and "One-month change, Oct". |
| 28 | **Signals count coloured when zero** | "0 of 3 Strong" in green and "0 of 3 Caution" in red | Use neutral grey when a count is 0. Colour should mean something happened. |

### RSI: decided design (owner, 2026-11-29; not built yet)

**The owner's decisions:**

- **The score matches the weekly report.** Signals keeps scoring RSI (14): Strong at 45 or below, Caution above 70. The "x of 3 Strong" count never changes with the display, so the page always agrees with the report.
- **One RSI row, clickable to switch the period.** It replaces the two rows in Technicals and the repeat in Signals.

**How it fits the minimal theme.** It fits, with three conditions:

1. **The switch must be visible, not hidden in the number.** A plain number that changes when clicked looks static, and hides a state the reader cannot see (the web standard's "honest controls"). Use a small two-part switch in the row label instead: `RSI [10 | 14]`. Give the selected half a pressed state and make each half at least 24px tall. That is one row and one number, with the choice in view.
2. **One setting drives every RSI on the page.**
   - **Covers:** the row, the chart's RSI panel and its toggle label ("10-Day RSI" becomes "RSI"), and the printout.
   - **Defaults:** remembered in this browser, like the chart range (`ca-ticker-rsi`). The first visit shows **RSI (14)**, so a new reader sees the scored figure first.
3. **The badge says which figure is scored.**
   - **Showing RSI (14):** the row carries its Strong, Neutral or Caution badge, as now.
   - **Showing RSI (10):** the row shows only its zone word in a neutral outline (Oversold, Pullback, Neutral, Overbought). The hover title reads "Scored on RSI (14), as the weekly report".
   - **Why:** this way a reader never sees "Strong" beside a number the score did not use.

**Also update when built:**

- the Explain text for Technicals and Signals;
- the landing page line "Technicals cover RSI (10) and RSI (14)";
- the print caption, which names the period shown, for example "RSI (14)".

---

## Part 3. Layout and hierarchy

29. **The title area is tall once a ticker is open.** Breadcrumb, the H1 "Ticker Lookup" and search take about 300px before the ticker. Once a ticker is open, its name could become the visual title, and the H1 could shrink to the breadcrumb line or sit beside search.
30. **The status line is separate.** Put the status chip on the headline row, after the change. That saves a line and reads as one thought: price, change, state.
31. **The headline signals direction twice.** The pill already carries the arrow and colour, so the "+55.89 past year" beside it could be neutral grey.
32. **The "USD" suffix.** Show the currency only when it is not USD.
33. **Long source lines on economy pages.** "BLS via FRED: CPIAUCSL · Monthly, seasonally adjusted, all items, through October 2026" could become "BLS · Oct 2026", with the rest in its hover title, as stock pages already do.
34. **Tiles on phones take six rows.** At 375px the 11 tiles stack about 330px tall, more than the chart. Use a single sideways-scrolling strip with a fade at the edge, or a compact 4-column grid with smaller type.
35. **Tile borders.** Eleven outlined boxes in a row is the busiest part of the page. Remove the borders and mark the selected tile with a tint or underline.
36. **Phone chart is narrow.** At 320px the High and Low labels take about a quarter of the width. On narrow screens, put the labels inside the plot at the line's end.
37. **Too many dashed lines.** Gridlines, High, Low and Goal are all dashed. Make gridlines solid hairlines and keep dashes only for High, Low and Goal.
38. **Bottom labels collide.** On the CPI 5Y chart, "Low 2.33%", "Goal 2%" and the first x-axis label stack within a few pixels. Nudge the label apart, or drop Goal's label when Low sits beside it.
39. **Two chart styles.** Stocks get a filled area coloured by direction; CPI and yields get a plain blue line. Pick one style for all pages, for example a line plus soft fill.
40. **Long footnote.** The relay explanation under every stock page is about 120 words. Keep one sentence plus "Not financial advice", and fold the rest into an "About this data" disclosure.
41. **CPI page lists every economy source.** Its footnote also describes yields and the fed funds rate. Show only the source for the open page.
42. **Overlay checkboxes.** Make "50-Day MA", "200-Day MA" and "10-Day RSI" pressed-state chips, with the line colour as a small key. They look more modern and fix item 6.
43. **Popular on phones.** It sits below the long footnote, at the very bottom. Show Popular in the search dropdown when the field is focused and empty; that also frees the right column on desktop.
44. **"Browse Every Covered Ticker" placement.** It sits between the content and the footnote on every ticker page. Show it on the landing page only.
45. **Landing instructions.** Ten bold-led paragraphs read as a wall. Keep three short lines plus the example chips, and move the rest to a Guide page linked from it.
46. **Search placeholder.** It mentions only stocks, ETFs and funds. Add the economy terms, for example "Search a ticker, company, CPI, 10Y or fed funds".
47. **Search affordances.** Add a magnifier icon, a clear button, and a "/" keyboard shortcut to focus search.
48. **Loading layout shift.** The page grows as data arrives. Reserve the height of the headline, tiles and chart with a skeleton.

---

## Part 4. Consistency details

49. **Status uses three styles.** "Steady" is bold text, "Rising" is coloured text, and "Bear" is a filled chip. Use one status chip component for all.
50. **Badges mix outline and fill.** "Neutral" is outlined, while "Oversold", "Lower" and "Below" are filled. Pick one style; outline everywhere is the quieter choice.
51. **Capitalisation.** Stock pages say "52-Week High"; yield pages say "52-week high". Use sentence case everywhere.
52. **Date formats.** There are six in use: "Nov 27, 10:00 AM PST", "Mon, Nov 23", "Jan 2, 1990", "Jan 1948", "January 1948" and "Oct 2026 (est.)". Pick one short and one long form.
53. **Units on yield pages.** Changes are in bps, but "10Y - 2Y gap" says "+0.28 pts". Use bps throughout ("+28 bps").
54. **"pts" on CPI pages** could be read as index points. "pp" (percentage points) is the finance convention. Otherwise, define "pts" once.
55. **"50d above 200d".** It uses abbreviations the row label does not. Write "Above", with a badge like the other rows.
56. **"Inception" for crypto.** BTC shows "Inception Sep 17, 2014", which is when the data starts. Use "Data since", as yield pages do.
57. **Truncated Popular names.** "Russell 20..." and "Dow Jones ..." are cut off. Use short labels ("Russell 2000", "Dow 30") or widen the panel.
58. **Print brand colour.** The print header sets "Composer Atlas" in blue. Brand identity is green (DESIGN 2); blue is for interaction.
59. **Explain placement differs.** Stocks have Explain on Technicals and Signals, CPI on Key Stats, and yields on Key Stats. Give each section the same pattern, or use one help link per page.
60. **Headline "(est.)".** CPI's "3.95% 12-month (est.)" could carry a dotted-underline tooltip saying why it is estimated, so the long note under the chart can shrink (item 40).

---

## Suggested order

Replaced by the build order in Part 6, written after every item had a decision.

---

## Part 5. Build spec for every approved item

This is what each approved item means in practice, so the build needs no further questions. Rejected items are not listed. "Page" means `ticker.html` unless stated.

### A. Colour and contrast

- **1. Change pills (`.tk-pill.up` and `.tk-pill.down`).**
  - **Light:** text moves one grade darker on the existing tint, re-solved in HLS against the tint composited on `--color-surface`, not copied from the standard's hexes.
  - **Dark:** `.down` needs only a small lift (4.47 today).
  - **Pass mark:** 4.5:1 or more in both modes.
  - **Covers:** the headline pill, the Popular rows and the search suggestions.
- **2. Status chip.** `.tk-st.r3` ("Bear") gets the same treatment. It is folded into the single chip component of item 49.
- **3. No teal on charts.**
  - **Goal 2% line and label:** neutral grey (`--color-secondary`), still dashed.
  - **RSI line and its key:** purple (`--color-purple`, a data colour).
  - **RSI panel's 30/70 bands:** check them too.
  - **Teal stays** only where it means "info".
- **58. Print brand.** "Composer Atlas" in the print header uses the print palette's green (`--color-green` in the print block), not blue.

### B. Performance tiles and range (items 4, 5, 21, 34)

- **21. Tiles are the only selector.**
  - **Remove** the `.tk-tabs` row on stock, CPI and yield pages.
  - **Tiles become** buttons with `aria-pressed`. Their click handler already sets `state.range`.
  - **Each page keeps its range list,** so the tiles still match: stocks 1D to Max (11), yields and fed funds 1W to Max (10), CPI 1M to Max (9).
  - **Remove the tabs' CSS,** including the phone rule.
  - **Item 14 is then solved by removal:** nothing claims `role="tab"`.
- **4. No clipped numbers.**
  - **Drop** the `white-space: nowrap; text-overflow: ellipsis` on `.tk-perf-top b`.
  - **Desktop (1200px and up):** one row with equal columns (`--n`).
  - **900 to 1199px:** two even rows, `repeat(ceil(n/2), minmax(0, 1fr))`.
  - **Long figures:** shrink the font one step for figures over 7 characters, rather than truncating.
  - **Check:** SPY Max (+2,928%) and NVDA Max (+384,588%) at 900, 1023 and 1150.
- **34. One-line strip on phones (under 640px).**
  - **Layout:** tiles in one sideways-scrolling row (`grid-auto-flow: column`, `overflow-x: auto`, `scroll-snap-type: x proximity`), with a right-edge fade showing more to come.
  - **Selected tile:** scrolled into view on render.
  - **Not overflow:** this is an intended scroll area inside the page, so the page itself must still not scroll sideways (measure `scrollWidth` = `clientWidth`).
- **5.** Solved by 21: there is no tab row left to hide Max.

### C. Controls and targets (items 6, 7, 42)

- **42 and 6. Overlay chips.**
  - **What changes:** "50-Day MA", "200-Day MA" and "RSI" become `<button aria-pressed>` chips, at least 32px tall, each with its line-colour key.
  - **Behaviour kept:** the existing `state.ma50`, `state.ma200` and `state.rsi` logic.
  - **Print:** only pressed chips print, as the checked labels do today.
- **7. Small targets reach at least 24px tall:**
  - the Explain buttons;
  - the Core CPI cross-link (padding, not a bigger font);
  - the landing "Try" chips;
  - the Popular rows' link areas (already tall, verify).

### D. RSI (item 18, decided design)

- **One row** in the merged Technicals list (item 24): label `RSI`, followed by a two-part switch `[10 | 14]`.
- **The switch:**
  - two buttons with `aria-pressed`, at least 24px tall;
  - its state is stored under the localStorage key `ca-ticker-rsi`, default `14`;
  - every read and write is wrapped in try/catch.
- **The switch also drives:**
  - the chart's RSI panel (`wilderRsi(c, period)`) and its chip label "RSI (14)" or "RSI (10)";
  - the print caption.
- **Badge:**
  - **When 14 is shown:** the Strong/Neutral/Caution badge (Strong at 45 or below, Caution above 70).
  - **When 10 is shown:** the zone word only (Oversold/Pullback/Neutral/Overbought), in the neutral outline, with the title "Scored on RSI (14), as the weekly report".
- **Score:** the Signals count always uses RSI (14).
- **Copy:** update `EXPLAIN.tech`, `EXPLAIN.signals` and the landing line "Technicals cover RSI (10) and RSI (14)".

### E. Removing repeats (items 19, 20, 23, 24, 25, 26, 28)

- **19.** Remove `stat('Day Change', ...)` from stock Key Stats. Yield pages keep Day Change: they have no 1D tile.
- **20. Crypto 1D.**
  - **Value:** the 1D tile uses the same live figure as the headline (`state.today`, the live 24-hour change), not close to close.
  - **Label:** "24H" on crypto (`-USD` tickers). The value must equal the headline to the digit.
  - **Check:** stocks during market hours, too.
- **23. High figures.**
  - **All-Time High:** show it only when it differs from the 52-week high by 0.01 or more.
  - **Drawdown From High:** remove it.
- **24. One Technicals list.**
  - **Rows, in order:**
    1. RSI, with its switch;
    2. 52-Week Range (badge);
    3. vs 20-Day MA;
    4. vs 50-Day MA;
    5. vs 200-Day MA (badge);
    6. 50-Day vs 200-Day MA;
    7. 30-Day Volatility.
  - **Heading:** "Technicals", followed by the count "x of 3 Strong · y of 3 Caution" and one Explain button.
  - **Removed:** the separate Signals section.
  - **Explain text:** merged.
- **25. CPI Key Stats.** Remove the "CPI, 12-month" stat that repeats the headline.
- **26.** "A year earlier" keeps the rate (2.86%) and drops the "+1.09 pts" note.
- **28.** A count of 0 renders in `--color-secondary`. Above 0, Strong is positive and Caution is negative.

### F. Header, status and source lines (items 30, 31, 33, 60)

- **30. Status on the headline row.**
  - **Placement:** the status chip moves into `.tk-price-row` after the change text.
  - **The reason text** ("0.36% from the 200-day average") becomes the chip's title, and is also printed beside it in print.
  - **CPI:** the Core CPI cross-link moves to the source line (item 33).
  - **Phones:** check wrapping at 320px.
- **31.** The change text beside the pill (`.tk-chg`) turns `--color-secondary`. The pill keeps the colour and arrow. This applies on every page type.
- **33. Short source lines on economy pages.**

  | Page | Short source line |
  |---|---|
  | CPI | "BLS · Oct 2026" |
  | Treasury yields | "U.S. Treasury · As of Nov 24, 12:30 PM PST" |
  | Fed funds | "New York Fed · Rate for Nov 23, 2026" |

  The full description moves into the hover title. CPI also gets "· Core CPI 2.77%" as a link.
- **60.** The CPI "(est.)" gets a dotted underline and a title giving the reason (no index published for October 2025, the federal shutdown).

### G. Charts (items 36, 38, 39)

- **39. One style for all pages.**
  - **Shape:** a 2px line plus a soft fill fading to transparent.
  - **Stocks:** coloured by the range's direction (positive or negative), as now.
  - **CPI, yields and fed funds:** the same shape, coloured in a neutral data colour (`--color-blue`, a data colour since v1.30), with a soft fill. A rise there is not "good", so it is not coloured as a gain.
  - **Code:** one shared drawing helper, if `drawChart` and `drawMacro` can share it without risk. Otherwise, matching parameters.
- **38. Label collisions.** Collect all left-gutter labels (ticks, High, Low, Goal) and place them top-down with a 13px minimum gap. Push a label down, or drop the least important one: ticks first, then Goal's label (its line stays). Check CPI 5Y, CPI Max and US10Y 1Y.
- **36. Phone chart (under 640px).** High and Low labels move inside the plot, right-aligned at the plot's edge above their dashed lines. The left gutter keeps only the tick labels.

### H. Notes, sources and panels (items 40, 41, 43, 44)

- **40. Footnotes.**
  - **Visible:** one sentence plus "Not financial advice".
  - **Folded:** the rest goes into `<details><summary>About This Data</summary>`.
  - **Print:** the folded text prints, since a printout includes hidden content.
- **41.** Each economy page's footnote and print note names only its own source: CPI (BLS via FRED), yields (U.S. Treasury) or fed funds (New York Fed, FRED DFF before July 2000).
- **43. Popular on phones.**
  - **Under 1024px** (where the side column drops below the content): hide the Popular panel.
  - **Instead:** show the 12 funds in the search dropdown when the search box is focused and empty.
  - **Desktop:** unchanged.
  - **Accessibility:** the dropdown list gets `role="listbox"` with arrow keys, matching the existing suggestions.
- **44. Browse list placement.**
  - **Removed from** ticker pages.
  - **Shown on** the landing page and the not-found page.
  - **Check:** find the not-found render path (`?t=ERGGIERG9IRTSJGIORTSG`) and add the list there.

### I. Search and loading (items 46, 47, 48)

- **46.** Placeholder: "Search any ticker, company or economic indicator" (confirmed 2026-11-29). Check it at 320px, where it truncates.
- **47. Search box.**
  - a magnifier icon inside the field on the left (an inline SVG with `currentColor`, not `var()` in an attribute);
  - a clear (×) button at least 24px, shown when the field has text;
  - the `/` key focuses search unless focus is already in a field;
  - Escape clears and closes the dropdown, returning focus.
- **48. Loading skeleton.** While loading, render placeholder blocks at the real sizes: headline 44px, tiles row and chart 360px. Use no shimmer animation, per the reduced-motion and no-decoration rules.

### J. Consistency (items 49, 50, 51, 52, 53, 54, 55, 56, 57, 59)

- **49. One status chip** (`.tk-st`):
  - a pill with padding on the 4px grid;
  - tint background plus text in the role colour;
  - always a word (Bull, Bear, Steady, Rising, Falling, Inverted).
  - "Steady" becomes a neutral chip.
- **50. One badge style:** outline (border in the role colour, text in the role colour, no fill) for Strong, Neutral, Caution and the zone words. Contrast is measured as text on surface.
- **51. Title Case on every label:**
  - **Yield and fed funds:** "52-Week High", "52-Week Low", "Previous Close", "Day Change", "Data Since", "10Y - 2Y Gap", "Target Range", "3M Treasury Gap".
  - **CPI:** "Previous Month", "Last Month", "A Year Earlier", "Last 3 Months, Annualized", "10-Year High", "10-Year Low", "Index Level", "Data Since".
  - **Also:** stocks' "Inception" (or "Data Since", item 56), Explain panel headings, and print captions.
- **52. Dates.**
  - **Short** (`Nov 27, 2026`, or `Oct 2026` for months): stat notes, data-since, CPI months, 52-week dates, axis tooltips.
  - **Long** (`Fri, Nov 27, 10:00 AM PST`): only the "As of" price time, the yield reading time and the print header time.
  - **Code:** one `fmtShort` and one `fmtLong` helper replace the ad hoc formats.
- **53. Yield units.** "10Y - 2Y Gap" shows "+28 bps", and fed funds' "3M Treasury Gap" shows "+48 bps".
- **54. CPI units.** "pts" becomes "pp" everywhere on CPI pages:
  - tiles;
  - headline pill;
  - status reason;
  - Key Stats;
  - Explain text (define once: "pp = percentage points").
- **55.** "50-Day vs 200-Day MA" shows an "Above" or "Below" badge (outline, item 50), not "50d above 200d".
- **56.** Crypto (`-USD`) shows "Data Since" instead of "Inception". Stocks and funds keep "Inception".
- **57.** Popular short labels:

  | Ticker | Short label |
  |---|---|
  | IWM | Russell 2000 |
  | DIA | Dow 30 |
  | VBR | Small-Cap Value |
  | VXUS | International |

  Check that no label truncates at 1280px or 1440px.
- **59. One Explain pattern:** one Explain button per section heading that has numbers to explain. Stocks get it on Key Stats and Technicals; CPI, yields and fed funds on Key Stats. Same position, right after the heading text.

### K. Accessibility and print (items 8 to 13)

- **12. Chart data table.**
  - **Control:** a "Show Data" toggle under each chart.
  - **Table:** the visible range's dates and values (close, yield or rate). Long ranges are thinned to one row per month for over 2 years, and one per week for 3 months to 2 years.
  - **Keyboard:** the chart SVG gets `tabindex="0"`; Left and Right step the hover readout one point at a time, and Home and End jump to the ends.
- **13.** `role="status"` on the loading line, the search results count and the "not found" message.
- **8.** Replace `@page { size: letter; margin: ... }` with a margin only.
- **9. Print margin boxes.**
  - **Top left:** "Composer Atlas".
  - **Top centre:** the symbol.
  - **Top right:** the price time, or "Through Oct 2026".
  - **Bottom left:** the disclaimer.
  - **Bottom right:** "Page X of Y".
  - **Remove** the fixed-position `.tk-print-head` and `.tk-print-foot` elements, once Edge's margin-box support is confirmed in a test PDF. If it is not supported, keep the elements and add a page counter.
- **10.** A print caption above the chart: "Chart: Past Year" (`RANGE_WORDS`, Title Case).
- **11.** In print, tiles use `repeat(n, minmax(0, 1fr))` in one row at a smaller size, so none are stranded.

### L. Spacing, type and docs (items 15, 16, 17)

- **15. Spacing sweep.** Every value in the audit's list moves onto 4, 8, 12, 16 or 24, and radii onto 4, 8 or 12:
  - pill padding 4/8, stat rows 8 or 12, tab margin (gone with the tabs), symbol margin 12 or 16, landing padding 24;
  - gaps 4 or 8, Explain 4/8 padding, flag and status 4/8;
  - the RSI key radius goes to 4 or is dropped.
  - Re-run the audit until `off4` is empty (999px pill radii excepted).
- **16. Inter for numbers, site-wide.**
  - **Shared stylesheet:** `css/main.css` has 28 `var(--font-mono)` rules. Each one that styles a metric value switches to Inter with `tabular-nums`.
  - **Other files:** `js/app.js` and 10 pages (`converter`, `etf-cloner`, `k1`, `nodes`, `overfit`, `rsi-backtest`, `rsi-backtest-advanced`, `signal-miner`, `ticker` and `_wf-mockup`) get the same review.
  - **Mono stays** for code, JSON, ticker symbols (`.tk-sym`, `.tk-rel-sym`, `.tk-suggest b`) and node counts written as code.
  - **Docs:** DESIGN.md Section 3 is rewritten with the reason (Inter reads cleaner at large sizes; tabular figures keep columns aligned).
  - **Check:** database and strategy tables still line up.
- **17.** DESIGN.md Section 8 gets a `ticker.html` row (`.tk-*`): tiles, pills, status chip, badges, overlay chips, RSI switch and charts.

---

## Part 6. The plan: all updates in one release

**Goal:** one coordinated release, built in a fixed order, so each step lands on the one before it and the page is audited once at the end.

**Version:** v1.90.0. It is a minor bump because it changes the page's structure. Item 16 is a site-wide visual change.

### Before starting

1. Item 46 wording: confirmed 2026-11-29.
2. Leave the paused refresh's six data files untouched; they stay out of every commit.
3. Re-run today's audit harness on the current page and save the results as the "before" baseline.

### Build order

Each step is one commit, so it can be reviewed or reverted alone. Nothing is pushed until step 13 passes.

| Step | Work | Items | Why this order |
|---|---|---|---|
| 1 | **Structure: tiles become the selector.** Remove the tabs, give the tiles their responsive layout (desktop one row, 900 to 1199 two rows, phone strip) and remove the ellipsis. | 21, 4, 5, 34, 14 | Everything else sits around this row, so it settles first. |
| 2 | **Header row.** Status chip on the price row, neutral change text, short source lines, the "(est.)" tooltip and the Core CPI link moved. | 30, 31, 33, 60 | Same region as step 1; the layout is settled before styling. |
| 3 | **Sections.** Merge Technicals and Signals, the RSI row with its 10/14 switch, remove repeats, the crypto 1D tile, and grey zero counts. | 18, 19, 20, 23, 24, 25, 26, 28, 55, 56 | The content change. Done before styling so the components are styled once. |
| 4 | **Components.** One status chip, one outline badge, overlay chips, the RSI switch styles, and 24px targets. | 49, 50, 42, 6, 7 | The new pieces from steps 2 and 3 now exist. |
| 5 | **Colour.** Pill and chip contrast in both modes, teal off the charts, and the print brand in green. | 1, 2, 3, 58 | Measured on the final components. |
| 6 | **Charts.** One shared style, the label-collision placer, phone labels inside the plot, and the RSI panel following the switch. | 39, 38, 36 | Independent of the text layout; uses step 5's colours. |
| 7 | **Notes and panels.** Fold the footnote, page-specific sources, Popular into the search dropdown on phones, and the Browse list on the landing and not-found pages. | 40, 41, 43, 44 | Below-the-fold content, now that the main column is final. |
| 8 | **Search and loading.** Placeholder, icon, clear button, `/` and Escape, and the skeleton. | 46, 47, 48 | The skeleton needs the final heights from steps 1 to 7. |
| 9 | **Wording and formats.** Title Case labels, the date helpers, bps, pp, Popular labels and the Explain pattern. | 51, 52, 53, 54, 57, 59 | One pass over all text once no more text is being moved. |
| 10 | **Accessibility.** The chart data table, keyboard stepping, and live regions. | 12, 13 | Built on the final chart and search. |
| 11 | **Print.** Margin only, the margin boxes with "Page X of Y", the chart caption and one-row tiles. | 8, 9, 10, 11 | Print reflects the finished screen layout. |
| 12 | **Spacing, then type site-wide.** First the 4px sweep on `ticker.html`. Then the Inter-for-numbers change across `css/main.css`, `js/app.js` and the 10 pages. | 15, 16 | Spacing last on this page, so nothing undoes it. Type is site-wide, so it goes last, with its own checks. |
| 13 | **Docs and audit.** DESIGN.md Sections 3 and 8, the PRD ticker row, PATCHNOTES 1.90.0, and this review's log marked "built". Then the full re-check below. | 17 | Documents what was actually built. |

### The re-check (the web standard's Section 3 and 7, before pushing)

- **Widths:** screenshots of every page type at 320, 375, 700, 900, 1023, 1150, 1440 and 1920, using the iframe method for the narrow ones. Look at each one, scrolling the whole page at 1440 and 375.
- **Overflow:** measured at every width; `scrollWidth` must equal `clientWidth`. The tile strip scrolls inside itself only.
- **Rendered checks**, all pages in both themes, using the audit harness:
  - contrast;
  - targets of at least 24px;
  - the 4px grid;
  - headings;
  - names;
  - zero console errors.
- **Controls:**
  - tiles, the RSI switch, overlay chips, Explain, search (`/`, Escape, clear), Show Data, the Popular dropdown on phones and the theme toggle;
  - each with mouse and keyboard, checking the focus ring on each.
- **Grayscale:** one pass in grayscale, so no state relies on colour alone.
- **Print to PDF:**
  - pages: SPY, BTC-USD, NVDA, CPI, US10Y and FEDFUNDS;
  - paper sizes: Letter and A4;
  - check that each fits, has dark ink, has "Page 1 of 1", shows the chart caption and keeps the tiles on one row.
- **Site-wide pages (item 16):** Database, a strategy page, RSI, Signal Miner, Overfit, K1 and Nodes. Look for tables that still align and figures that still fit their cells.
- **Root causes:** record each by name in PATCHNOTES.

### Size and risk

- **Biggest pieces:**
  - step 3 (the section merge and the RSI switch);
  - step 6 (the shared chart style);
  - step 12 (site-wide type).
- **Highest risk: step 12,** because it touches every page. If it misbehaves, it can ship separately: it is its own commit, and the ticker work does not depend on it.
- **Stays the same:** data, the refresh jobs, search results and the URLs (`?t=` and `&r=` still work; old `r` values all still map to a tile).
- **The one release ships when you say "push and commit".**
