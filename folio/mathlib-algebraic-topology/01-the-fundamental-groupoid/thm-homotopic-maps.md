A homotopy $H$ between [continuous maps](../mathlib-topology/index.html#term-continuous) $f, g \colon X \to Y$ gives a natural isomorphism between the induced [functors](../mathlib-category-theory/index.html#term-functor) $\pi_1(f), \pi_1(g) \colon \pi_1(X) \to \pi_1(Y)$, whose component at $x$ is the class of the path $t \mapsto H(t, x)$.

*Lean:* `FundamentalGroupoidFunctor.homotopicMapsNatIso`.
