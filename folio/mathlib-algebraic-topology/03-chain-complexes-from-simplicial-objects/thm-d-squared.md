For a :refterm[simplicial object]{#simplicial-object} $X$ in a preadditive [category](../mathlib-category-theory/index.html#term-category), the maps $d = \sum_{i=0}^{n+1} (-1)^i d_i \colon X_{n+1} \to X_n$ satisfy $d \circ d = 0$, so they make $X$ into a chain complex, the alternating face map complex $K(X)$.

*Lean:* `AlgebraicTopology.AlternatingFaceMapComplex.d_squared`.
