A :defterm[homology pretheory]{#homology-pretheory} on pairs of spaces assigns to each pair $(X, A)$ and each degree $n$ an object $H_n(X, A)$, functorially, with connecting maps $H_{n+1}(X, A) \to H_n(A)$. It is an Eilenberg–Steenrod homology theory (`TopPair.IsEilenbergSteenrod`) if it satisfies homotopy invariance, excision, additivity, the long exact sequence of a pair and the dimension axiom.

*Lean:* `TopPair.HomologyPretheory`.
