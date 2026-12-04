Let $f$ be a normal function on the :refterm[ordinals]{#ordinal}, that is strictly increasing and [continuous](../mathlib-topology/index.html#term-continuous) at [limits](../mathlib-category-theory/index.html#term-limit). For every $a$, the ordinal $\operatorname{nfp} f(a) = \sup_n f^n(a)$ is a fixed point of $f$.

*Lean:* `Ordinal.nfp_fp`.
