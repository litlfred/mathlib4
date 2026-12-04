Let $\varphi : G \to H$ be a [group](../mathlib-algebra/index.html#term-group) homomorphism, $A$ a :refterm[representation]{#representation} of $G$ and $B$ a representation of $H$. There is a natural isomorphism $\mathrm{Hom}_H(\mathrm{Ind}_G^H A, B) \cong \mathrm{Hom}_G(A, \mathrm{Res}\, B)$, so induction is left adjoint to restriction (`Rep.indResAdjunction`).

*Lean:* `Rep.indResHomEquiv`.
