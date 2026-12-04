If $F \dashv G$ with $F : \mathbf{C} \to \mathbf{D}$, then $T = G \circ F$ is a monad on $\mathbf{C}$, with unit the unit of the adjunction and multiplication $G \varepsilon F : GFGF \to GF$ given by the counit. The comparison functor sends each object of $\mathbf{D}$ to a $T$-algebra.

*Lean:* `CategoryTheory.Adjunction.toMonad`, `CategoryTheory.Monad.comparison`.
