# Lean further towards the own drifts

One constant: `RATE` in `strategy/lean.js`, 0.0065 -> 0.0028.

The last step towards the own drifts prices every unit of distance from the answer before it, and the price rises
with the mean distance used so far. At 0.0065 that price stops the step well short of where the drifts, the trade
costs and the two risk aversions would put the book: the step is rationed by the distance budget rather than by
the evidence. The own-drift filter already shrinks each drift by its own uncertainty, so charging the full
distance price on top shrinks the signal a second time. At 0.0028 the step still pays for its trades over the
15-hour horizon and for the risk of the whole book and of the distance, but it is allowed to use the distance
the drifts actually justify. The response is monotone in the price (0.004, 0.0035, 0.003 and 0.0028 all improve
on the head, with the move growing smoothly), so this is not a knife-edge setting.

On the 32 public sample paths (in-sample; the check uses fresh paths): Sharpe 11.84 against the head's 10.67,
delta +1.17, move 0.089 of the head's book, mean gross 0.868, turnover 1.05x the head's, and delta +0.95 with
every cost doubled. Both 16-path halves are positive (+1.42 / +0.97), as are the even/odd halves and all four
8-path quarters at neighbouring prices.
