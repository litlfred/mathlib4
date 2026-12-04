Let $G$ be a finite [commutative group](../mathlib-algebra/index.html#term-commutative-group) and $M$ a commutative [monoid](../mathlib-algebra/index.html#term-monoid) with enough roots of unity, meaning that its units contain a cyclic [group](../mathlib-algebra/index.html#term-group) of order the exponent of $G$, such as $\mathbb{C}$. Then the group of characters $\mathrm{Hom}(G, M^\times)$ is isomorphic to $G$.

*Lean:* `CommGroup.monoidHom_mulEquiv_of_hasEnoughRootsOfUnity`.
