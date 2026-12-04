The nerve [functor](../mathlib-category-theory/index.html#term-functor) from [categories](../mathlib-category-theory/index.html#term-category) to :refterm[simplicial sets]{#simplicial-set} has a left adjoint, the homotopy category functor $\mathrm{ho}$, and the nerve is fully faithful (`CategoryTheory.nerveFunctor.fullyfaithful`). For a quasicategory $X$, $\mathrm{ho}(X)$ has the vertices of $X$ as objects and homotopy classes of edges as morphisms.

*Lean:* `CategoryTheory.nerveAdjunction`.
