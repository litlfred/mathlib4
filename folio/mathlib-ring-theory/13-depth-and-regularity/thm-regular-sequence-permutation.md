Let $M$ be a Noetherian [module](../mathlib-algebra/index.html#term-module) over a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) and $x_1, \dots, x_n$ a weakly regular sequence on $M$ whose elements lie in the Jacobson radical of the annihilator of $M$, for example in the :refterm[maximal ideal]{#maximal-ideal} of a local [ring](../mathlib-algebra/index.html#term-ring) when $M$ is finitely generated. Then every permutation of the sequence is again weakly regular.

*Lean:* `RingTheory.Sequence.IsWeaklyRegular.of_perm_of_subset_jacobson_annihilator`.
