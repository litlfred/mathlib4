Let $L/K$ be a finite [field](../mathlib-algebra/index.html#term-field) extension and $f : \mathrm{Aut}_K(L) \to L^\times$ a multiplicative $1$-cocycle, $f(gh) = f(g) \cdot g(f(h))$. Then $f$ is a coboundary: there is $\beta \in L^\times$ with $f(g) = g(\beta)/\beta$ for all $g$. Equivalently $H^1(\mathrm{Aut}_K(L), L^\times) = 1$ (`H1ofAutOnUnitsUnique`).

*Lean:* `groupCohomology.isMulCoboundary₁_of_isMulCocycle₁_of_aut_to_units`.
