# Let the gated OU drift express, and trade the finished book on the overlay clock

Three small changes, one idea: the head's fastest drift signal is over-shrunk where it enters the book, and then
the finished book is churned hourly by layers that reprice on different clocks.

- `strategy/joint-book.js`: `HEAD_ANCHOR` 480 -> 240. The OU drift estimator already gates itself with online
  predictive evidence, shrinking toward no drift when a path shows no persistence. Anchoring its book to the head
  book with weight 480 against a risk aversion of 38 shrinks it a second time, to roughly 7% expression. Halving
  the anchor still leaves the result mostly anchored, but lets the gated drift move the book where its evidence is
  strong.
- `strategy/overlay.js`: `MOM_SCALE` 0.06 -> 0.05. The overlay's fast-momentum component reads much the same
  fast idiosyncratic drift the OU layer, the flow/tilt layer and the drift-phase estimator already trade. Trimming
  it reduces double-counting and turnover.
- `strategy/index.js`: the finished book is held between the overlay's six-hour decision ticks
  (00/06/12/18 UTC) instead of being re-answered every hour. The joint book reprices every two hours and the flow
  tilt hourly, so the hourly answer mostly trades small layer noise at the full venue fee plus pool impact, while
  the drifts being traded persist for a day or more. Holding to the overlay clock nets that noise instead of
  paying for it.

On the 32 public sample paths (in-sample; the check uses fresh paths): Sharpe 9.10 against the head's 8.57,
delta +0.53, move 0.088 of the head's book, mean gross 0.884, turnover 0.92x the head's, and delta +0.68 with
every cost doubled. Both 16-path halves are positive (+0.48 / +0.61), as are the even/odd halves and all four
8-path quarters.
