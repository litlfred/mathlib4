For functions $f, g$ on the positive integers with values in a [ring](../mathlib-algebra/index.html#term-ring), $\sum_{d \mid n} f(d) = g(n)$ for all $n$ if and only if $\sum_{d \mid n} \mu(d)\, g(n/d) = f(n)$ for all $n$.

*Lean:* `ArithmeticFunction.sum_eq_iff_sum_mul_moebius_eq`.
