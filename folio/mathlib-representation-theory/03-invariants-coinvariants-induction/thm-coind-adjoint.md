For a homomorphism $\varphi : G \to H$, a :refterm[representation]{#representation} $B$ of $H$ and $A$ of $G$, $\mathrm{Hom}_G(\mathrm{Res}\, B, A) \cong \mathrm{Hom}_H(B, \mathrm{Coind}_G^H A)$, where $\mathrm{Coind}_G^H A$ is the space of functions $f : H \to A$ with $f(\varphi(g) h) = g \cdot f(h)$.

*Lean:* `Rep.resCoindHomEquiv`.
