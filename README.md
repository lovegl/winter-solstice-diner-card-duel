# 冬至夜食堂 · 汤圆牌局 — Winter Solstice Diner: Tangyuan Card Duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/lovegl/winter-solstice-diner-card-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/lovegl/winter-solstice-diner-card-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original two-player card duel set in a warm diner on the winter solstice
night. You and the AI night guest 阿冬 race to serve dishes: read the order in
the centre of the table, click ingredient cards from your hand into the pot,
and the dish is served the moment the order is complete.

- Serving a dish scores the sum of its ingredients' points and costs the
  rival 2 patience. Both sides start with 10 patience.
- Win by serving 5 dishes first, or by reducing the rival's patience to 0.
- 8 ingredient cards （汤圆， 饺子， 红烧肉， 面条， 鸡蛋， 桂花， 酒酿， 葱花） with
  readable point values, 8 rotating orders （桂花酒酿汤圆， 冬至饺子宴，
  红烧肉盖饭， 长寿面， 全家福火锅， 酒酿圆子， 葱油拌面， 桂花鸡蛋羹）, and
  3 special cards: 撒葱花 (double this dish's score), 热汤 (+3 patience),
  打烊 (the rival skips a turn).
- Controls: click a card to play it, Space to draw, Enter to end the turn.
  The rival's hand, both patience bars, dish counts and scores stay visible.

Balance was tuned with a 3,000-game simulation: the player wins about 54% of
games in roughly 17 turns.

## Play

The game is one static file with no build step and no network requests.
Serve `game/` with any static HTTP server and open `game/index.html` in a
desktop browser:

```sh
cd game && python3 -m http.server 8000
# then open http://localhost:8000
```

## Entry program

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` using the
kit's `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Competition: https://make.fun/bounty/best-card-game-20261218-0000
