Let $f \colon X \to Y$ be separated and of [finite type](../mathlib-data/index.html#term-fintype), and factor it as $X \to \tilde Y \to Y$ through the relative normalisation, the first map dominant and the second :refterm[integral]{#integral-scheme}. Then there is an open $U \subseteq \tilde Y$ over which $X \to \tilde Y$ is an isomorphism, and its preimage in $X$ is exactly the set of points at which $f$ is quasi-finite.

*Lean:* `AlgebraicGeometry.Scheme.Hom.exists_isIso_morphismRestrict_toNormalization`.
