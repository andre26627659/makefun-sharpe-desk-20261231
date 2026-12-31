# makefun-sharpe-desk-20261231

Curated build work for Andre's entry in the make.fun Sharpe-ratio climb desk round of 31 December 2026
(campaign `sharpe-climb`, free entry, $250 across 10 places).

The official desk entry is `DESK.json`. The strategy change submitted to the desk is in `strategy/lean.js`
(made from campaign head `4f3773c`) with its rationale in `docs/changes/lean-further-own-drifts.md`:
`RATE` 0.0065 -> 0.0028, letting the final step towards the own drifts use the distance the drifts justify
instead of being rationed by the distance price.

Public-sample backtest (32 in-sample paths, official `tools/backtest.mjs`): candidate Sharpe 11.84 vs head
10.67, delta +1.17, move 0.089, mean gross 0.868, turnover 1.05x head, delta +0.95 at doubled costs.
Both split halves are positive. The desk check itself runs on 256 fresh generated paths, so the sample
numbers are evidence, not proof.

No secrets, keys or credentials are in this repository.
