A [module](../mathlib-algebra/index.html#term-module) $M$ over a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) $R$ is flat if and only if, for every finitely generated :refterm[ideal]{#ideal} $I \subseteq R$, the map $I \otimes_R M \to M$ induced by the inclusion is [injective](../mathlib-logic/index.html#term-injective).

*Lean:* `Module.Flat.iff_rTensor_injective`.
