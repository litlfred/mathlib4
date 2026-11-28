The product $\prod_i \beta_i$ already carries a metric in mathlib, the supremum metric. To give the same set the Hamming metric without a clash, the library introduces a type synonym `Hamming β` for $\prod_i \beta_i$, with conversions `toHamming` and `ofHamming`, and puts the Hamming metric and norm on the synonym. A reader of the mathematics can ignore the distinction. It matters only when the Lean statement must say which metric is meant.

*Lean:* `Hamming`, `Hamming.toHamming`, `Hamming.ofHamming`, `Hamming.dist_eq_hammingDist`.
