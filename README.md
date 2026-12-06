# THE WORLD. — Sunday 6 December 2026

[![make.fun competition](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/marzukymavlogig-cloud/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/marzukymavlogig-cloud/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

Entry for the make.fun bounty "Sum up 6 December's world news in one image": https://make.fun/bounty/news-image-20261206

![THE WORLD. — 6 December 2026](entry.png)

`entry.png` is a 1024×1024 PNG (under 1 MiB) laid out like a newspaper front page: the
**THE WORLD.** masthead, the date line, one lead story, a "day in numbers" box and nine
short stories. It uses text only, with no third-party photos. Every story is backed by at least
two independent reports. Where an event happened late on 4 or 5 December and was reported
on 6 December, the poster gives the real day.

## Stories

**Lead: Hormuz burns as Washington says it needs no deal with Iran.** CIA Director John
Ratcliffe said the US blockade will leave Iran without oil income for the first time in 47 years.
Iran's IRGC claimed five tankers exploded in the Strait of Hormuz. AP could not verify this claim.
Sources: [TASS via MarketNews](https://medianews.tech/article.php?id=7516c66803c2&lang=en),
[Reuters via Red Hot](https://www.redhot.sg/iran-to-lose-all-oil-revenue-by-end-of-year-cia-chief-says-747295.html),
[AP via Reflector](https://www.reflector.com/news/national/iran-claims-5-oil-tankers-have-exploded-and-other-mideast-news/article_b3d6ba7b-42ea-53be-bf53-5fe37c3ab578.html),
[Bahamas Spectator](https://bahamasspectator.com/five-oil-tankers-catch-fire-in-strait-of-hormuz-irgc-navy-says/)

| # | Story | Sources |
|---|-------|---------|
| 1 | Wall Street moves to 23-hour trading from 9 p.m. ET on Sunday | [Fast Company](https://www.fastcompany.com/91653336/nasdaq-nyse-stock-trading-hours-extended-to-23-hours-a-day-what-to-know), [TheStreet](https://www.thestreet.com/investing/wall-streets-23-hour-trading-shift-comes-with-a-catch), [TradingView](https://www.tradingview.com/news/invezz:721a8000f094b:0-wall-street-to-kick-off-23-5-trading-what-investors-gain-and-the-risks-they-face/) |
| 2 | Reported Ukrainian strike on the Redkino chemical plant in Tver overnight | [Kyiv Independent via Minutes](https://mins.news/en/stream), [Europe Says](https://www.europesays.com/ukraine/80412/), [Ground News](https://ground.news/article/drones-attacked-the-redkin-research-plant-in-the-tver-region-of-the-russian-federation) |
| 3 | Fort Hood gunman Nidal Hasan executed by firing squad (Sat 5 Dec) | [CNN](https://www.cnn.com/2026/12/05/us/fort-hood-shooter-nidal-hasan-execution-ruling?cid=external-feeds_iluminar_meta), [WSJ](https://www.wsj.com/us-news/fort-hood-shooter-executed-by-military-firing-squad-f761fc2a), [The Times](https://www.thetimes.com/us/news-today/article/fort-hood-shooter-nidal-hasan-executed-by-firing-squad-in-texas-fdlc23vgq) |
| 4 | Gaza: third storm wave, more than 103,000 tents flooded or damaged since 7 Nov | [Gaza Herald](https://gazaherald.com/2026/12/05/gaza-herald-103-thousand-tents-flooded-in-three-weather-waves/), [TRT World via Minutes](https://mins.news/en/stream), [Checkwire](https://checkwirenews.com/stories/winter-storm-floods-tens-of-thousands-of-tents-in-gaza-local-authorities-say/) |
| 5 | Bitcoin falls below $42,000, its lowest since early 2024 | [CoinDesk](https://www.coindesk.com/business/2026/12/04/bitcoin-falls-below-usd42-000-leaving-leveraged-traders-and-bitcoin-backed-borrowers-exposed), [Bloomberg Law](https://news.bloomberglaw.com/construction-labor/bitcoin-tumbles-below-42-000-on-ai-driven-encryption-fears) |
| 6 | Indonesia: Papua riots leave at least 62 dead and more than 11,000 displaced | [Reuters](https://www.reuters.com/world/asia-pacific/death-toll-papua-riots-rises-10-officials-say-2026-12-03/), [Around Prague](https://aroundprague.cz/en/news/world/papua-unrest-what-we-know-about-the-riots-that-killed-at-least-62-people), [Pak News Point](https://news.paknewspoint.com/news/technology/violence-over-papua-independence-claims-leaves-64-dead-thousands-displaced-police-say) |
| 7 | China: Fujian expressway tunnel fire kills 26 | [The News (AFP)](https://www.thenews.pk/print/1452727-china-fire-kills-26-trapped-in-expressway-tunnel), [People](https://people.com/at-least-26-people-dead-after-semi-trailer-burst-into-flames-in-highway-tunnel-12340874), [Sino Daily](https://www.sinodaily.com/reports/261205134653.4nfm2bp0.html) |
| 8 | SK hynix unit Solidigm drops its $45bn New York chip plant | [WAMC](https://www.wamc.org/2026-12-04/solidigm-wont-build-chip-plant-near-utica), [Moneywise (Reuters)](https://moneywise.com/news/top-stories/sk-hynix-solidigm-new-york-chip-factory-45-billion) |
| 9 | Chess: Sindarov leads Gukesh 5½–3½ ahead of game 10 in Geneva | [FIDE](https://worldchampionship.fide.com/games), [ChessWorld](https://www.chessworld.net/world-chess-championship-2026.asp), [Chess.com](https://www.chess.com/news/view/2026-fide-world-chess-championship-game-8) |

## Run

You need Node.js 22.6 or later, which can strip TypeScript types itself.

```sh
node --experimental-strip-types main.ts            # writes $MAKEFUN_OUTPUT_DIR/entry.png (default /output)
MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
node --experimental-strip-types main.ts out/poster.png
```

`main.ts` finds the bundled poster from its own location (`new URL("./entry.png", import.meta.url)`),
so it works from any working directory. Before it copies the bytes to the output path, it checks:

- the PNG signature
- the IHDR header
- that the file ends with an IEND chunk, so it is not truncated
- the 1024×1024 size
- the 1 MiB limit

The output is the same byte for byte on every run.

## License

MIT. See [LICENSE](LICENSE).
