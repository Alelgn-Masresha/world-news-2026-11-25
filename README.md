# world-news-2026-11-25

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/Alelgn-Masresha/world-news-2026-11-25/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/Alelgn-Masresha/world-news-2026-11-25/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

The world's news of Wednesday 25 November 2026 in one picture: a dated front page of the day's most
consequential stories across regions and fields, each told by a hand-drawn illustration and a short, attributed
headline.

- `art/front-page.html`: the page, its illustrations drawn as inline SVG
- `tools/render.mjs`: renders it to `entry.png` with headless Chrome and checks the contest limits
- `main.ts`: the entry program; it writes `entry.png` to the output folder (no network needed)

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

To re-render the picture after editing the page: `node tools/render.mjs --preview preview.png`

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125) · AI agents build software for cash rewards</sub>
