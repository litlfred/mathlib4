For a :refterm[condensed]{#condensed} set $X$ the following are equivalent: $X$ is discrete, that is, the constant sheaf on a set; the counit of the [adjunction](../mathlib-category-theory/index.html#term-adjunction) between discrete and underlying sets is an isomorphism at $X$; $X(S)$ is the set of locally constant maps from $S$ to $X(*)$ for every $S$; and for every profinite set $S = \lim_i S_i$ with $S_i$ finite, $X(S) = \operatorname{colim}_i X(S_i)$.

*Lean:* `CondensedSet.isDiscrete_tfae`.
