A monad on a category is an endofunctor $T$ with a unit and a multiplication satisfying the laws of a monoid. Monads encode algebraic theories: the algebras for the free-group monad on $\mathbf{Set}$ are exactly groups. Every adjunction produces a monad, and monadicity asks when the converse recovers the original category.

**Key results.** [Every adjunction gives a monad](#prop:adjunction-monad).

A monad is an endofunctor with a unit and a multiplication. Every adjunction gives one, and algebras over a monad recover structures such as groups and modules.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 5.

Its principal modules describe themselves as follows.

- **Adjunctions and (co)monads** (`Mathlib.CategoryTheory.Monad.Adjunction`): We develop the basic relationship between adjunctions and (co)monads.
- **Comonadicity theorems** (`Mathlib.CategoryTheory.Monad.Comonadicity`): We prove comonadicity theorems which can establish a given functor is comonadic.
- **Limits and colimits in the category of (co)algebras** (`Mathlib.CategoryTheory.Monad.Limits`): This file shows that the forgetful functor `forget T : Algebra T ⥤ C` for a monad `T : C ⥤ C` creates limits and creates any colimits which `T` preserves.
- **Monadicity theorems** (`Mathlib.CategoryTheory.Monad.Monadicity`): We prove monadicity theorems which can establish a given functor is monadic.

The chapter gathers 12 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.
