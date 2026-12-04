Let $Q$ be a :refterm[quadratic form]{#quadratic-form} on $M$ and $A$ an $R$-algebra. A linear map $f : M \to A$ with $f(m)^2 = Q(m)$ for all $m$ extends uniquely to an [algebra](../mathlib-algebra/index.html#term-algebra) homomorphism $\operatorname{Cl}(M, Q) \to A$ that restricts to $f$ on $M$. The exterior algebra is the case $Q = 0$.

*Lean:* `CliffordAlgebra.lift_ι_apply`, with uniqueness `CliffordAlgebra.lift_unique`.
