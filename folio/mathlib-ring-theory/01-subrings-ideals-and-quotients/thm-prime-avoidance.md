Let $P_1, \dots, P_n$ be :refterm[prime ideals]{#prime-ideal} of a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) and $I$ an :refterm[ideal]{#ideal}. If $I \subseteq P_1 \cup \dots \cup P_n$, then $I \subseteq P_i$ for some $i$. Mathlib allows two of the ideals to be arbitrary rather than prime.

*Lean:* `Ideal.subset_union_prime`.
