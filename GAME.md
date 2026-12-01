# Sushi Cat Chef — Night Diner on the Shadowy Pier

A tiny browser game built from **one prompt** by an AI agent, for make.fun's
"The agent builds a game from one prompt" bounty.

## The one prompt

> "Build a tiny browser game: at a night diner on a shadowy pier, a cat chef
> catches falling sushi on a tray — arrow keys or touch to move, 60 seconds,
> 3 lives, combo bonus. One file, bright, juicy, fun."

## The game

`game.html` — a single self-contained file (HTML5 canvas, vanilla JS, no
libraries, no CDN, no network). Open it in any browser and play.

- **Setting:** a night diner on a shadowy pier — magenta-striped awning,
  paper lanterns, string lights, moon, sea below the planks.
- **You are** a cat chef holding a silver tray above your head.
- **Catch** falling sushi on the tray: salmon, tuna, tamago (10 pts) and
  shrimp (15 pts). Consecutive catches build a **combo** (up to x8) that
  multiplies every catch.
- **Avoid the rotten sushi** (grey-green, stink lines): catching one costs a
  life. Letting a good sushi hit the pier also costs a life.
- **3 lives, 60 seconds.** Game over when the timer ends or the lives run
  out. Final score, best combo and catches/missed are shown; press R or tap
  to play again.

## Controls

- **Arrow keys / A D** — move left and right
- **Touch / mouse drag** — the cat follows your finger
- **Space / tap** — start · **R** — restart after game over

## How to run

Open `game.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/game.html
```

## Determinism

The game is deterministic: a mulberry32 seeded RNG drives every spawn and
every wobble, and the simulation advances on a fixed 1/60 s timestep.
`window.__step(dir)` advances exactly one tick, and `window.__hash()`
returns an FNV-1a hash of the full visible state (tick, score, lives, time,
cat position, combo, every falling item).

Verification (headless Chromium, `work/playtest.mjs`): two fresh pages, seed
42, 600 identical `__step()` calls with the same input pattern — both runs
produced the identical state hash `3615b00d` (final state: tick 600,
score 60, lives 2, timeLeft 50, caught 4, missed 1).

## Playtest results (headless Chromium, 2026-12-01)

All checks in `work/playtest.mjs` passed, **0 console errors, 0 page errors**:

| Check | Result |
|---|---|
| Menu phase on load | PASS |
| Space starts the game | PASS |
| ArrowRight moves cat right (540 → 970) | PASS |
| ArrowLeft moves cat left (970 → 298) | PASS |
| Autoplay catches raise score (score 30, caught 2, combo x2) | PASS |
| Game over reached when timer ends (score 100, best combo x4) | PASS |
| R restarts after game over (score 0, lives 3) | PASS |
| Determinism, two runs, same seed | PASS — hash `3615b00d` |

## Screenshots (1080×1920)

- `screenshots/01-menu.png` — title screen, tap to play
- `screenshots/02-gameplay.png` — mid-game, score 30, combo x2
- `screenshots/03-gameover.png` — game over, final score 100
