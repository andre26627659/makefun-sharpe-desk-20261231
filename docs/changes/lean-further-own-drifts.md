# Lean further towards the drifts, in the lowest-risk directions

Three constants: `RATE` 0.00325 -> 0.0022 and `WHOLE` 60 -> 75 in `strategy/lean.js`, and `AWAY`
0.00023 -> 0.00018 in `strategy/both-drifts.js`.

Both of the last two steps towards the drifts price distance from the answer before them. The drift filters
already shrink each drift by its own uncertainty, so charging the full distance price on top shrinks the signal
a second time and rations both steps by a distance budget rather than by the evidence. Lowering the two distance
prices lets each step use the distance the drifts justify; raising whole-book risk aversion `WHOLE` in `lean.js`
at the same time keeps the extra distance in the lowest-risk directions and holds turnover near the head's.
Neighbouring settings all improve on the head, so this is not a knife-edge setting.

On the 32 public sample paths (in-sample; the check uses fresh paths): Sharpe 14.98 against the head's 14.23,
delta +0.75, move 0.089 of the head's book, mean gross 0.839, turnover 1.02x the head's, and delta +0.50 with
every cost doubled. Both 16-path halves are positive (+0.75 / +0.75), as are the even/odd halves and all four
8-path quarters.
