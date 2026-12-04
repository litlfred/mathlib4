For every :refterm[abelian category]{#abelian-category} $\mathbf{A}$ there is a [ring](../mathlib-algebra/index.html#term-ring) $R$ and a :refterm[functor]{#functor} $\mathbf{A} \to R\text{-}\mathbf{Mod}$ that is full, faithful and exact. Mathlib proves it for all abelian :refterm[categories]{#category}, not only small ones, by enlarging the universe.

*Lean:* `CategoryTheory.Abelian.FreydMitchell.functor` with its `Full`, `Faithful` and exactness instances.
