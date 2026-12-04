Let $S$ be a submonoid of a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) $R$. Every [ring homomorphism](../mathlib-algebra/index.html#term-ring-hom) $g : R \to P$ sending the elements of $S$ to units factors uniquely through the :refterm[localisation]{#localization} $R \to S^{-1}R$, by $r/s \mapsto g(r) g(s)^{-1}$.

*Lean:* `IsLocalization.lift`.
