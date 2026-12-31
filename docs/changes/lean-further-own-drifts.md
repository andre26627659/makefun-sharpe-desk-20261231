# Lean further towards the own drifts, in the lowest-risk directions

Two constants in `strategy/lean.js`: `RATE` 0.00325 -> 0.0022 and `WHOLE` 60 -> 75.

The last step towards the own drifts prices every unit of distance from the answer before it, and the price rises
with the mean distance used so far. Even after the last halving, that price still rations the step by a distance
budget rather than by the evidence: the own-drift filter already shrinks each drift by its own uncertainty, so
charging the full distance price on top shrinks the signal a second time. Lowering `RATE` lets the step use the
distance the drifts justify; raising whole-book risk aversion `WHOLE` at the same time keeps the extra distance
in the lowest-risk directions and holds turnover at the head's level. The response is smooth in both constants
(neighbouring settings all improve on the head), so this is not a knife-edge setting.

On the 32 public sample paths (in-sample; the check uses fresh paths): Sharpe 14.33 against the head's 13.62,
delta +0.72, move 0.085 of the head's book, mean gross 0.835, turnover 1.00x the head's, and delta +0.46 with
every cost doubled. Both 16-path halves are positive (+0.89 / +0.56), as are the even/odd halves and all four
8-path quarters.
