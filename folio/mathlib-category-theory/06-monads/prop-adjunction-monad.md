If $F \dashv G$ with $F : \mathbf{C} \to \mathbf{D}$, then $T = G \circ F$ is a :refterm[monad]{#monad} on $\mathbf{C}$, with unit the unit of the :refterm[adjunction]{#adjunction} and multiplication $G \varepsilon F : GFGF \to GF$ given by the counit. The comparison :refterm[functor]{#functor} sends each object of $\mathbf{D}$ to a $T$-algebra.

*Lean:* `CategoryTheory.Adjunction.toMonad`, `CategoryTheory.Monad.comparison`.
