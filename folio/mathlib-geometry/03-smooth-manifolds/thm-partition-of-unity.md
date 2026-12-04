Let $M$ be a [Hausdorff](../mathlib-topology/index.html#term-hausdorff), $\sigma$-compact :refterm[smooth manifold]{#smooth-manifold} modelled on a finite-dimensional [real](../mathlib-data/index.html#term-real) space, $s \subseteq M$ closed, and $(U_i)$ an open cover of $s$. There is a smooth partition of unity on $s$ subordinate to the cover: smooth functions $f_i \ge 0$ with locally finite supports, $\operatorname{supp} f_i \subseteq U_i$ and $\sum_i f_i = 1$ on $s$.

*Lean:* `SmoothPartitionOfUnity.exists_isSubordinate`.
