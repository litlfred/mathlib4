The dual of a [module](../mathlib-algebra/index.html#term-module) $M$ over $R$ is the module $M^* = \operatorname{Hom}_R(M, R)$ of linear functionals, the coordinate functions on $M$. Every linear map $f : M \to N$ has a transpose $f^* : N^* \to M^*$, given by composition, and every vector $v$ defines a functional on $M^*$, evaluation at $v$. Duality turns statements about subspaces into statements about the equations that cut them out: a subspace corresponds to its annihilator, the functionals vanishing on it, and inclusions reverse. For finite-dimensional vector spaces the double dual is canonically isomorphic to the space, which is why duality is a perfect symmetry there. In infinite dimension the double dual is strictly larger, and Mathlib takes care to state each fact under the right finiteness hypothesis. The chapter's results are the canonical isomorphism with the double dual, the dimension count for annihilators, and the equality of row rank and column rank, which is the [matrix](../mathlib-data/index.html#term-matrix) form of duality.

**Key results.** [A finite free module is isomorphic to its double dual](#thm:double-dual); [The dimension of an annihilator](#thm:annihilator-dim); [Row rank equals column rank](#thm:row-column-rank).

The dual of a module $M$ is the module of linear forms on $M$. For a finite-dimensional vector space the natural map to the double dual is an isomorphism.

This chapter is part of *Linear algebra (Bourbaki, Algèbre II)*. Its order of subjects follows *Algèbre* \cite[chap. II, §2]{bourbaki-alg,bourbaki-algebra-en}.

It follows one thread, [dual spaces and perfect pairings](#sec:02-duality-dual). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 8 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.
