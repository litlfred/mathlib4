A :refterm[monad]{#monad} on a :refterm[category]{#category} is an endofunctor $T$ with a unit and a multiplication satisfying the laws of a [monoid](../mathlib-algebra/index.html#term-monoid). Monads encode algebraic theories: the [algebras](../mathlib-algebra/index.html#term-algebra) for the free-group monad on $\mathbf{Set}$ are exactly [groups](../mathlib-algebra/index.html#term-group). Every :refterm[adjunction]{#adjunction} produces a monad, and monadicity asks when the converse recovers the original category.

**Key results.** [Every adjunction gives a monad](#prop:adjunction-monad).

A monad is an endofunctor with a unit and a multiplication. Every adjunction gives one, and algebras over a monad recover structures such as groups and modules.

This chapter is part of *Categories, :refterm[functors]{#functor} and :refterm[natural transformations]{#nat-trans}*. Its order of subjects follows *Category Theory in Context* \cite[chap. 5]{riehl-context}.

It follows one thread, [monads and their algebras](#sec:06-monads-monads). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 12 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
