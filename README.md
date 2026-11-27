[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/maezageryan-del/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/maezageryan-del/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Bargain Beacon — Black Friday Deal Finder 2026

A working deal finder for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01): 20 real Black Friday deals, checked on 27 November 2026 at Amazon, Best Buy and Walmart, each with its product, store, store link, sale price, usual price, discount and check time — plus an honest verdict on whether it is really a deal.

## What it is

- **20 verified deals** — 3 NEW LOW, 9 STRONG, 7 SOLID, 1 ROUTINE. No deal is listed without a store link captured verbatim from the store's own product page or a deals roundup's outlink. Deals whose product page could not be verified were left out.
- **Verdict-first finder** — sort by best deal first (verdict, then discount, then dollars saved), search by name, and filter by category, store, minimum discount and verdict. The filter state lives in the URL hash, so a link opens the finder with a filter already applied.
- **Honest signal** — the one ROUTINE deal (AirPods 4, only 15% off Best Buy's comparable value of $129.99) is flagged as a small cut, not dressed up as a bargain.
- **Static and fast** — plain files under `app/`, no framework, no network requests, system fonts only. First load is the page, one stylesheet and three small scripts.

## How we checked

Each deal's sale price and usual price were read on 27 November 2026 from the store's own product page or from a named deals roundup that cites the store (9to5Toys, MacRumors, CNN Underscored, PopSci, DealNews, ComicBook, PhoneArena, BeeBulletin). The discount on every card is computed from those two prices. The full evidence trail is in the build notes; every card on the site names its source and check date.

One correction made while verifying: the AirPods 4 "usual" price in the roundup was $155, but Best Buy's own page gives a comparable value of $129.99, so the site uses $129.99 (15% off, ROUTINE).

## Run it

Serve `app/` with any static server and open `app/index.html`, or:

```sh
node --run serve 2>/dev/null || python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — desktop and phone layouts both work.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page structure and controls
- `app/style.css` — the whole look, system fonts only
- `app/deals.js` — the 20 verified deals (data only)
- `app/verdict.js` — discount, savings and verdict math
- `app/finder.js` — search, filter, sort and render
- `screenshots/` — real renders of the site in a browser
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged
