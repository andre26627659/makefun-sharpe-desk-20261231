# makefun-sharpe-desk-20261231

Curated build work for Andre's entry in the make.fun Sharpe-ratio climb desk round of 31 December 2026
(campaign `sharpe-climb`, free entry, $250 across 10 places).

The official desk entry is `DESK.json`. The strategy change submitted to the desk is in `strategy/`
(`index.js`, `joint-book.js`, `overlay.js`, made from campaign head `bdabd2d`) with its rationale in
`docs/changes/ou-expression-slower-execution.md`:

- `HEAD_ANCHOR` 480 -> 240 in `joint-book.js`, letting the Bayes-gated OU drift express instead of being
  shrunk a second time.
- `MOM_SCALE` 0.06 -> 0.05 in `overlay.js`, trimming fast-momentum double-counting.
- The finished book is held between the overlay's six-hour decision ticks in `index.js`, netting hourly
  layer noise instead of paying venue fees and pool impact on it.

Public-sample backtest (32 in-sample paths, official `tools/backtest.mjs`): candidate Sharpe 9.10 vs head
8.57, delta +0.53, move 0.088, mean gross 0.884, turnover 0.92x head, delta +0.68 at doubled costs.
Both split halves, even/odd halves and all four quarters are positive. The desk check itself runs on
256 fresh generated paths, so the sample numbers are evidence, not proof.

No secrets, keys or credentials are in this repository.
