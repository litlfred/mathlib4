Let $T(n) = \sum_{i} a_i T(r_i(n)) + g(n)$ for large $n$, where $a_i > 0$, $r_i(n) = b_i n + O(n/\log^2 n)$ with $0 < b_i < 1$, and $g$ grows polynomially. Let $p$ be the unique [real](../mathlib-data/index.html#term-real) number with $\sum_i a_i b_i^p = 1$. Then
$$T(n) = \Theta\Big(n^p \Big(1 + \sum_{u < n} \frac{g(u)}{u^{p+1}}\Big)\Big).$$

*Lean:* `AkraBazziRecurrence.isTheta_asympBound`.
