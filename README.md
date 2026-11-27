# The World in One Day — Friday 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/hadiba924-prog/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/hadiba924-prog/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

One image that sums up the world's news of **Friday 27 November 2026** — the
bounty is [Sum up 27 November's world news in one image](https://make.fun/bounty/news-image-20261127)
on make.fun.

## The entry

A dense newspaper front page, built from real news first reported on 27 November
2026: **39 stories across 8 regions** — Middle East, Europe, Asia-Pacific,
South Asia, the Americas, Tech & Business, and Sport — with a top-story lead, a
"day unfolds" timeline strip, and a one-line summary of the day.

The day's lead: an Iranian drone strike in Kuwait that killed two Italian
workers, with Iran denying any role. Around it: Hamas weighing its response
after an Israeli strike killed 10 in Gaza, UK net migration falling to its
lowest since 1997, Elon Musk pledging two SpaceX shares to every child in
America, Gérard Depardieu ordered to stand trial, a diesel tanker capsizing
off Ibiza, Spain reaching the Davis Cup semi-finals, and a marathon draw in
Game 3 of the World Chess Championship in Geneva.

Every story on the page happened or was first reported on Friday 27 November
2026, in some time zone. Sources: BBC, Reuters, The New York Times,
Al Jazeera, NDTV, IANS, The Hindu, Mint, and India Today.

## How it is made

The globe artwork is an original generated illustration; the front page itself
is composed programmatically (crisp, readable type at 1024×1024) so every
headline stays legible. `main.ts` (Node 22, standard library only) copies
`entry.png` to `$MAKEFUN_OUTPUT_DIR`, verifying size, SHA-256, PNG magic
bytes, the IHDR chunk, and the 1024×1024 dimensions first — so the program is
fully deterministic: two runs write byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the image (1024×1024 PNG, under 1 MiB)
- `main.ts` — the entry program
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
