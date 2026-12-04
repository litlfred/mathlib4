For an object $X$ of a category $\mathbf{C}$ and a functor $F : \mathbf{C}^{\mathrm{op}} \to \mathbf{Set}$, there is a bijection
$$\mathrm{Nat}(\mathrm{Hom}(-, X), F) \cong F(X),\qquad \alpha \mapsto \alpha_X(\mathrm{id}_X),$$
natural in $X$ and $F$.

*Lean:* `CategoryTheory.yonedaEquiv`.
