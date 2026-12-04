Let $X$ be a locally Noetherian :refterm[integral scheme]{#integral-scheme} with :refterm[function field]{#function-field} $K$, and $z \in X$ a point of codimension one. For nonzero $f \in K$, the :defterm[order of vanishing]{#order-of-vanishing} $\operatorname{ord}_z(f) \in \mathbb Z$ is the order of $f$ in the one-dimensional local [ring](../mathlib-algebra/index.html#term-ring) $\mathcal O_{X,z}$, given by lengths: $\operatorname{ord}_z(a/b) = \ell(\mathcal O_{X,z}/a) - \ell(\mathcal O_{X,z}/b)$.

*Lean:* `AlgebraicGeometry.Scheme.ord`.
