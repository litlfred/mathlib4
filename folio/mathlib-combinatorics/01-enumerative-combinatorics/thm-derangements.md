The number $d_n$ of permutations of an $n$-element set without fixed points is $$d_n = \sum_{k=0}^{n} (-1)^k \frac{n!}{k!},$$ written in Lean as $\sum_{k} (-1)^k (k+1)(k+2)\cdots n$, and $d_n/n! \to e^{-1}$ as $n \to \infty$.

*Lean:* `numDerangements_sum`.
