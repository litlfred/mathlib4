A flat, [surjective](../mathlib-logic/index.html#term-surjective) and quasi-compact morphism of :refterm[schemes]{#scheme} $f \colon X \to Y$ is an effective epimorphism: $Y$ is the coequaliser of the two projections $X \times_Y X \rightrightarrows X$. So a morphism out of $Y$ is the same as a morphism out of $X$ whose two pullbacks to $X \times_Y X$ agree.

*Lean:* `CategoryTheory.EffectiveEpi`, instance in `Mathlib.AlgebraicGeometry.Sites.Fpqc`.
