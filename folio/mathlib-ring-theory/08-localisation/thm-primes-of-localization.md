For a submonoid $S$ of a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) $R$, the :refterm[prime ideals]{#prime-ideal} of $S^{-1}R$ correspond, by extension and contraction, to the prime :refterm[ideals]{#ideal} of $R$ that do not meet $S$, preserving inclusion. Localising at a prime $\mathfrak p$, with $S = R \setminus \mathfrak p$, gives a local [ring](../mathlib-algebra/index.html#term-ring) $R_{\mathfrak p}$ whose primes are those contained in $\mathfrak p$.

*Lean:* `IsLocalization.orderIsoOfPrime`.
