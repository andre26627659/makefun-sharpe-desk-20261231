# Let the gated OU drift express, and stop paying for layer noise

The head's fastest drift signal is over-shrunk where it enters the book, and the finished book is then churned
hourly by layers that reprice on different clocks. Four small changes, one idea:

- `strategy/joint-book.js`: `HEAD_ANCHOR` 220 -> 145. The OU drift estimator already gates itself with online
  predictive evidence, shrinking toward no drift when a path shows no persistence. Anchoring its book to the head
  book with weight 220 against a risk aversion of 38 shrinks it a second time. Lowering the anchor to 145 leaves
  the result mostly anchored, but lets the gated drift move the book further where its evidence is strong.
- `strategy/overlay.js`: `MOM_SCALE` 0.06 -> 0.05. The overlay's fast-momentum component reads much the same
  fast idiosyncratic drift the OU layer, the flow/tilt layer and the drift-phase estimator already trade. Trimming
  it reduces double-counting and turnover.
- `strategy/band.js` (new) and `strategy/index.js`: a final-book execution band. The joint book reprices every
  two hours, the flow tilt hourly and the overlay every six hours, so the finished book churns in small steps and
  each step pays the full venue fee plus pool impact, while the drifts being traded persist for a day or more.
  Each symbol's weight is held until the finished book wants to move it by at least 0.01, then steps 90% of the
  gap. Small layer noise is netted instead of traded; real moves still trade within the hour they appear.

On the 32 public sample paths (in-sample; the check uses fresh paths): Sharpe 9.51 against the head's 8.95,
delta +0.56, move 0.085 of the head's book, mean gross 0.872, turnover 0.88x the head's, and delta +0.92 with
every cost doubled. Both 16-path halves are positive (+0.63 / +0.50), as are the even/odd halves and all four
8-path quarters.
