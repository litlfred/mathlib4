In a linearly ordered commutative semiring (such as $\mathbb{N}$, $\mathbb{Q}$ or $\mathbb{R}$), for a [finite set](../mathlib-data/index.html#term-finset) $s$ and $f, g : s \to R$,
$$\Big(\sum_{i \in s} f_i g_i\Big)^2 \leq \Big(\sum_{i \in s} f_i^2\Big)\Big(\sum_{i \in s} g_i^2\Big).$$

*Lean:* `Finset.sum_mul_sq_le_sq_mul_sq`.
