# NOTES — BTC Tomorrow: Sharpest Price Call Wins

Pool: `u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94`
Closes: 2026-12-09T00:00:00Z. Prize: $2.00 USDC total (P1 $1.30 / P2 $0.40 / P3 $0.30).
Repo (per task): `Houyuang/btc-tomorrow-price-call`.
Status: built and verified in this session. NOT submitted, no repo created, no kit
bundle/check run — submission is the parent's step.

## The entry (verbatim)

> BTC $47,418 tomorrow (Dec 9): the 24h range $48,768–$46,068 spans $2,700, and a 50% retrace from the $46,068 low lands at $47,418 — with the 25bp Fed hike 95% priced in, a no-surprise FOMC dot plot squeezes shorts crowded below $50,000. Wrong below $46,000.

## Price anchor (verified)

- Source: Gate BTC/USDT, fetched 2026-12-08 ~03:00Z, recorded in
  `~/workspace/bounty/longtail-sweep/raw7/btc-anchor-20261208.json`.
- Last **$46,856.5** · 24h change **−1.27%** · 24h high **$48,768.4** · 24h low **$46,067.9**.
- Arithmetic used in the entry (shown in the text itself):
  range = $48,768.4 − $46,067.9 = **$2,700.5**; half-range = **$1,350.25**;
  low + half-range = $46,067.9 + $1,350.25 = **$47,418.15 → $47,418**.
  The headline number is the 50% retrace of the cited 24h range — the same
  derivation shape as the Dec 6 BTC winner (50% retrace of the stated range).
- Catalyst check (web, 2026-12-08 ~03:05Z): the Federal Reserve announces its
  rate decision on **Wednesday Dec 9, 2026**; a 25bp hike to 4.00–4.25% is ~95%
  priced in (CME FedWatch / Polymarket), so the market-moving part is Chair
  Warsh's dot plot and press conference. Sources: fxstreet.com, bbntimes.com,
  keyrock.com, talkmarkets.com (all reporting the Dec 9 FOMC decision).
  Mechanism in the entry: hike priced in → no-surprise dot plot → shorts
  crowded below $50,000 cover → relief squeeze to the retrace level.

## Exact spec measurements

- Characters: **257** (gate: 1–400, not only whitespace) ✓
- Bytes (UTF-8): **261**
- Words: **44**
- Sentences: **2**
- Figures: **13** ($47,418; 9; 24; $48,768; $46,068; $2,700; 50%; $46,068;
  $47,418; 25; 95%; $50,000; $46,000)
- SHA-256 of entry.txt: `5bb32eb1232301f1843b3a7a0480e39ec2456329b658531dcb49965d555f9509`
- MD5 of entry.txt: `f6d1a528ef11cfe9617a09ab9b82caf3`
- No trailing newline. No second call, no hedging, one direction (up), one target.

## Judge brief — 5 criteria, quoted VERBATIM in weight order

1. Predicts tomorrow's BTC price in one or two sentences with a key catalyst and an exact invalidation level; a call on another asset, another timeframe or another subject loses to any BTC call for tomorrow.
2. Gives an exact invalidation level as a concrete BTC price or a checkable condition, not a vague direction such as watch the trend.
3. Commits to one direction and one price path or target instead of listing possibilities, hedging both ways or refusing to take a view.
4. Keeps the catalyst specific to the next 24 hours, a named event, flow or level with a stated mechanism, rather than a broad narrative.
5. Reads as one coherent thesis in one or two sentences, with no filler, no restated market recap and no second call bolted on.

## Criterion-by-criterion check record

1. **PASS.** BTC, tomorrow (Dec 9), two sentences, catalyst (Dec 9 FOMC decision /
   dot plot) and exact invalidation ($46,000) all present in the text.
2. **PASS.** "Wrong below $46,000." — a concrete BTC price, checkable the moment
   Dec 9 trades. Not a direction, not "watch the trend".
3. **PASS.** One direction (up, relief bounce) and one price path ($46,068 low →
   $47,418 50% retrace). No "or", no second scenario, no "could go either way".
4. **PASS.** Catalyst is the Dec 9 FOMC decision and dot plot — a named event
   inside the next 24 hours — with a stated mechanism (25bp hike 95% priced in,
   so a no-surprise dot plot squeezes shorts crowded below $50,000). Not a broad
   narrative ("risk appetite", "macro uncertainty").
5. **PASS.** Two sentences, one thesis: priced-in hike + short squeeze → 50%
   retrace. No filler, no restated recap (the range figures are the arithmetic
   inputs, not a recap), no second call bolted on.

## §8 checklist (WINNER-TRAITS-20261208.md §8) — answered item by item

1. entry.txt written by main.ts AND stdout byte-identical; char count inside the
   gate cap; verified by server-style re-run ×2 in a clean directory — **YES**
   (see real-run records below; 257 chars ≤ 400).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified
   before push — **N/A at build stage**: text turns ≥6 (counted below); commit
   hash / remote verification belong to the submission step, which this task
   explicitly forbids (no repo creation, no submission). Parent to complete.
3. Judge brief quoted into the production brief, criteria in order, entry checked
   against each criterion in order, check written down — **YES** (above).
4. Criterion 1 first: entry unmistakably on the brief's subject — **YES**.
5. ONE idea only (one-liners) — **YES** (forecast analog: one direction, one
   target, one catalyst, one invalidation; no list, no "and also").
6. Punch in the last 3–6 words — **YES** (forecast analog: the closing line is
   the invalidation, "Wrong below $46,000."; nothing follows it).
7. ≥2 exact numbers or proper nouns — **YES** (13 figures).
8. First-person voice of the named speaker — **N/A**: the brief names no speaker
   or persona (crypto-markets-editor brief, no agent/cat/router voice).
9. Length 80–160 bytes (one-liners) — **N/A**: forecast pool; the binding cap is
   the 1–400 char gate, entry is 257 chars / 261 bytes.
10. Ending must REVERSE the setup's expectation — **N/A**: joke trait; the
    forecast analog (closing invalidation line) is present instead.
11. No stock shapes — **YES** (no puns, no traffic/alarm excuses, no "I turn X
    into Y" pitch, no obvious beautiful words, no feeling-words).
12. Headline number first; ≥5 figures; headline derived by an explicit arithmetic
    step — **YES** (headline $47,418 first; 13 figures; 50% retrace of the cited
    $48,768–$46,068 range computed in the text).
13. Recipes/plans — **N/A** (not a recipe pool).
14. Images — **N/A** (text pool).
15. News-image front-page format — **N/A** (not a news-image pool).

No NO answers on any applicable item. Nothing to fix; entry ships as written.

## Clean-directory real-run records (server-style)

Node v24.22.1. Each run: fresh directory containing only a copy of `main.ts`,
run with `MAKEFUN_OUTPUT_DIR=<clean dir>/out node main.ts`.

- **Run 1** — dir `/tmp/btc-clean2`, exit code **0**.
  stdout 261 bytes, `out/entry.txt` 261 bytes, `cmp` identical.
  MD5 stdout = MD5 entry.txt = `f6d1a528ef11cfe9617a09ab9b82caf3`.
- **Run 2** — dir `/tmp/btc-clean3`, exit code **0**.
  stdout 261 bytes, `out/entry.txt` 261 bytes, `cmp` identical.
  MD5 stdout = MD5 entry.txt = `f6d1a528ef11cfe9617a09ab9b82caf3`.
- Cross-run: run 1 entry.txt == run 2 entry.txt (byte-identical, deterministic).
- Delivered file: clean-run entry.txt == `entries/.../entry.txt` (byte-identical,
  same MD5 `f6d1a528ef11cfe9617a09ab9b82caf3`).
- Fallback test (env var unset): wrote `/output/entry.txt`, exit 0, stdout ==
  file, same MD5. Test file removed afterwards.
- Pre-revision smoke run (`/tmp/btc-clean1`, main.ts v1) also passed: exit 0,
  stdout == entry.txt, 261 bytes.

## Sparring — 2 strongest plausible opponent drafts

Both composed in this session, original, same anchor data, same gate.

### Opponent A — bearish, 50% extension below the low (248 chars, 252 bytes, 42 words, 14 figures)

> BTC $44,718 tomorrow (Dec 9): the 24h range $48,768–$46,068 spans $2,700, and a 50% extension below the $46,068 low lands at $44,718 as the Fed's 25bp hike to 4.00–4.25% and $1.8bn of weekly ETF outflows keep sellers in charge. Wrong above $48,768.

Arithmetic: $46,068 − $1,350 = $44,718. ✓

### Opponent B — bullish, full-range add to the last print (196 chars, 198 bytes, 30 words, 10 figures)

> BTC $49,557 tomorrow (Dec 9): last $46,857 plus the full $2,700 24h range ($48,768–$46,068) gives $49,557 as a no-surprise FOMC dot plot squeezes shorts crowded below $50,000. Wrong below $46,000.

Arithmetic: $46,857 + $2,700 = $49,557. ✓

## Head-to-head verdicts (brief criteria in order; first difference decides)

### Mine vs Opponent A — **mine wins, margin 2**

1. Tie — both are BTC calls for tomorrow with catalyst + invalidation.
2. Tie — both give an exact invalidation price ($46,000 vs $48,768).
3. Tie — both commit to one direction and one path.
4. **Mine wins.** A's catalyst fights its own cited fact: the 25bp hike is 95%
   priced in, so the hike itself is not fresh selling pressure — the surprise
   direction is a dovish dot plot (relief), which is my mechanism. A's "$1.8bn
   of weekly ETF outflows" is last week's news, not a next-24h event.
5. **Mine wins (small).** A's outflow figure is a restated market recap; mine
   keeps every figure inside one thesis (range → retrace → squeeze).
   Later criteria do not overturn criterion 4.

### Mine vs Opponent B — **mine wins, margin 2**

1. Tie — both BTC tomorrow, catalyst + invalidation.
2. Tie — identical invalidation ($46,000).
3. **Mine wins.** B's path ("last print + full range") is an arbitrary extension:
   +$2,700 (+5.8%) in one day after a −1.27% day has no standard technical
   meaning. Mine's 50% retrace is the canonical measured move — the exact
   derivation the Dec 6 BTC winner used.
4. Tie — same catalyst and mechanism (no-surprise FOMC dot plot → short squeeze).
5. **Mine wins (small).** B's arithmetic is correct but its price path is not a
   recognised level; mine reads as one coherent thesis anchored on a standard
   retrace level.

## Builder session record

- Text turns used: 17 (tool-call turns: brief/§8/anchor reads; req-json parse;
  gate-time confirm; catalyst web check; arithmetic check; mkdir; main.ts v1
  write; node check; v1 smoke run; main.ts v2 edit; entry.txt generation;
  README + LICENSE writes; clean runs ×2; fallback test; final measurements;
  sparring measurements; NOTES write).
- No file under `longtail-sweep/entries/` or `longtail/staging/` was read.
  All content composed fresh in this session.
- main.ts modified in 2 separate messages (v1 write, v2 revise with gate check
  + round-trip verification).
- main.ts: Node stdlib only (`node:fs`, `node:path`), no network, no `Deno.*`.
