Let $F(S)$ be the free [group](../mathlib-algebra/index.html#term-group) on a set $S$ and $f : S \to H$ any function to a group. There is exactly one homomorphism $F(S) \to H$ extending $f$: any homomorphism $g$ with $g(s) = f(s)$ for $s \in S$ equals the canonical extension `FreeGroup.lift f`.

*Lean:* `FreeGroup.lift_unique`.
