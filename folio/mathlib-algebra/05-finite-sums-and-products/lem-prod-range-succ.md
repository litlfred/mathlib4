For $f : \mathbb{N} \to M$ in a commutative :refterm[monoid]{#monoid},
$$\prod_{i=0}^{n} f(i) = \Big(\prod_{i=0}^{n-1} f(i)\Big) \cdot f(n).$$
Its additive form `Finset.sum_range_succ` is the engine of most inductive proofs about sums.

*Lean:* `Finset.prod_range_succ`.
