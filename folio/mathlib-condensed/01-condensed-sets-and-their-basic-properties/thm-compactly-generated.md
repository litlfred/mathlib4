The [functor](../mathlib-category-theory/index.html#term-functor) sending a [topological space](../mathlib-topology/index.html#term-topological-space) $X$ to the :refterm[condensed]{#condensed} set $S \mapsto C(S, X)$ is fully faithful on compactly generated spaces. It has a left adjoint $X \mapsto X(*)$, the underlying set with the quotient topology from all maps out of compact [Hausdorff spaces](../mathlib-topology/index.html#term-hausdorff).

*Lean:* `CondensedSet.fullyFaithfulCompactlyGeneratedToCondensedSet`.
