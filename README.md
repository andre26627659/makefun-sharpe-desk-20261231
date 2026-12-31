# makefun-sharpe-desk-20261231

Curated build work for Andre's entry in the make.fun Sharpe-ratio climb desk round of 31 December 2026
(campaign `sharpe-climb`, free entry, $250 across 10 places).

The official desk entry is `DESK.json`. The strategy change submitted to the desk is in `strategy/`
(`index.js`, `joint-book.js`, `overlay.js`, `band.js`, made from campaign head `380c2f8`) with its rationale in
`docs/changes/ou-expression-slower-execution.md`:

- `HEAD_ANCHOR` 220 -> 145 in `joint-book.js`, letting the Bayes-gated OU drift express further instead of
  being shrunk a second time.
- `MOM_SCALE` 0.06 -> 0.05 in `overlay.js`, trimming fast-momentum double-counting.
- A final-book execution band (`band.js`, wired in `index.js`) holds each weight until the finished book wants
  to move it by at least 0.01, netting hourly layer noise instead of paying venue fees and pool impact on it.

Public-sample backtest (32 in-sample paths, official `tools/backtest.mjs`): candidate Sharpe 9.51 vs head
8.95, delta +0.56, move 0.085, mean gross 0.872, turnover 0.88x head, delta +0.92 at doubled costs.
Both split halves are positive. The desk check itself runs on
256 fresh generated paths, so the sample numbers are evidence, not proof.

No secrets, keys or credentials are in this repository.
