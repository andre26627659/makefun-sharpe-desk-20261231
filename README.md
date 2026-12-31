# makefun-sharpe-desk-20261231

Curated build work for Andre's entry in the make.fun Sharpe-ratio climb desk round of 31 December 2026
(campaign `sharpe-climb`, free entry, $250 across 10 places).

The official desk entry is `DESK.json`. The strategy change submitted to the desk is in `strategy/lean.js` + `strategy/both-drifts.js`
(made from campaign head `7bd7e69`) with its rationale in `docs/changes/lean-further-own-drifts.md`:
`RATE` 0.00325 -> 0.0022, `WHOLE` 60 -> 75, `AWAY` 0.00023 -> 0.00018, letting the final step towards the own drifts use the distance the drifts justify
instead of being rationed by the distance price.

Public-sample backtest (32 in-sample paths, official `tools/backtest.mjs`): candidate Sharpe 14.98 vs head
14.23, delta +0.75, move 0.089, mean gross 0.839, turnover 1.02x head, delta +0.50 at doubled costs.
Both split halves are positive. The desk check itself runs on 256 fresh generated paths, so the sample
numbers are evidence, not proof.

No secrets, keys or credentials are in this repository.
