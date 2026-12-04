A monad on a category is an endofunctor $T$ with a unit and a multiplication satisfying the laws of a monoid. Monads encode algebraic theories: the algebras for the free-group monad on $\mathbf{Set}$ are exactly groups. Every adjunction produces a monad, and monadicity asks when the converse recovers the original category.

**Key results.** [Every adjunction gives a monad](#prop:adjunction-monad).

A monad is an endofunctor with a unit and a multiplication. Every adjunction gives one, and algebras over a monad recover structures such as groups and modules.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 5.

It follows one thread, [monads and their algebras](#sec:06-monads-monads). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 12 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
