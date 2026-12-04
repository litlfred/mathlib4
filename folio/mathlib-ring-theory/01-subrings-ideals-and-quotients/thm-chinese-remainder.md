Let $I_1, \dots, I_n$ be :refterm[ideals]{#ideal} of a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) $R$ that are pairwise coprime, $I_i + I_j = R$ for $i \ne j$. Then the natural map is an isomorphism of [rings](../mathlib-algebra/index.html#term-ring)
$$R / (I_1 \cap \dots \cap I_n) \cong R/I_1 \times \dots \times R/I_n.$$

*Lean:* `Ideal.quotientInfRingEquivPiQuotient`.
