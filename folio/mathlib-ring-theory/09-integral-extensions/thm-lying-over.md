Let $S$ be an integral extension of a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) $R$, $\mathfrak p \subseteq R$ a :refterm[prime ideal]{#prime-ideal}, and $Q \subseteq S$ an :refterm[ideal]{#ideal} with $Q \cap R \subseteq \mathfrak p$. Then there is a prime $\mathfrak P \supseteq Q$ of $S$ with $\mathfrak P \cap R = \mathfrak p$. With $Q = 0$ this is lying over; with $Q$ prime over a smaller prime, it is going up.

*Lean:* `Ideal.exists_ideal_over_prime_of_isIntegral`.
