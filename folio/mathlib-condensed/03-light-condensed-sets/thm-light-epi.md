A morphism $f : X \to Y$ of light :refterm[condensed]{#condensed} sets is an epimorphism if and only if it is locally [surjective](../mathlib-logic/index.html#term-surjective): for every light profinite $S$ and $y \in Y(S)$ there are a surjection $S' \to S$ of light profinite sets and $x \in X(S')$ with $f(x)$ equal to the restriction of $y$.

*Lean:* `LightCondSet.epi_iff_locallySurjective_on_lightProfinite`.
