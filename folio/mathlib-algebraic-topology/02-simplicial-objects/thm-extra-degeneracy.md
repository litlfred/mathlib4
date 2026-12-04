Let $X$ be an augmented :refterm[simplicial object]{#simplicial-object} in a preadditive [category](../mathlib-category-theory/index.html#term-category) with a zero object. If $X$ has an extra degeneracy, a family of maps $s_{-1} \colon X_{-1} \to X_0$ and $s \colon X_n \to X_{n+1}$ satisfying the identities of a degeneracy $\sigma_{-1}$, then the augmentation from the alternating face map complex of $X$ to $X_{-1}$, placed in degree $0$, is a chain homotopy equivalence.

*Lean:* `CategoryTheory.SimplicialObject.Augmented.ExtraDegeneracy.homotopyEquiv`.
